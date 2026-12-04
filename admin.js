/**
 * TRENDYBHAI22 Admin Studio Controller
 * Supports inline rate/price editing, multi-photo uploads (saving to server disk when available
 * or compressed browser localStorage fallback), adding new items, deleting/restoring items,
 * and exporting overrides JS.
 */
(function () {
  'use strict';

  const store = window.TB22CatalogStore;
  if (!store) return;

  let diskServerAvailable = false;
  let activeCategory = 'all';
  let searchQuery = '';
  let modalPhotos = [];

  const formatINR = (n) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Number(n) || 0);

  const esc = (v) =>
    String(v ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const showToast = (msg) => {
    const el = document.getElementById('admin-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('is-visible'), 2800);
  };

  const checkServerHealth = async () => {
    const dot = document.getElementById('admin-status-dot');
    const txt = document.getElementById('admin-status-text');
    try {
      const res = await fetch('/api/admin/health', { cache: 'no-store' });
      if (res.ok) {
        const payload = await res.json();
        if (payload && payload.ok) {
          diskServerAvailable = true;
          if (dot) dot.className = 'status-dot is-disk';
          if (txt) txt.textContent = 'Disk + Browser Sync Active';
          return;
        }
      }
    } catch {
      // ignore offline/static mode
    }
    diskServerAvailable = false;
    if (dot) dot.className = 'status-dot is-local';
    if (txt) txt.textContent = 'Browser LocalStorage Sync';
  };

  const persistOverrides = async (overrides) => {
    overrides.updatedAt = Date.now();
    const saved = store.writeLocalOverrides(overrides);

    if (diskServerAvailable) {
      try {
        const res = await fetch('/api/admin/save-catalog', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(saved)
        });
        if (!res.ok) throw new Error('Server save failed');
      } catch (err) {
        console.warn('Could not sync to disk server, saved locally:', err);
      }
    }
    renderAll();
  };

  // Downscale image cleanly on canvas so uploads stay lightweight & crisp
  const fileToOptimizedDataUrl = (file, maxWidth = 1100, quality = 0.84) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Failed to read image file'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(String(reader.result));
        img.onload = () => {
          const ratio = Math.min(1, maxWidth / Math.max(1, img.width));
          const w = Math.round(img.width * ratio);
          const h = Math.round(img.height * ratio);
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const mime = file.type === 'image/png' && w * h < 450000 ? 'image/png' : 'image/jpeg';
          resolve(canvas.toDataURL(mime, quality));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });

  const uploadOrEncodePhoto = async (file) => {
    const dataUrl = await fileToOptimizedDataUrl(file);
    if (diskServerAvailable) {
      try {
        const res = await fetch('/api/admin/upload-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename: file.name, dataUrl })
        });
        if (res.ok) {
          const out = await res.json();
          if (out && out.ok && out.path) return out.path;
        }
      } catch {
        // fall back cleanly to embedded Data URL
      }
    }
    return dataUrl;
  };

  const getAllCombinedForAdmin = () => {
    const ov = store.readOverrides();
    const deletedSet = new Set(ov.deleted || []);
    const base = store.getBaseProducts().map((p) => {
      const patch = ov.updates && ov.updates[p.id];
      const merged = patch ? { ...p, ...patch } : p;
      return {
        ...merged,
        __isEdited: Boolean(patch),
        __isAdded: false,
        __isDeleted: deletedSet.has(p.id)
      };
    });

    const added = (ov.added || []).map((p) => ({
      ...p,
      __isEdited: false,
      __isAdded: true,
      __isDeleted: deletedSet.has(p.id)
    }));

    return [...added, ...base];
  };

  const renderCategoryControls = () => {
    const pillsRoot = document.getElementById('admin-category-pills');
    const selectEl = document.getElementById('form-item-category');
    const categories = typeof PRODUCT_CATEGORIES !== 'undefined' ? PRODUCT_CATEGORIES : [];

    if (selectEl && !selectEl.options.length) {
      selectEl.innerHTML = categories
        .map((c) => `<option value="${esc(c.slug)}">${esc(c.name)}</option>`)
        .join('');
    }

    if (!pillsRoot) return;
    const extraFilters = [
      { slug: 'all', name: 'All Items' },
      { slug: '__edited', name: 'Edited Only' },
      { slug: '__added', name: 'Newly Added' }
    ];

    pillsRoot.innerHTML = [...extraFilters, ...categories]
      .map(
        (c) =>
          `<button type="button" class="adm-pill ${activeCategory === c.slug ? 'is-active' : ''}" data-cat-filter="${esc(c.slug)}">${esc(c.name)}</button>`
      )
      .join('');
  };

  const renderStats = (allItems) => {
    const ov = store.readOverrides();
    const active = allItems.filter((p) => !p.__isDeleted);
    const totalPhotos = active.reduce((acc, p) => acc + ((p.images && p.images.length) || 0), 0);

    document.getElementById('stat-total-items').textContent = String(active.length);
    document.getElementById('stat-edited-items').textContent = String(Object.keys(ov.updates || {}).length);
    document.getElementById('stat-added-items').textContent = String((ov.added || []).length);
    document.getElementById('stat-total-photos').textContent = String(totalPhotos);
  };

  const renderItemsList = () => {
    const root = document.getElementById('admin-items-list');
    const countLabel = document.getElementById('admin-results-label');
    if (!root) return;

    const allItems = getAllCombinedForAdmin();
    renderStats(allItems);

    const q = searchQuery.trim().toLowerCase();
    const filtered = allItems.filter((item) => {
      if (activeCategory === '__edited' && !item.__isEdited) return false;
      else if (activeCategory === '__added' && !item.__isAdded) return false;
      else if (activeCategory !== 'all' && activeCategory !== '__edited' && activeCategory !== '__added' && item.category !== activeCategory) {
        return false;
      }

      if (!q) return true;
      const hay = `${item.id} ${item.name} ${item.categoryLabel} ${item.description}`.toLowerCase();
      return hay.includes(q);
    });

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${allItems.length} items`;
    }

    if (!filtered.length) {
      root.innerHTML = `<div class="stat-card" style="text-align:center; padding:2.5rem;">No matching products found. Clear search or add a new item.</div>`;
      return;
    }

    root.innerHTML = filtered
      .map((item) => {
        const cover = (item.images && item.images[0]) || 'images/hoodie-perrobco-black.jpg';
        const imgCount = (item.images && item.images.length) || 0;
        const badgesHtml = [
          item.__isAdded ? '<span class="adm-tag">NEW ITEM</span>' : '',
          item.__isEdited ? '<span class="adm-tag adm-tag--edited">EDITED</span>' : '',
          item.__isDeleted ? '<span class="adm-tag adm-tag--deleted">HIDDEN</span>' : ''
        ]
          .filter(Boolean)
          .join('');

        return `
          <article class="admin-item-row ${item.__isDeleted ? 'is-deleted' : ''}" data-item-id="${esc(item.id)}">
            <div class="admin-item-thumb">
              <img src="${esc(cover)}" alt="${esc(item.name)}" loading="lazy" />
              <span class="admin-item-thumb__count">${imgCount} pic</span>
            </div>

            <div class="admin-item-info">
              <div class="admin-item-title">
                <span>${esc(item.name)}</span>
                ${badgesHtml}
              </div>
              <div class="admin-item-sub">
                ${esc(item.categoryLabel || item.category)} &bull; ID: <code>${esc(item.id)}</code> &bull; Current: <strong>${formatINR(item.price)}</strong>
              </div>
            </div>

            <div class="admin-rate-box">
              <div class="admin-rate-input-wrap">
                <span>&#8377;</span>
                <input type="number" class="admin-rate-input" min="1" step="1" value="${Number(item.price) || 0}" aria-label="Rate for ${esc(item.name)}" data-inline-rate />
              </div>
              <button type="button" class="adm-btn adm-btn--primary adm-btn--sm" data-save-rate>Save Rate</button>
            </div>

            <div class="admin-row-actions">
              <label class="adm-btn adm-btn--outline adm-btn--sm adm-upload-label" title="Quickly add photo to this item">
                + Photo
                <input type="file" accept="image/*" multiple hidden data-quick-photo />
              </label>
              <button type="button" class="adm-btn adm-btn--outline adm-btn--sm" data-edit-item>Edit / Photos</button>
              <a href="product.html?id=${encodeURIComponent(item.id)}" target="_blank" rel="noopener noreferrer" class="adm-btn adm-btn--outline adm-btn--sm">Preview</a>
            </div>
          </article>
        `;
      })
      .join('');
  };

  const renderAll = () => {
    renderCategoryControls();
    renderItemsList();
  };

  // Modal Photo Grid Rendering
  const renderModalPhotos = () => {
    const grid = document.getElementById('form-photo-grid');
    if (!grid) return;

    if (!modalPhotos.length) {
      grid.innerHTML = `<p class="adm-hint">No photos attached yet. Upload one or paste an image URL above.</p>`;
      return;
    }

    grid.innerHTML = modalPhotos
      .map(
        (src, idx) => `
      <div class="adm-photo-card ${idx === 0 ? 'is-cover' : ''}" data-photo-idx="${idx}">
        <img src="${esc(src)}" alt="Product photo ${idx + 1}" class="adm-photo-card__img" />
        <div class="adm-photo-card__actions">
          <button type="button" data-make-cover="${idx}" ${idx === 0 ? 'disabled' : ''}>${idx === 0 ? 'Cover' : 'Set Cover'}</button>
          <button type="button" data-remove-photo="${idx}">&times; Remove</button>
        </div>
      </div>
    `
      )
      .join('');
  };

  const openEditModal = (item = null) => {
    const backdrop = document.getElementById('admin-edit-modal');
    const isNew = !item;

    document.getElementById('form-is-new').value = isNew ? '1' : '0';
    document.getElementById('form-item-id').value = isNew ? '' : item.id;
    document.getElementById('modal-eyebrow-text').textContent = isNew ? 'NEW CATALOG ITEM' : `EDIT ITEM • ${item.id}`;
    document.getElementById('modal-title-text').textContent = isNew ? 'Add New Product & Photos' : `Edit: ${item.name}`;

    document.getElementById('form-item-name').value = isNew ? '' : item.name;
    document.getElementById('form-item-price').value = isNew ? 1999 : Number(item.price) || 0;
    document.getElementById('form-item-category').value = isNew ? 'hoodies' : item.category || 'hoodies';
    document.getElementById('form-item-sizes').value = isNew ? 'M, L, XL' : (item.sizes || []).join(', ');
    document.getElementById('form-item-desc').value = isNew ? '' : item.description || '';
    document.getElementById('form-flag-new').checked = isNew ? true : Boolean(item.isNewArrival);
    document.getElementById('form-flag-trending').checked = isNew ? false : Boolean(item.isTrending);
    document.getElementById('form-flag-bestseller').checked = isNew ? false : Boolean(item.isBestseller);

    const deleteBtn = document.getElementById('form-delete-btn');
    if (deleteBtn) {
      deleteBtn.style.display = isNew ? 'none' : '';
      deleteBtn.textContent = item && item.__isDeleted ? 'Restore Hidden Item' : 'Hide / Delete Item';
    }

    modalPhotos = isNew ? [] : [...(item.images || [])];
    renderModalPhotos();
    backdrop.classList.add('is-open');
  };

  const closeEditModal = () => {
    document.getElementById('admin-edit-modal').classList.remove('is-open');
  };

  const saveProductPatch = async (itemId, patch) => {
    const ov = store.readOverrides();
    const addedIdx = (ov.added || []).findIndex((p) => p.id === itemId);
    if (addedIdx >= 0) {
      ov.added[addedIdx] = { ...ov.added[addedIdx], ...patch };
    } else {
      ov.updates[itemId] = { ...(ov.updates[itemId] || {}), ...patch };
    }
    await persistOverrides(ov);
  };

  const bindEvents = () => {
    const pillsRoot = document.getElementById('admin-category-pills');
    if (pillsRoot) {
      pillsRoot.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cat-filter]');
        if (!btn) return;
        activeCategory = btn.dataset.catFilter;
        renderAll();
      });
    }

    const searchEl = document.getElementById('admin-search-input');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderItemsList();
      });
    }

    // Inline row actions (Save Rate, Quick +Photo, Open Edit Modal)
    const listRoot = document.getElementById('admin-items-list');
    if (listRoot) {
      listRoot.addEventListener('click', async (e) => {
        const row = e.target.closest('[data-item-id]');
        if (!row) return;
        const itemId = row.dataset.itemId;

        if (e.target.closest('[data-save-rate]')) {
          const input = row.querySelector('[data-inline-rate]');
          const newPrice = Math.max(1, Math.round(Number(input?.value || 0)));
          if (!Number.isFinite(newPrice) || newPrice <= 0) {
            showToast('Please enter a valid positive rate');
            return;
          }
          await saveProductPatch(itemId, { price: newPrice });
          showToast(`Rate updated to ${formatINR(newPrice)}`);
          return;
        }

        if (e.target.closest('[data-edit-item]')) {
          const found = getAllCombinedForAdmin().find((p) => p.id === itemId);
          if (found) openEditModal(found);
        }
      });

      listRoot.addEventListener('change', async (e) => {
        const fileInput = e.target.closest('[data-quick-photo]');
        if (!fileInput || !fileInput.files || !fileInput.files.length) return;
        const row = fileInput.closest('[data-item-id]');
        const itemId = row?.dataset.itemId;
        if (!itemId) return;

        showToast('Uploading photo...');
        const existing = getAllCombinedForAdmin().find((p) => p.id === itemId);
        const currentImgs = [...((existing && existing.images) || [])];
        for (const file of Array.from(fileInput.files)) {
          const savedPath = await uploadOrEncodePhoto(file);
          currentImgs.unshift(savedPath);
        }
        await saveProductPatch(itemId, { images: currentImgs });
        showToast(`Added ${fileInput.files.length} photo(s) as cover!`);
      });
    }

    // Add New Item
    document.getElementById('admin-open-add-btn')?.addEventListener('click', () => openEditModal(null));
    document.getElementById('admin-modal-close')?.addEventListener('click', closeEditModal);
    document.getElementById('admin-modal-cancel')?.addEventListener('click', closeEditModal);

    // Modal Photo Upload + URL
    document.getElementById('form-photo-upload')?.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      showToast('Processing photo upload...');
      for (const f of files) {
        const path = await uploadOrEncodePhoto(f);
        modalPhotos.push(path);
      }
      e.target.value = '';
      renderModalPhotos();
      showToast(`${files.length} photo(s) attached`);
    });

    document.getElementById('form-add-url-btn')?.addEventListener('click', () => {
      const inp = document.getElementById('form-photo-url-input');
      const val = inp?.value.trim();
      if (!val) return;
      modalPhotos.push(val);
      inp.value = '';
      renderModalPhotos();
    });

    document.getElementById('form-photo-grid')?.addEventListener('click', (e) => {
      const coverBtn = e.target.closest('[data-make-cover]');
      if (coverBtn) {
        const idx = Number(coverBtn.dataset.makeCover);
        const [picked] = modalPhotos.splice(idx, 1);
        if (picked) modalPhotos.unshift(picked);
        renderModalPhotos();
        return;
      }
      const remBtn = e.target.closest('[data-remove-photo]');
      if (remBtn) {
        const idx = Number(remBtn.dataset.removePhoto);
        modalPhotos.splice(idx, 1);
        renderModalPhotos();
      }
    });

    // Modal Submit (Save Edit or Create New Item)
    document.getElementById('admin-product-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const isNew = document.getElementById('form-is-new').value === '1';
      const name = document.getElementById('form-item-name').value.trim();
      const price = Math.max(1, Math.round(Number(document.getElementById('form-item-price').value || 0)));
      const category = document.getElementById('form-item-category').value;
      const sizes = document
        .getElementById('form-item-sizes')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const description = document.getElementById('form-item-desc').value.trim();
      const isNewArrival = document.getElementById('form-flag-new').checked;
      const isTrending = document.getElementById('form-flag-trending').checked;
      const isBestseller = document.getElementById('form-flag-bestseller').checked;

      const badges = [];
      if (isNewArrival) badges.push('New Arrival');
      if (isTrending) badges.push('Trending');
      if (isBestseller) badges.push('Best Seller');

      const catMeta = (typeof PRODUCT_CATEGORIES !== 'undefined' ? PRODUCT_CATEGORIES : []).find((c) => c.slug === category);
      const categoryLabel = catMeta ? catMeta.name : category;

      const imgs = modalPhotos.length ? modalPhotos : ['images/hoodie-perrobco-black.jpg'];

      if (isNew) {
        const slugBase = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 28) || 'item';
        const newId = `tb-custom-${slugBase}-${Date.now().toString().slice(-4)}`;
        const ov = store.readOverrides();
        ov.added.unshift({
          id: newId,
          name,
          category,
          categoryLabel,
          price,
          sizes: sizes.length ? sizes : ['M', 'L', 'XL'],
          colours: [{ name: 'Signature Edition', hex: '#171717' }],
          badges,
          isNewArrival,
          isTrending,
          isBestseller,
          images: imgs,
          description: description || 'Added via TRENDYBHAI22 Store Admin. Confirm availability & size on WhatsApp.',
          fabric: {
            material: 'Premium Store Selection',
            weight: '320 GSM Heavyweight',
            fit: 'Relaxed Fit',
            care: 'Gentle wash'
          }
        });
        await persistOverrides(ov);
        closeEditModal();
        showToast(`Added "${name}" at ${formatINR(price)}!`);
      } else {
        const itemId = document.getElementById('form-item-id').value;
        await saveProductPatch(itemId, {
          name,
          price,
          category,
          categoryLabel,
          sizes: sizes.length ? sizes : ['M', 'L', 'XL'],
          description,
          isNewArrival,
          isTrending,
          isBestseller,
          badges,
          images: imgs
        });
        closeEditModal();
        showToast(`Saved changes for "${name}"`);
      }
    });

    // Delete / Restore Item
    document.getElementById('form-delete-btn')?.addEventListener('click', async () => {
      const itemId = document.getElementById('form-item-id').value;
      if (!itemId) return;
      const ov = store.readOverrides();
      const idx = ov.deleted.indexOf(itemId);
      if (idx >= 0) {
        ov.deleted.splice(idx, 1);
        showToast('Item restored to storefront');
      } else {
        ov.deleted.push(itemId);
        showToast('Item hidden from storefront');
      }
      await persistOverrides(ov);
      closeEditModal();
    });

    // Export Overrides JS
    document.getElementById('admin-export-btn')?.addEventListener('click', () => {
      const ov = store.readOverrides();
      const jsSource = `// TRENDYBHAI22 Catalog Overrides\nwindow.__TB22_ADMIN_OVERRIDES__ = ${JSON.stringify(ov, null, 2)};\n`;
      const blob = new Blob([jsSource], { type: 'application/javascript;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'catalog-overrides.js';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Downloaded catalog-overrides.js');
    });

    // Reset All Edits
    document.getElementById('admin-reset-all-btn')?.addEventListener('click', async () => {
      if (!window.confirm('Reset ALL edited rates, added items, and custom photo changes back to default?')) return;
      await persistOverrides({ updatedAt: Date.now(), updates: {}, added: [], deleted: [] });
      showToast('All catalog overrides reset to default');
    });
  };

  document.addEventListener('DOMContentLoaded', async () => {
    await checkServerHealth();
    renderAll();
    bindEvents();
  });
})();
