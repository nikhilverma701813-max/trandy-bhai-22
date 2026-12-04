#!/usr/bin/env python3
"""
TRENDYBHAI22 Local Storefront & Admin Persistence Server.
Serves static files and provides lightweight admin APIs to upload product photos
into images/uploads/ and persist rate/photo/product edits to js/catalog-overrides.js.
"""

import base64
import json
import os
import re
import time
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT_DIR = Path(__file__).resolve().parent
UPLOADS_DIR = ROOT_DIR / 'images' / 'uploads'
OVERRIDES_PATH = ROOT_DIR / 'js' / 'catalog-overrides.js'
MAX_BODY_BYTES = 15 * 1024 * 1024

MIME_TO_EXT = {
    'image/jpeg': '.jpg',
    'image/jpg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/gif': '.gif'
}


def sanitize_filename(name: str, fallback_ext: str = '.jpg') -> str:
    stem = Path(name or 'upload').stem
    stem = re.sub(r'[^a-zA-Z0-9_-]+', '-', stem).strip('-').lower() or 'product-photo'
    ext = Path(name or '').suffix.lower()
    if ext not in {'.jpg', '.jpeg', '.png', '.webp', '.gif'}:
        ext = fallback_ext
    stamp = int(time.time() * 1000) % 10000000
    return f'{stem[:42]}-{stamp}{ext}'


class TrendybhaiRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self):
        path = urlparse(self.path).path
        if path.endswith('catalog-overrides.js') or path.startswith('/api/'):
            self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        super().end_headers()

    def _send_json(self, status: int, payload: dict):
        body = json.dumps(payload).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self):
        try:
            length = int(self.headers.get('Content-Length', '0'))
        except ValueError:
            raise ValueError('Invalid Content-Length')
        if length <= 0 or length > MAX_BODY_BYTES:
            raise ValueError('Request payload size out of bounds')
        raw = self.rfile.read(length)
        return json.loads(raw.decode('utf-8'))

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == '/api/admin/health':
            self._send_json(HTTPStatus.OK, {'ok': True, 'mode': 'disk', 'root': ROOT_DIR.name})
            return
        if parsed.path == '/admin':
            self.send_response(HTTPStatus.FOUND)
            self.send_header('Location', '/admin.html')
            self.end_headers()
            return
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == '/api/admin/upload-image':
            try:
                data = self._read_json_body()
                filename = str(data.get('filename', 'photo.jpg'))
                data_url = str(data.get('dataUrl', ''))
                match = re.match(r'^data:(image/[a-zA-Z0-9+.-]+);base64,(.+)$', data_url, re.DOTALL)
                if not match:
                    self._send_json(HTTPStatus.BAD_REQUEST, {'ok': False, 'error': 'Expected base64 image dataUrl'})
                    return
                mime_type = match.group(1).lower()
                ext = MIME_TO_EXT.get(mime_type, '.jpg')
                img_bytes = base64.b64decode(match.group(2))
                UPLOADS_DIR.mkdir(parents=True, exist_ok=True)
                safe_name = sanitize_filename(filename, fallback_ext=ext)
                target = (UPLOADS_DIR / safe_name).resolve()
                if UPLOADS_DIR.resolve() not in target.parents:
                    self._send_json(HTTPStatus.BAD_REQUEST, {'ok': False, 'error': 'Invalid target path'})
                    return
                target.write_bytes(img_bytes)
                rel_path = f'images/uploads/{safe_name}'
                self._send_json(HTTPStatus.OK, {'ok': True, 'path': rel_path, 'bytes': len(img_bytes)})
            except Exception as exc:
                self._send_json(HTTPStatus.BAD_REQUEST, {'ok': False, 'error': str(exc)})
            return

        if parsed.path == '/api/admin/save-catalog':
            try:
                data = self._read_json_body()
                if not isinstance(data, dict):
                    raise ValueError('Catalog payload must be an object')
                clean_payload = {
                    'updatedAt': int(data.get('updatedAt') or int(time.time() * 1000)),
                    'updates': data.get('updates') if isinstance(data.get('updates'), dict) else {},
                    'added': data.get('added') if isinstance(data.get('added'), list) else [],
                    'deleted': data.get('deleted') if isinstance(data.get('deleted'), list) else []
                }
                js_content = (
                    '// Auto-updated by TRENDYBHAI22 Admin Studio when local server is active\n'
                    f'window.__TB22_ADMIN_OVERRIDES__ = {json.dumps(clean_payload, indent=2, ensure_ascii=False)};\n'
                )
                OVERRIDES_PATH.write_text(js_content, encoding='utf-8')
                self._send_json(HTTPStatus.OK, {'ok': True, 'updatedAt': clean_payload['updatedAt']})
            except Exception as exc:
                self._send_json(HTTPStatus.BAD_REQUEST, {'ok': False, 'error': str(exc)})
            return

        self._send_json(HTTPStatus.NOT_FOUND, {'ok': False, 'error': 'Unknown API endpoint'})


def main():
    port = int(os.environ.get('PORT', '8765'))
    server = ThreadingHTTPServer(('0.0.0.0', port), TrendybhaiRequestHandler)
    print(f'TRENDYBHAI22 Store + Admin Server running on http://localhost:{port}')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == '__main__':
    main()
