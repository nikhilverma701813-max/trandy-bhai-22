/**
 * ==========================================================================
 * TRENDYBHAI22 — GEN-Z 3D FASHION STORE INTERACTIVITY
 * Three.js WebGL 3D Hoodie Showcase + GSAP ScrollTrigger + Style Bag + WhatsApp
 * ==========================================================================
 */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Utility Helpers
     ------------------------------------------------------------------------ */
  const formatINR = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);

  const escapeHTML = (value) =>
    String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const getCleanDigits = (phoneStr) => String(phoneStr || '').replace(/\D/g, '');

  /* ------------------------------------------------------------------------
     2. WhatsApp Enquiry & Style Bag (Saved Outfit List)
     ------------------------------------------------------------------------ */
  const buildProductEnquiryMessage = (productName, size = '', colour = '') => {
    let msg = `Hello, I am interested in ${productName}. Please share more details and availability.`;
    const extras = [];
    if (size) extras.push(`Size: ${size}`);
    if (colour) extras.push(`Colour: ${colour}`);
    if (extras.length) msg += ` (${extras.join(' | ')})`;
    return msg;
  };

  const openWhatsAppEnquiry = (message) => {
    const digits = getCleanDigits(STORE_CONFIG.whatsappNumber);
    if (digits.length >= 8) {
      window.open(`https://wa.me/${digits}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      return;
    }
    alert(message);
  };

  const BAG_KEY = 'tb22_style_bag_v1';
  const loadBag = () => {
    try {
      return JSON.parse(localStorage.getItem(BAG_KEY) || '[]');
    } catch {
      return [];
    }
  };
  const saveBag = (items) => {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(items));
    } catch {
      // ignore storage limits
    }
  };

  const updateBagUI = () => {
    const bag = loadBag();
    document.querySelectorAll('[data-bag-count]').forEach((el) => {
      el.textContent = String(bag.length);
    });

    const listEl = document.getElementById('bag-items-list');
    const totalEl = document.getElementById('bag-total-price');
    if (!listEl) return;

    if (!bag.length) {
      listEl.innerHTML = `<p style="opacity: 0.85; padding: 1rem 0;">Your Style Bag is empty. Add hoodies, tees, or denim to enquire together on WhatsApp.</p>`;
      if (totalEl) totalEl.textContent = formatINR(0);
      return;
    }

    let total = 0;
    listEl.innerHTML = bag
      .map((item, idx) => {
        total += item.price || 0;
        return `
        <div class="bag-item">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" />
          <div class="bag-item__meta">
            <div style="font-size: 0.92rem;">${escapeHTML(item.name)}</div>
            <div style="font-size: 0.82rem; opacity: 0.85;">${formatINR(item.price)}</div>
          </div>
          <button type="button" class="icon-btn" data-bag-remove="${idx}" aria-label="Remove item">&times;</button>
        </div>
      `;
      })
      .join('');

    if (totalEl) totalEl.textContent = formatINR(total);
  };

  const addToBag = (productId) => {
    const prod = SAMPLE_PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;
    const bag = loadBag();
    bag.push({ id: prod.id, name: prod.name, price: prod.price, image: prod.images[0] });
    saveBag(bag);
    updateBagUI();
    const drawer = document.getElementById('bag-drawer');
    const backdrop = document.getElementById('mobile-backdrop');
    if (drawer && backdrop) {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
    }
  };

  const initBagDrawer = () => {
    updateBagUI();
    const openBtn = document.getElementById('bag-open-btn');
    const closeBtn = document.getElementById('bag-close-btn');
    const drawer = document.getElementById('bag-drawer');
    const backdrop = document.getElementById('mobile-backdrop');
    const waBagBtn = document.getElementById('bag-whatsapp-btn');
    const listEl = document.getElementById('bag-items-list');

    if (openBtn && drawer && backdrop) {
      openBtn.addEventListener('click', () => {
        drawer.classList.add('is-open');
        backdrop.classList.add('is-open');
      });
    }

    const closeBag = () => {
      if (drawer) drawer.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
    };

    if (closeBtn) closeBtn.addEventListener('click', closeBag);
    if (backdrop) backdrop.addEventListener('click', closeBag);

    if (listEl) {
      listEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-bag-remove]');
        if (!btn) return;
        const bag = loadBag();
        bag.splice(Number(btn.dataset.bagRemove), 1);
        saveBag(bag);
        updateBagUI();
      });
    }

    if (waBagBtn) {
      waBagBtn.addEventListener('click', () => {
        const bag = loadBag();
        if (!bag.length) {
          openWhatsAppEnquiry('Hello TRENDYBHAI22, I would like to enquire about your latest hoodies and streetwear.');
          return;
        }
        const names = bag.map((b, i) => `${i + 1}. ${b.name} (${formatINR(b.price)})`).join('\n');
        openWhatsAppEnquiry(`Hello TRENDYBHAI22, I am interested in these styles:\n${names}\nPlease share availability & sizes.`);
      });
    }
  };

  /* ------------------------------------------------------------------------
     3. Announcement Bar, Header, Mobile Drawer & Global Search
     ------------------------------------------------------------------------ */
  const initAnnouncementBar = () => {
    const tagEl = document.getElementById('announcement-tag');
    const textEl = document.getElementById('announcement-text');
    const linkEl = document.getElementById('announcement-link');
    const prevBtn = document.getElementById('announcement-prev');
    const nextBtn = document.getElementById('announcement-next');
    if (!tagEl || !textEl || !linkEl || !STORE_CONFIG.announcements.length) return;

    let idx = 0;
    const render = () => {
      const item = STORE_CONFIG.announcements[idx];
      tagEl.textContent = item.tag;
      textEl.textContent = item.text;
      linkEl.textContent = item.linkLabel;
      linkEl.setAttribute('href', item.linkHref);
      linkEl.onclick =
        item.linkHref === '#whatsapp-enquiry'
          ? (e) => {
              e.preventDefault();
              openWhatsAppEnquiry('Hello TRENDYBHAI22, please share current store drops & availability.');
            }
          : null;
    };

    render();
    let timer = setInterval(() => {
      idx = (idx + 1) % STORE_CONFIG.announcements.length;
      render();
    }, 5200);

    const step = (d) => {
      clearInterval(timer);
      idx = (idx + d + STORE_CONFIG.announcements.length) % STORE_CONFIG.announcements.length;
      render();
    };
    if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => step(1));
  };

  const initNavigationAndSearch = () => {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const closeDrawerBtn = document.getElementById('mobile-drawer-close');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-backdrop');

    const setDrawerState = (open) => {
      if (!drawer || !backdrop || !toggleBtn) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
    };

    if (toggleBtn) toggleBtn.addEventListener('click', () => setDrawerState(true));
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', () => setDrawerState(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawerState(false));

    const searchOpenBtn = document.getElementById('global-search-open');
    const searchCloseBtn = document.getElementById('global-search-close');
    const searchDrawer = document.getElementById('search-drawer');
    const searchInput = document.getElementById('global-search-input');
    const searchResults = document.getElementById('global-search-results');
    const searchForm = document.getElementById('global-search-form');

    const renderMiniResults = (query) => {
      if (!searchResults) return;
      const q = query.trim().toLowerCase();
      const matches = q
        ? SAMPLE_PRODUCTS.filter((p) => [p.name, p.categoryLabel, p.description].join(' ').toLowerCase().includes(q)).slice(0, 6)
        : SAMPLE_PRODUCTS.slice(0, 4);

      if (!matches.length) {
        searchResults.innerHTML = `<p style="font-size: 0.92rem;">No matching styles for "${escapeHTML(query)}".</p>`;
        return;
      }

      searchResults.innerHTML = matches
        .map(
          (p) => `
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="search-mini-card">
            <img src="${escapeHTML(p.images[0])}" alt="${escapeHTML(p.name)}" loading="lazy" />
            <div>
              <div style="font-size: 0.92rem;">${escapeHTML(p.name)}</div>
              <div style="font-size: 0.8rem; opacity: 0.85;">${escapeHTML(p.categoryLabel)} • ${formatINR(p.price)}</div>
            </div>
          </a>
        `
        )
        .join('');
    };

    const setSearchOpen = (open) => {
      if (!searchDrawer) return;
      searchDrawer.classList.toggle('is-open', open);
      if (open) {
        renderMiniResults(searchInput ? searchInput.value : '');
        setTimeout(() => searchInput && searchInput.focus(), 120);
      }
    };

    if (searchOpenBtn) searchOpenBtn.addEventListener('click', () => setSearchOpen(true));
    if (searchCloseBtn) searchCloseBtn.addEventListener('click', () => setSearchOpen(false));
    if (searchInput) searchInput.addEventListener('input', (e) => renderMiniResults(e.target.value));
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = searchInput ? searchInput.value.trim() : '';
        window.location.href = `collections.html${q ? `?q=${encodeURIComponent(q)}` : ''}`;
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDrawerState(false);
        setSearchOpen(false);
        const bag = document.getElementById('bag-drawer');
        if (bag) bag.classList.remove('is-open');
        document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => m.classList.remove('is-open'));
      }
    });
  };

  /* ------------------------------------------------------------------------
     4. Store Details Hydration
     ------------------------------------------------------------------------ */
  const hydrateStoreDetails = () => {
    const fullAddress = `${STORE_CONFIG.addressLine1}, ${STORE_CONFIG.addressLine2}, ${STORE_CONFIG.cityStatePin}`;

    document.querySelectorAll('[data-store-address]').forEach((el) => (el.textContent = fullAddress));
    document.querySelectorAll('[data-store-phone]').forEach((el) => (el.textContent = STORE_CONFIG.phoneDisplay));
    document.querySelectorAll('[data-store-hours]').forEach((el) => (el.textContent = STORE_CONFIG.openingHours));
    document.querySelectorAll('[data-store-email]').forEach((el) => (el.textContent = STORE_CONFIG.emailDisplay));
    document.querySelectorAll('[data-instagram-link]').forEach((el) => el.setAttribute('href', STORE_CONFIG.instagramUrl));
    document.querySelectorAll('[data-store-rating]').forEach((el) => {
      if (STORE_CONFIG.ratingValue && STORE_CONFIG.ratingCount) {
        el.textContent = `${STORE_CONFIG.ratingValue} ★ (${STORE_CONFIG.ratingCount} Reviews)`;
      }
    });

    const mapContainer = document.getElementById('store-map-container');
    if (mapContainer && STORE_CONFIG.mapEmbedUrl && STORE_CONFIG.mapEmbedUrl.startsWith('http')) {
      mapContainer.innerHTML = `
        <iframe
          src="${escapeHTML(STORE_CONFIG.mapEmbedUrl)}"
          title="TRENDYBHAI22 Store Map"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen>
        </iframe>
      `;
    }

    document.querySelectorAll('[data-action="directions"], [data-action="visit-store"]').forEach((btn) => {
      if (STORE_CONFIG.mapsDirectionsUrl && STORE_CONFIG.mapsDirectionsUrl.startsWith('http')) {
        btn.setAttribute('href', STORE_CONFIG.mapsDirectionsUrl);
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener noreferrer');
      }
    });

    document.querySelectorAll('[data-action="call-now"]').forEach((btn) => {
      if (STORE_CONFIG.phoneHref) btn.setAttribute('href', `tel:${STORE_CONFIG.phoneHref}`);
    });

    document.querySelectorAll('[data-whatsapp-general]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openWhatsAppEnquiry(
          btn.dataset.whatsappMsg || "Hello TRENDYBHAI22, I would like to know about your latest men's collections."
        );
      });
    });
  };

  /* ------------------------------------------------------------------------
     5. Reusable Glassmorphism Product Cards (Minimal & Large-Image Focused)
     ------------------------------------------------------------------------ */
  const createProductCardHTML = (product) => {
    const badgesHTML = (product.badges || [])
      .slice(0, 2)
      .map((b) => `<span class="badge">${escapeHTML(b)}</span>`)
      .join('');

    const dotsHTML = (product.colours || [])
      .slice(0, 4)
      .map((c) => `<span class="colour-dot" style="background-color: ${escapeHTML(c.hex)};" title="${escapeHTML(c.name)}"></span>`)
      .join('');

    return `
      <article class="product-card reveal-card" data-product-id="${escapeHTML(product.id)}">
        <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-card__media" aria-label="View ${escapeHTML(product.name)}">
          <div class="product-card__badges">${badgesHTML}</div>
          <img src="${escapeHTML(product.images[0])}" alt="${escapeHTML(product.name)}" loading="lazy" />
        </a>
        <div class="product-card__body">
          <div class="product-card__top">
            <span>${escapeHTML(product.categoryLabel)}</span>
            <span class="product-card__price">${formatINR(product.price)}</span>
          </div>
          <h3 class="product-card__title">
            <a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a>
          </h3>
          <div class="product-card__swatches">
            ${dotsHTML}
            <span>${escapeHTML((product.sizes || []).slice(0, 4).join(' · '))}</span>
          </div>
          <div class="product-card__actions">
            <button type="button" class="btn btn--primary btn--sm" data-add-bag="${escapeHTML(product.id)}">Add to Bag</button>
            <button type="button" class="btn btn--whatsapp btn--sm" data-wa-product="${escapeHTML(product.id)}">WhatsApp</button>
          </div>
        </div>
      </article>
    `;
  };

  const renderProductSection = (containerId, products) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (!products.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h3 class="section-title" style="font-size: 2rem;">No matching styles found</h3>
          <button type="button" class="btn btn--primary btn--sm" id="reset-catalog-btn" style="margin-top: 1rem;">Reset Filters</button>
        </div>
      `;
      return;
    }

    container.innerHTML = products.map(createProductCardHTML).join('');
    bindCardButtons(container);
  };

  const bindCardButtons = (scope = document) => {
    scope.querySelectorAll('[data-wa-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prod = SAMPLE_PRODUCTS.find((p) => p.id === btn.dataset.waProduct);
        if (prod) openWhatsAppEnquiry(buildProductEnquiryMessage(prod.name));
      });
    });

    scope.querySelectorAll('[data-add-bag]').forEach((btn) => {
      btn.addEventListener('click', () => addToBag(btn.dataset.addBag));
    });
  };

  /* ------------------------------------------------------------------------
     6. Homepage Sections (Trending, Best Sellers, New Arrivals, Streetwear, Tees, Hoodies)
     ------------------------------------------------------------------------ */
  const initHomepageSections = () => {
    const trending = SAMPLE_PRODUCTS.filter((p) => p.isTrending).slice(0, 4);
    const bestsellers = SAMPLE_PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);
    const newArrivals = SAMPLE_PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
    const streetwear = SAMPLE_PRODUCTS.filter((p) => p.category === 'jeans' || p.category === 'jackets').slice(0, 4);
    const oversizedTees = SAMPLE_PRODUCTS.filter((p) => p.category === 'oversized-t-shirts' || p.category === 't-shirts').slice(0, 4);
    const hoodies = SAMPLE_PRODUCTS.filter((p) => p.category === 'hoodies').slice(0, 8);

    renderProductSection('homepage-trending', trending);
    renderProductSection('homepage-bestsellers', bestsellers);
    renderProductSection('homepage-new-arrivals', newArrivals);
    renderProductSection('homepage-streetwear', streetwear);
    renderProductSection('homepage-oversized-tees', oversizedTees);
    renderProductSection('homepage-hoodies', hoodies);

    const catGrid = document.getElementById('homepage-category-grid');
    if (catGrid && typeof PRODUCT_CATEGORIES !== 'undefined') {
      catGrid.innerHTML = PRODUCT_CATEGORIES.map(
        (cat) => `
        <a href="collections.html?category=${encodeURIComponent(cat.slug)}" class="category-card">
          <img src="${escapeHTML(cat.image)}" alt="${escapeHTML(cat.name)}" loading="lazy" />
          <div class="category-card__overlay">
            <h3 class="category-card__name">${escapeHTML(cat.name)}</h3>
            <span>&rarr;</span>
          </div>
        </a>
      `
      ).join('');
    }
  };

  /* ------------------------------------------------------------------------
     7. Three.js WebGL + GSAP ScrollTrigger Interactive 3D Hoodie Showcase
     ------------------------------------------------------------------------ */
  const initThreeHoodieShowcase = () => {
    const section = document.getElementById('hoodie-3d-showcase');
    const box = document.getElementById('hoodie-3d-box');
    const canvas = document.getElementById('hoodie-three-canvas');
    const fallbackStage = document.getElementById('hoodie-3d-stage-fallback');
    const dotsWrap = document.getElementById('hoodie-3d-dots');
    const swatchesWrap = document.getElementById('hoodie-3d-swatches');

    if (!section || !box || typeof HOODIE_SHOWCASE_3D === 'undefined' || !HOODIE_SHOWCASE_3D.length) return;

    const items = HOODIE_SHOWCASE_3D;
    const total = items.length;

    const counterEl = document.getElementById('hoodie-3d-counter');
    const titleEl = document.getElementById('hoodie-3d-heading');
    const subtitleEl = document.getElementById('hoodie-3d-subtitle');
    const fabricEl = document.getElementById('hoodie-3d-fabric');
    const colourEl = document.getElementById('hoodie-3d-colour');
    const priceEl = document.getElementById('hoodie-3d-price');
    const detailsBtn = document.getElementById('hoodie-3d-details-btn');
    const waBtn = document.getElementById('hoodie-3d-wa-btn');
    const bagBtn = document.getElementById('hoodie-3d-bag-btn');
    const prevBtn = document.getElementById('hoodie-3d-prev');
    const nextBtn = document.getElementById('hoodie-3d-next');

    // Render Depth Dots & Color/Design Pills
    if (dotsWrap) {
      dotsWrap.innerHTML = items
        .map(
          (item, i) =>
            `<button type="button" class="hoodie-3d-dot ${i === 0 ? 'is-active' : ''}" data-hoodie-dot="${i}" aria-label="${escapeHTML(item.title)}"></button>`
        )
        .join('');
    }

    if (swatchesWrap) {
      swatchesWrap.innerHTML = items
        .slice(0, 6)
        .map(
          (item, i) =>
            `<button type="button" class="hoodie-3d-swatch-pill ${i === 0 ? 'is-active' : ''}" data-hoodie-dot="${i}">${escapeHTML(item.colour.split('/')[0].trim())}</button>`
        )
        .join('');
    }

    const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.hoodie-3d-dot')) : [];
    const swatches = swatchesWrap ? Array.from(swatchesWrap.querySelectorAll('.hoodie-3d-swatch-pill')) : [];

    let activeIndex = -1;
    let targetProgress = 0;
    let currentProgress = 0;
    let orbitYaw = 0;
    let orbitPitch = 0;
    let cameraZoom = 5.4;

    const updateMetadata = (idx) => {
      if (idx === activeIndex) return;
      activeIndex = idx;
      const item = items[idx];

      if (counterEl) counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      if (titleEl) titleEl.textContent = item.title;
      if (subtitleEl) subtitleEl.textContent = item.subtitle;
      if (fabricEl) fabricEl.textContent = item.fabric;
      if (colourEl) colourEl.textContent = item.colour;
      if (priceEl) priceEl.textContent = formatINR(item.price);
      if (detailsBtn) detailsBtn.setAttribute('href', `product.html?id=${encodeURIComponent(item.productId)}`);
      if (bagBtn) bagBtn.dataset.activeProd = item.productId;

      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
      swatches.forEach((s) => s.classList.toggle('is-active', Number(s.dataset.hoodieDot) === idx));
    };

    const scrollToLayer = (idx) => {
      const targetIdx = Math.max(0, Math.min(total - 1, idx));
      const rect = section.getBoundingClientRect();
      const stickyEl = section.querySelector('.hoodie-3d-sticky');
      const stickyH = stickyEl ? stickyEl.offsetHeight : window.innerHeight;
      const topOffset = stickyEl ? parseFloat(getComputedStyle(stickyEl).top) || 84 : 84;
      const scrollable = Math.max(1, rect.height - stickyH);
      const sectionTopDoc = window.scrollY + rect.top - topOffset;
      const targetY = sectionTopDoc + (targetIdx / Math.max(1, total - 1)) * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    };

    // Navigation click bindings
    [dotsWrap, swatchesWrap].forEach((wrap) => {
      if (!wrap) return;
      wrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-hoodie-dot]');
        if (btn) scrollToLayer(Number(btn.dataset.hoodieDot));
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => scrollToLayer(Math.max(0, activeIndex) - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollToLayer(Math.max(0, activeIndex) + 1));

    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const item = items[Math.max(0, activeIndex)];
        openWhatsAppEnquiry(buildProductEnquiryMessage(`${item.title} (Sample)`));
      });
    }

    if (bagBtn) {
      bagBtn.addEventListener('click', () => {
        const item = items[Math.max(0, activeIndex)];
        addToBag(item.productId);
      });
    }

    // Attempt Three.js WebGL Initialization
    let threeActive = false;
    let renderer, scene, camera;
    const hoodieMeshes = [];
    const haloRings = [];

    if (typeof THREE !== 'undefined' && canvas) {
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(box.clientWidth, box.clientHeight, false);
        if ('outputEncoding' in renderer) renderer.outputEncoding = THREE.sRGBEncoding;

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(42, box.clientWidth / Math.max(1, box.clientHeight), 0.1, 100);
        camera.position.set(0, 0, cameraZoom);

        // Studio Monochrome 3-Point Lighting (Light & Black Only)
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
        keyLight.position.set(3, 5, 6);
        scene.add(keyLight);

        const rimLeft = new THREE.PointLight(0xffffff, 0.45, 18);
        rimLeft.position.set(-4, 2, 3);
        scene.add(rimLeft);

        const rimRight = new THREE.PointLight(0xd8d8d4, 0.45, 18);
        rimRight.position.set(4, -2, 3);
        scene.add(rimRight);

        // Create curved rounded-corner alpha mask so textures float cleanly in 3D
        const maskCanvas = document.createElement('canvas');
        maskCanvas.width = 512;
        maskCanvas.height = 640;
        const mctx = maskCanvas.getContext('2d');
        mctx.fillStyle = '#000000';
        mctx.fillRect(0, 0, 512, 640);
        mctx.fillStyle = '#ffffff';
        const r = 46;
        mctx.beginPath();
        mctx.moveTo(r, 0);
        mctx.lineTo(512 - r, 0);
        mctx.quadraticCurveTo(512, 0, 512, r);
        mctx.lineTo(512, 640 - r);
        mctx.quadraticCurveTo(512, 640, 512 - r, 640);
        mctx.lineTo(r, 640);
        mctx.quadraticCurveTo(0, 640, 0, 640 - r);
        mctx.lineTo(0, r);
        mctx.quadraticCurveTo(0, 0, r, 0);
        mctx.closePath();
        mctx.fill();
        const alphaMask = new THREE.CanvasTexture(maskCanvas);

        // Sculpted gently curved 3D garment slab geometry
        const geom = new THREE.PlaneGeometry(2.65, 3.3, 22, 22);
        const posAttr = geom.attributes.position;
        for (let vi = 0; vi < posAttr.count; vi++) {
          const vx = posAttr.getX(vi);
          const vy = posAttr.getY(vi);
          const curveZ = Math.cos(vx * 0.7) * 0.16 - Math.abs(vy) * 0.03;
          posAttr.setZ(vi, curveZ);
        }
        geom.computeVertexNormals();

        const loader = new THREE.TextureLoader();

        items.forEach((item, idx) => {
          const tex = loader.load(item.image);
          if ('encoding' in tex) tex.encoding = THREE.sRGBEncoding;

          const mat = new THREE.MeshPhysicalMaterial({
            map: tex,
            alphaMap: alphaMask,
            transparent: true,
            opacity: idx === 0 ? 1 : 0.75,
            roughness: 0.55,
            metalness: 0.04,
            clearcoat: 0.18,
            side: THREE.DoubleSide
          });

          const mesh = new THREE.Mesh(geom, mat);
          scene.add(mesh);
          hoodieMeshes.push(mesh);
        });

        // Subtle Monochrome Orbit Halo Rings in 3D Space
        const ringGeom = new THREE.TorusGeometry(2.25, 0.012, 12, 90);
        const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.16 });
        const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x777773, transparent: true, opacity: 0.18 });
        const ring1 = new THREE.Mesh(ringGeom, ringMat1);
        const ring2 = new THREE.Mesh(ringGeom, ringMat2);
        ring1.rotation.set(Math.PI * 0.38, 0.25, 0);
        ring2.rotation.set(-Math.PI * 0.34, -0.35, 0.3);
        ring1.position.z = -0.8;
        ring2.position.z = -1.3;
        scene.add(ring1, ring2);
        haloRings.push(ring1, ring2);

        window.addEventListener('resize', () => {
          if (!renderer || !box) return;
          const w = box.clientWidth;
          const h = Math.max(1, box.clientHeight);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h, false);
        });

        threeActive = true;
        if (fallbackStage) fallbackStage.style.display = 'none';
      } catch {
        threeActive = false;
      }
    }

    // Build CSS 3D fallback cards if Three.js WebGL didn't initialize
    let fallbackCards = [];
    if (!threeActive && fallbackStage) {
      canvas.style.display = 'none';
      fallbackStage.innerHTML = items
        .map(
          (item, i) => `
          <article class="hoodie-3d-card">
            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" loading="${i < 3 ? 'eager' : 'lazy'}" />
          </article>
        `
        )
        .join('');
      fallbackCards = Array.from(fallbackStage.querySelectorAll('.hoodie-3d-card'));
    }

    const renderFrame = (timeSec) => {
      currentProgress += (targetProgress - currentProgress) * 0.12;
      const clamped = Math.max(0, Math.min(total - 1, currentProgress));
      updateMetadata(Math.round(clamped));

      if (threeActive) {
        camera.position.z += (cameraZoom - camera.position.z) * 0.1;

        haloRings.forEach((ring, ri) => {
          ring.rotation.z = timeSec * (ri === 0 ? 0.16 : -0.14);
        });

        hoodieMeshes.forEach((mesh, i) => {
          const offset = i - clamped;
          if (offset < -1.1 || offset > 3.8) {
            mesh.visible = false;
            return;
          }
          mesh.visible = true;

          const floatY = Math.sin(timeSec * 1.8 + i * 0.9) * 0.06;

          if (offset < 0) {
            // Exiting front 3D hoodie smoothly rotates, moves forward/away & fades out
            const exit = Math.min(1, -offset);
            mesh.position.set(-0.22 - exit * 1.15, floatY + exit * 0.75, exit * 3.1);
            mesh.rotation.set(exit * 0.28 + orbitPitch * 0.4, -exit * 0.45 + orbitYaw, exit * 0.08);
            const s = Math.max(0.55, 1 - exit * 0.25);
            mesh.scale.set(s, s, s);
            mesh.material.opacity = Math.max(0, 1 - exit * 1.45);
          } else {
            // Behind 3D hoodies visibly fanned & zooming forward smoothly
            const s = Math.max(0.58, 1 - offset * 0.1);
            mesh.scale.set(s, s, s);
            mesh.position.set(-0.22 + offset * 0.88, floatY + offset * 0.12, -offset * 2.05);
            const idleRot = offset < 0.35 ? orbitYaw : -offset * 0.12 + orbitYaw * 0.35;
            mesh.rotation.set(offset < 0.35 ? orbitPitch : -offset * 0.03, idleRot, 0);
            mesh.material.opacity = offset > 3 ? Math.max(0, 1 - (offset - 3) * 1.8) : Math.max(0.32, 1 - offset * 0.22);
          }
        });

        renderer.render(scene, camera);
      } else {
        fallbackCards.forEach((card, i) => {
          const offset = i - clamped;
          if (offset < -1.05 || offset > 3.5) {
            card.style.visibility = 'hidden';
            return;
          }
          card.style.visibility = 'visible';
          card.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));
          if (offset < 0) {
            const exit = Math.min(1, -offset);
            card.style.transform = `translate3d(${-exit * 70}px, ${-exit * 60}px, ${exit * 180}px) scale(${1 - exit * 0.25})`;
            card.style.opacity = String(Math.max(0, 1 - exit * 1.4));
          } else {
            const scale = Math.max(0.62, 1 - offset * 0.1);
            card.style.transform = `translate3d(${offset * 68}px, ${-offset * 8}px, ${-offset * 165}px) scale(${scale}) rotateY(${-offset * 4}deg)`;
            card.style.opacity = String(Math.max(0.35, 1 - offset * 0.2));
          }
        });
      }
    };

    // Wire GSAP ScrollTrigger if loaded, else native scroll listener
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.create({
        trigger: section,
        start: 'top top+=84',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => {
          targetProgress = self.progress * (total - 1);
        }
      });

      gsap.ticker.add((t) => renderFrame(t));
    } else {
      const syncScroll = () => {
        const rect = section.getBoundingClientRect();
        const stickyEl = section.querySelector('.hoodie-3d-sticky');
        const stickyH = stickyEl ? stickyEl.offsetHeight : window.innerHeight;
        const topOffset = stickyEl ? parseFloat(getComputedStyle(stickyEl).top) || 84 : 84;
        const scrollable = Math.max(1, rect.height - stickyH);
        const ratio = Math.max(0, Math.min(1, (topOffset - rect.top) / scrollable));
        targetProgress = ratio * (total - 1);
      };
      window.addEventListener('scroll', syncScroll, { passive: true });
      syncScroll();

      const loop = (now) => {
        renderFrame(now * 0.001);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    // Interactive 3D Orbit Drag, Touch Swipe & Pinch/Wheel Zoom
    let dragging = false;
    let startX = 0;
    let startY = 0;

    box.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
    });

    window.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 65) {
        scrollToLayer(Math.max(0, activeIndex) + (dx < 0 ? 1 : -1));
      }
      orbitYaw = 0;
      orbitPitch = 0;
    });

    box.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' && !dragging) return;
      const r = box.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      orbitYaw = nx * (dragging ? 0.75 : 0.28);
      orbitPitch = -ny * (dragging ? 0.45 : 0.18);
    });

    box.addEventListener('pointerleave', () => {
      if (!dragging) {
        orbitYaw = 0;
        orbitPitch = 0;
      }
    });

    let wheelLock = 0;
    box.addEventListener(
      'wheel',
      (e) => {
        if (e.ctrlKey) {
          e.preventDefault();
          const now = Date.now();
          cameraZoom = Math.max(4.1, Math.min(6.8, cameraZoom + (e.deltaY > 0 ? 0.25 : -0.25)));
          if (now - wheelLock > 260) {
            wheelLock = now;
            scrollToLayer(Math.max(0, activeIndex) + (e.deltaY > 0 ? 1 : -1));
          }
        }
      },
      { passive: false }
    );
  };

  /* ------------------------------------------------------------------------
     8. Catalog Filter Engine, Product Detail Page, Lightbox, Contact & GSAP Reveals
     ------------------------------------------------------------------------ */
  const initCatalogFilterEngine = (opts) => {
    const grid = document.getElementById(opts.gridId);
    if (!grid) return;

    const searchInput = document.getElementById(opts.searchId);
    const clearBtn = document.getElementById(opts.clearId);
    const pillsWrap = document.getElementById(opts.pillsId);
    const badgeWrap = opts.badgePillsId ? document.getElementById(opts.badgePillsId) : null;
    const sortSelect = document.getElementById(opts.sortId);
    const countEl = document.getElementById(opts.countId);

    const params = new URLSearchParams(window.location.search);
    const state = {
      category: opts.defaultCategory || (opts.syncUrl ? params.get('category') || 'all' : 'all'),
      badge: opts.defaultBadge || (opts.syncUrl ? params.get('badge') || 'all' : 'all'),
      query: opts.syncUrl ? params.get('q') || '' : '',
      sort: 'featured'
    };

    if (pillsWrap) {
      pillsWrap.innerHTML = [
        `<button type="button" class="filter-pill ${state.category === 'all' ? 'is-active' : ''}" data-category="all">All</button>`,
        ...PRODUCT_CATEGORIES.map(
          (cat) =>
            `<button type="button" class="filter-pill ${state.category === cat.slug ? 'is-active' : ''}" data-category="${escapeHTML(cat.slug)}">${escapeHTML(cat.name)}</button>`
        )
      ].join('');
    }

    if (searchInput && state.query) {
      searchInput.value = state.query;
      if (clearBtn) clearBtn.classList.add('is-visible');
    }

    const applyFilters = () => {
      let filtered = SAMPLE_PRODUCTS.filter((p) => {
        if (opts.onlyNewArrivals && !p.isNewArrival) return false;
        if (state.category !== 'all' && p.category !== state.category) return false;
        if (state.badge === 'new-arrival' && !p.isNewArrival) return false;
        if (state.badge === 'trending' && !p.isTrending) return false;
        if (state.badge === 'bestseller' && !p.isBestseller) return false;

        if (state.query.trim()) {
          const q = state.query.trim().toLowerCase();
          const hay = [p.name, p.categoryLabel, p.description, p.fabric.material].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (state.sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
      if (state.sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);

      const displayList = opts.limit ? filtered.slice(0, opts.limit) : filtered;
      if (countEl) countEl.textContent = `${displayList.length} Styles`;

      renderProductSection(opts.gridId, displayList);

      const resetBtn = document.getElementById('reset-catalog-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.category = 'all';
          state.badge = 'all';
          state.query = '';
          if (searchInput) searchInput.value = '';
          updateActivePills();
          applyFilters();
        });
      }
    };

    const updateActivePills = () => {
      if (pillsWrap) {
        pillsWrap.querySelectorAll('[data-category]').forEach((b) => b.classList.toggle('is-active', b.dataset.category === state.category));
      }
      if (badgeWrap) {
        badgeWrap.querySelectorAll('[data-badge]').forEach((b) => b.classList.toggle('is-active', b.dataset.badge === state.badge));
      }
    };

    if (pillsWrap) {
      pillsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-category]');
        if (!btn) return;
        state.category = btn.dataset.category;
        updateActivePills();
        applyFilters();
      });
    }

    if (badgeWrap) {
      badgeWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-badge]');
        if (!btn) return;
        state.badge = btn.dataset.badge;
        updateActivePills();
        applyFilters();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.query = e.target.value;
        if (clearBtn) clearBtn.classList.toggle('is-visible', state.query.length > 0);
        applyFilters();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        state.query = '';
        clearBtn.classList.remove('is-visible');
        applyFilters();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        applyFilters();
      });
    }

    updateActivePills();
    applyFilters();
  };

  const initProductDetailPage = () => {
    const root = document.getElementById('product-detail-root');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const product = SAMPLE_PRODUCTS.find((p) => p.id === params.get('id')) || SAMPLE_PRODUCTS[0];
    document.title = `${product.name} | TRENDYBHAI22`;

    const breadcrumbCat = document.getElementById('pd-breadcrumb-cat');
    const breadcrumbName = document.getElementById('pd-breadcrumb-name');
    if (breadcrumbCat) {
      breadcrumbCat.textContent = product.categoryLabel;
      breadcrumbCat.setAttribute('href', `collections.html?category=${encodeURIComponent(product.category)}`);
    }
    if (breadcrumbName) breadcrumbName.textContent = product.name;

    let selectedSize = product.sizes[0] || '';
    let selectedColour = product.colours[0] ? product.colours[0].name : '';

    root.innerHTML = `
      <div class="product-gallery">
        <div class="product-thumbs" id="pd-thumbs">
          ${product.images
            .map(
              (src, i) =>
                `<button type="button" class="product-thumb ${i === 0 ? 'is-active' : ''}" data-thumb-src="${escapeHTML(src)}"><img src="${escapeHTML(src)}" alt="${escapeHTML(product.name)}" /></button>`
            )
            .join('')}
        </div>
        <div class="product-main-image">
          <img id="pd-main-img" src="${escapeHTML(product.images[0])}" alt="${escapeHTML(product.name)}" data-lightbox-src="${escapeHTML(product.images[0])}" data-lightbox-caption="${escapeHTML(product.name)}" style="cursor: zoom-in;" />
        </div>
      </div>

      <div class="product-info">
        <span class="section-eyebrow">${escapeHTML(product.categoryLabel)}</span>
        <h1 class="section-title gradient-text--glass" style="font-size: clamp(2rem, 3.8vw, 3rem);">${escapeHTML(product.name)}</h1>
        <div style="font-size: 1.55rem;">${formatINR(product.price)}</div>
        <p style="opacity: 0.92;">${escapeHTML(product.description)}</p>

        <div>
          <div style="margin-bottom: 0.45rem;">Size: <strong id="pd-selected-size-text">${escapeHTML(selectedSize)}</strong></div>
          <div class="size-selector" id="pd-size-selector">
            ${product.sizes
              .map((sz, i) => `<button type="button" class="size-option ${i === 0 ? 'is-selected' : ''}" data-size="${escapeHTML(sz)}">${escapeHTML(sz)}</button>`)
              .join('')}
          </div>
        </div>

        <div>
          <div style="margin-bottom: 0.45rem;">Colour: <strong id="pd-selected-colour-text">${escapeHTML(selectedColour)}</strong></div>
          <div class="colour-selector" id="pd-colour-selector">
            ${product.colours
              .map(
                (c, i) =>
                  `<button type="button" class="colour-option ${i === 0 ? 'is-selected' : ''}" data-colour="${escapeHTML(c.name)}"><span class="colour-dot" style="background:${escapeHTML(c.hex)}; display:inline-block; margin-right:6px;"></span>${escapeHTML(c.name)}</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="fabric-specs">
          <div><div style="font-size:0.75rem; opacity:0.8;">Material</div><div>${escapeHTML(product.fabric.material)}</div></div>
          <div><div style="font-size:0.75rem; opacity:0.8;">Spec</div><div>${escapeHTML(product.fabric.weight)}</div></div>
          <div><div style="font-size:0.75rem; opacity:0.8;">Fit</div><div>${escapeHTML(product.fabric.fit)}</div></div>
          <div><div style="font-size:0.75rem; opacity:0.8;">Care</div><div>${escapeHTML(product.fabric.care)}</div></div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">
          <button type="button" class="btn btn--primary" id="pd-bag-btn">Add to Style Bag</button>
          <button type="button" class="btn btn--whatsapp" id="pd-whatsapp-btn">Enquire on WhatsApp</button>
        </div>
      </div>
    `;

    const mainImg = document.getElementById('pd-main-img');
    document.getElementById('pd-thumbs').addEventListener('click', (e) => {
      const thumb = e.target.closest('[data-thumb-src]');
      if (!thumb) return;
      document.querySelectorAll('#pd-thumbs .product-thumb').forEach((t) => t.classList.remove('is-active'));
      thumb.classList.add('is-active');
      mainImg.src = thumb.dataset.thumbSrc;
      mainImg.dataset.lightboxSrc = thumb.dataset.thumbSrc;
    });

    document.getElementById('pd-size-selector').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-size]');
      if (!btn) return;
      document.querySelectorAll('#pd-size-selector .size-option').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      selectedSize = btn.dataset.size;
      document.getElementById('pd-selected-size-text').textContent = selectedSize;
    });

    document.getElementById('pd-colour-selector').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-colour]');
      if (!btn) return;
      document.querySelectorAll('#pd-colour-selector .colour-option').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      selectedColour = btn.dataset.colour;
      document.getElementById('pd-selected-colour-text').textContent = selectedColour;
    });

    document.getElementById('pd-whatsapp-btn').addEventListener('click', () => {
      openWhatsAppEnquiry(buildProductEnquiryMessage(product.name, selectedSize, selectedColour));
    });
    document.getElementById('pd-bag-btn').addEventListener('click', () => addToBag(product.id));

    const related = SAMPLE_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
    renderProductSection('related-products-grid', related);
  };

  const initLightbox = () => {
    if (!document.getElementById('lightbox-modal')) {
      const lb = document.createElement('div');
      lb.id = 'lightbox-modal';
      lb.className = 'modal-backdrop';
      lb.innerHTML = `
        <div class="modal-card modal-card--lightbox">
          <button type="button" class="modal-close" id="lb-close" aria-label="Close">&times;</button>
          <img id="lb-img" alt="" style="display:none;" />
          <p id="lb-caption" style="text-align:center; margin-top:0.65rem;"></p>
        </div>
      `;
      document.body.appendChild(lb);
      const close = () => {
        lb.classList.remove('is-open');
        const img = document.getElementById('lb-img');
        if (img) {
          img.style.display = 'none';
          img.removeAttribute('src');
        }
      };
      document.getElementById('lb-close').addEventListener('click', close);
      lb.addEventListener('click', (e) => {
        if (e.target === lb) close();
      });
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-lightbox-src]');
      if (!trigger) return;
      const lb = document.getElementById('lightbox-modal');
      const img = document.getElementById('lb-img');
      img.style.display = 'block';
      img.src = trigger.dataset.lightboxSrc;
      document.getElementById('lb-caption').textContent = trigger.dataset.lightboxCaption || '';
      lb.classList.add('is-open');
    });
  };

  const initContactForms = () => {
    document.querySelectorAll('[data-contact-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.querySelector('[name="name"]')?.value.trim() || '';
        const phone = form.querySelector('[name="phone"]')?.value.trim() || '';
        const interest = form.querySelector('[name="interest"]')?.value || 'General Menswear';
        const message = form.querySelector('[name="message"]')?.value.trim() || '';
        if (!name || !phone) return;
        const feedback = form.querySelector('.form-feedback');
        if (feedback) {
          feedback.textContent = `Thank you, ${name}. Opening WhatsApp concierge now.`;
          feedback.classList.add('is-visible');
        }
        openWhatsAppEnquiry(`Hello TRENDYBHAI22, I am ${name} (${phone}) enquiring about ${interest}. ${message}`);
      });
    });
  };

  const initGalleryFilters = () => {
    const tabs = document.getElementById('gallery-filter-tabs');
    const items = document.querySelectorAll('#gallery-masonry [data-gallery-type]');
    if (!tabs || !items.length) return;
    tabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gallery-filter]');
      if (!btn) return;
      const f = btn.dataset.galleryFilter;
      tabs.querySelectorAll('[data-gallery-filter]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      items.forEach((it) => {
        it.style.display = f === 'all' || it.dataset.galleryType === f ? '' : 'none';
      });
    });
  };

  const initGSAPAnimations = () => {
    if (typeof gsap === 'undefined') return;
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      gsap.utils.toArray('.reveal-card').forEach((card) => {
        gsap.from(card, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 90%', once: true }
        });
      });
    }
  };

  /* ------------------------------------------------------------------------
     9. Futuristic 3D GLB Hero Showcase (STRIDESOFT-Inspired Centerpiece)
     ------------------------------------------------------------------------ */
  const initHeroGlbShowcase = () => {
    const heroSection = document.getElementById('hero-3d-showcase');
    const canvas = document.getElementById('hero-3d-canvas');
    if (!heroSection || !canvas) return;

    const labelEl = document.getElementById('hero-variant-label');
    const headingEl = document.getElementById('hero-variant-heading');
    const variantTagEl = document.getElementById('hero-variant-name');
    const priceEl = document.getElementById('hero-variant-price');
    const shopBtnEl = document.getElementById('hero-shop-btn');
    const dotButtons = Array.from(document.querySelectorAll('#hero-variant-dots [data-hero-variant]'));
    const wingsEl = heroSection.querySelector('.hero-futuristic__wings');

    const HERO_VARIANTS = [
      {
        name: 'Ivory Stone',
        label: 'Sample Edition • Solan Drop 01',
        title: 'Futuristic Streetwear Redefined: Bold 3D Hoodie with Sculpted Silhouette',
        price: 2299,
        href: 'collections.html?category=hoodies',
        fabric: 0xd8d6ce,
        inner: 0x262422,
        metal: 0x8b8e96
      },
      {
        name: 'Obsidian Black',
        label: '380 GSM Stealth • New Arrival',
        title: 'Obsidian Heavyweight Drape: Boxy Sculpted Streetwear Hoodie',
        price: 2199,
        href: 'product.html?id=tb-dragon-sleeve-hoodie',
        fabric: 0x22252b,
        inner: 0x090a0c,
        metal: 0xd8dbe2
      },
      {
        name: 'Chrome Ash',
        label: 'Liquid Alloy Knit • Drop 02',
        title: 'Metallic Ash Architecture: Oversized Heavy Fleece Pullover',
        price: 2399,
        href: 'product.html?id=tb-gothic-script-hoodie',
        fabric: 0x9ea3ad,
        inner: 0x2c2f36,
        metal: 0xe6e8ed
      },
      {
        name: 'Deep Slate',
        label: 'Solan Midnight Edit • Limited',
        title: 'Structured Zip-Track Fleece: Heavyweight Luxury Streetwear',
        price: 2499,
        href: 'product.html?id=tb-boho-patchwork-zip-hoodie',
        fabric: 0x3b404c,
        inner: 0x111318,
        metal: 0xc9cdd6
      }
    ];

    // Keep floating WhatsApp CTA clear of bottom-right hero price & variant dots
    const syncHeroScrollVisibility = () => {
      const heroRect = heroSection.getBoundingClientRect();
      const inView = heroRect.bottom > window.innerHeight * 0.42;
      document.body.classList.toggle('hero-in-view', inView);
    };
    syncHeroScrollVisibility();
    window.addEventListener('scroll', syncHeroScrollVisibility, { passive: true });

    let activeVariantIdx = 0;

    // Procedural Studio Equirectangular Reflection Texture for Liquid Chrome
    const createStudioEnvMap = () => {
      const envCanvas = document.createElement('canvas');
      envCanvas.width = 512;
      envCanvas.height = 256;
      const ctx = envCanvas.getContext('2d');
      ctx.fillStyle = '#030304';
      ctx.fillRect(0, 0, 512, 256);

      const bands = [
        { x: 40, y: 20, w: 96, h: 210, c: '#ffffff', a: 0.96 },
        { x: 195, y: 12, w: 68, h: 120, c: '#e8ecf5', a: 0.85 },
        { x: 310, y: 80, w: 120, h: 165, c: '#ffffff', a: 0.94 },
        { x: 0, y: 195, w: 512, h: 32, c: '#9ba2b0', a: 0.55 },
        { x: 140, y: 125, w: 80, h: 80, c: '#cfd4de', a: 0.65 }
      ];
      bands.forEach((b) => {
        ctx.save();
        ctx.globalAlpha = b.a;
        const grad = ctx.createLinearGradient(b.x, b.y, b.x + b.w, b.y + b.h);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.5, b.c);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.restore();
      });

      const tex = new THREE.CanvasTexture(envCanvas);
      tex.mapping = THREE.EquirectangularReflectionMapping;
      if ('encoding' in tex) tex.encoding = THREE.sRGBEncoding;
      return tex;
    };

    // Procedural Heavyweight Cotton Fleece Bump Texture
    const createFleeceBumpMap = () => {
      const bCanvas = document.createElement('canvas');
      bCanvas.width = 256;
      bCanvas.height = 256;
      const ctx = bCanvas.getContext('2d');
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4200; i += 1) {
        const x = (i * 73) % 256;
        const y = (i * 137) % 256;
        const v = i % 2 === 0 ? 158 : 98;
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, y, 2, 1);
      }
      const tex = new THREE.CanvasTexture(bCanvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(9, 9);
      return tex;
    };

    // Sharp Liquid-Chrome Spiky Star Sculpture Builder
    const buildChromeStarCluster = (chromeMat, mirrorX = 1) => {
      const cluster = new THREE.Group();
      const spikes = [
        { r: 0.34, h: 3.15, rx: 0, ry: 0, rz: Math.PI / 2, x: -0.95, y: 0.08, z: 0 },
        { r: 0.28, h: 2.75, rx: 0.14, ry: 0.08, rz: Math.PI * 0.27, x: -0.78, y: 0.78, z: 0.12 },
        { r: 0.30, h: 2.9, rx: -0.14, ry: 0.06, rz: Math.PI * 0.72, x: -0.82, y: -0.74, z: 0.14 },
        { r: 0.22, h: 2.25, rx: 0.22, ry: -0.18, rz: 0.06, x: 0.12, y: 0.92, z: -0.08 },
        { r: 0.23, h: 2.3, rx: -0.22, ry: -0.15, rz: Math.PI - 0.08, x: 0.14, y: -0.92, z: -0.06 },
        { r: 0.2, h: 1.95, rx: 0.42, ry: 0.35, rz: Math.PI * 0.48, x: -0.58, y: 0.28, z: 0.36 },
        { r: 0.18, h: 1.85, rx: -0.4, ry: 0.32, rz: Math.PI * 0.54, x: -0.52, y: -0.34, z: 0.35 }
      ];

      spikes.forEach((s) => {
        const coneGeo = new THREE.ConeGeometry(s.r, s.h, 4, 1);
        const mesh = new THREE.Mesh(coneGeo, chromeMat);
        mesh.position.set(s.x * mirrorX, s.y, s.z);
        mesh.rotation.set(s.rx, s.ry * mirrorX, s.rz * mirrorX);
        cluster.add(mesh);
      });

      const coreGeo = new THREE.OctahedronGeometry(0.42, 0);
      const coreMesh = new THREE.Mesh(coreGeo, chromeMat);
      coreMesh.scale.set(1.25, 1.05, 0.85);
      cluster.add(coreMesh);
      return cluster;
    };

    const materialRefs = {
      fabric: [],
      inner: [],
      metal: []
    };

    const applyVariantColors = (idx) => {
      activeVariantIdx = ((idx % HERO_VARIANTS.length) + HERO_VARIANTS.length) % HERO_VARIANTS.length;
      const v = HERO_VARIANTS[activeVariantIdx];

      dotButtons.forEach((btn, i) => {
        const isSel = i === activeVariantIdx;
        btn.classList.toggle('is-active', isSel);
        btn.setAttribute('aria-selected', String(isSel));
      });

      if (labelEl) labelEl.textContent = v.label;
      if (headingEl) headingEl.textContent = v.title;
      if (variantTagEl) variantTagEl.textContent = v.name;
      if (priceEl) priceEl.textContent = formatINR(v.price);
      if (shopBtnEl) shopBtnEl.setAttribute('href', v.href);

      const fabricCol = new THREE.Color(v.fabric);
      const innerCol = new THREE.Color(v.inner);
      const metalCol = new THREE.Color(v.metal);

      materialRefs.fabric.forEach((m) => {
        if (typeof gsap !== 'undefined') {
          gsap.to(m.color, { r: fabricCol.r, g: fabricCol.g, b: fabricCol.b, duration: 0.45, ease: 'power2.out' });
        } else {
          m.color.copy(fabricCol);
        }
      });
      materialRefs.inner.forEach((m) => m.color.copy(innerCol));
      materialRefs.metal.forEach((m) => m.color.copy(metalCol));
    };

    dotButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyVariantColors(Number(btn.dataset.heroVariant || 0));
      });
    });

    if (typeof THREE === 'undefined') return;

    let renderer, scene, camera;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(heroSection.clientWidth, heroSection.clientHeight, false);
    if ('outputEncoding' in renderer) renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(40, heroSection.clientWidth / Math.max(1, heroSection.clientHeight), 0.1, 100);
    camera.position.set(0, 0.05, 6.2);

    const studioEnv = createStudioEnvMap();
    const fleeceBump = createFleeceBumpMap();

    // High-Contrast Sculpted Studio Lighting for Fabric Folds & Self-Shadowing
    scene.add(new THREE.AmbientLight(0xffffff, 0.15));
    scene.add(new THREE.HemisphereLight(0xf6f8fc, 0x090a0d, 0.28));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.48);
    keyLight.position.set(-3.8, 4.2, 3.6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -2.8;
    keyLight.shadow.camera.right = 2.8;
    keyLight.shadow.camera.top = 2.8;
    keyLight.shadow.camera.bottom = -2.8;
    keyLight.shadow.bias = -0.0012;
    scene.add(keyLight);

    const rimTop = new THREE.DirectionalLight(0xeef2ff, 1.35);
    rimTop.position.set(0.8, 5.2, -3.4);
    scene.add(rimTop);

    const fillRight = new THREE.PointLight(0xb8c0cc, 0.55, 22);
    fillRight.position.set(4.8, -1.6, 3.2);
    scene.add(fillRight);

    const underGlow = new THREE.PointLight(0xffffff, 0.28, 14);
    underGlow.position.set(0, -3.5, 2.2);
    scene.add(underGlow);

    // Chrome Star Clusters on Left & Right Edges
    const chromeMaterial = new THREE.MeshStandardMaterial({
      color: 0xf4f6f9,
      metalness: 1.0,
      roughness: 0.045,
      envMap: studioEnv,
      envMapIntensity: 1.9
    });
    const leftChromeStar = buildChromeStarCluster(chromeMaterial, -1);
    const rightChromeStar = buildChromeStarCluster(chromeMaterial, 1);
    scene.add(leftChromeStar);
    scene.add(rightChromeStar);

    // Soft Floor Contact Shadow Beneath Floating Hoodie
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext('2d');
    const sgrad = sctx.createRadialGradient(128, 64, 8, 128, 64, 118);
    sgrad.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
    sgrad.addColorStop(0.5, 'rgba(180, 190, 210, 0.06)');
    sgrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 256, 128);
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 1.3),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.92, -0.2);
    scene.add(shadowPlane);

    const hoodiePivot = new THREE.Group();
    scene.add(hoodiePivot);

    const configureHoodieMaterials = (rootObj) => {
      materialRefs.fabric = [];
      materialRefs.inner = [];
      materialRefs.metal = [];

      const seenMats = new Set();
      const v = HERO_VARIANTS[activeVariantIdx];
      rootObj.traverse((child) => {
        if (!child.isMesh) return;
        child.castShadow = true;
        child.receiveShadow = true;

        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((mat) => {
          if (!mat || seenMats.has(mat)) return;
          seenMats.add(mat);

          const nameLower = `${child.name || ''} ${mat.name || ''}`.toLowerCase();
          if (nameLower.includes('material942') || nameLower.includes('slider') || nameLower.includes('zip') || nameLower.includes('metal')) {
            mat.color.setHex(v.metal);
            mat.metalness = 0.94;
            mat.roughness = 0.18;
            mat.envMap = studioEnv;
            mat.envMapIntensity = 1.6;
            mat.needsUpdate = true;
            materialRefs.metal.push(mat);
          } else if (nameLower.includes('inner') || nameLower.includes('_side_')) {
            mat.color.setHex(v.inner);
            mat.roughness = 0.95;
            mat.metalness = 0.02;
            mat.side = THREE.DoubleSide;
            mat.needsUpdate = true;
            materialRefs.inner.push(mat);
          } else {
            mat.color.setHex(v.fabric);
            mat.roughness = 0.9;
            mat.metalness = 0.02;
            mat.side = THREE.DoubleSide;
            if (!mat.normalMap) {
              mat.bumpMap = fleeceBump;
              mat.bumpScale = 0.032;
            } else {
              mat.normalScale = new THREE.Vector2(1.15, 1.15);
            }
            mat.envMap = studioEnv;
            mat.envMapIntensity = 0.22;
            mat.needsUpdate = true;
            materialRefs.fabric.push(mat);
          }
        });
      });
    };

    const normalizeAndMountHoodie = (obj) => {
      obj.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(obj);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      obj.position.sub(center);
      const centeredWrap = new THREE.Group();
      centeredWrap.add(obj);

      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const targetSize = 2.82;
      centeredWrap.scale.setScalar(targetSize / maxDim);
      centeredWrap.rotation.x = 0.04;

      configureHoodieMaterials(centeredWrap);
      hoodiePivot.add(centeredWrap);

      if (typeof gsap !== 'undefined') {
        gsap.from(hoodiePivot.scale, { x: 0.84, y: 0.84, z: 0.84, duration: 1.15, ease: 'power3.out' });
        gsap.from(hoodiePivot.position, { y: -0.35, duration: 1.15, ease: 'power3.out' });
      }
    };

    const buildFallbackProceduralHoodie = () => {
      const grp = new THREE.Group();
      const bodyGeo = new THREE.CylinderGeometry(0.88, 0.96, 1.75, 28, 12);
      bodyGeo.scale(1.0, 1.0, 0.56);
      grp.add(new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial()));

      const hoodGeo = new THREE.SphereGeometry(0.58, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.75);
      const hood = new THREE.Mesh(hoodGeo, new THREE.MeshStandardMaterial());
      hood.position.set(0, 1.12, -0.04);
      grp.add(hood);

      [-1, 1].forEach((side) => {
        const sleeveGeo = new THREE.CylinderGeometry(0.24, 0.2, 1.45, 16);
        const sleeve = new THREE.Mesh(sleeveGeo, new THREE.MeshStandardMaterial());
        sleeve.position.set(side * 1.12, 0.14, 0.04);
        sleeve.rotation.z = side * 0.34;
        grp.add(sleeve);
      });
      return grp;
    };

    if (typeof THREE.GLTFLoader === 'function') {
      const gltfLoader = new THREE.GLTFLoader();
      gltfLoader.load(
        'assets/hoodie.glb',
        (gltf) => {
          normalizeAndMountHoodie(gltf.scene || gltf.scenes[0]);
        },
        undefined,
        () => {
          normalizeAndMountHoodie(buildFallbackProceduralHoodie());
        }
      );
    } else {
      normalizeAndMountHoodie(buildFallbackProceduralHoodie());
    }

    // GSAP Editorial Entrance Animations
    if (typeof gsap !== 'undefined') {
      gsap.from('.hero-topbar', { y: -18, opacity: 0, duration: 0.75, ease: 'power3.out' });
      gsap.from('.hero-futuristic__bottom-left', { y: 24, opacity: 0, duration: 0.85, delay: 0.15, ease: 'power3.out' });
      gsap.from('.hero-futuristic__bottom-right', { y: 24, opacity: 0, duration: 0.85, delay: 0.25, ease: 'power3.out' });
      if (wingsEl) {
        gsap.from(wingsEl, { scale: 0.9, opacity: 0, duration: 1.05, delay: 0.08, ease: 'power2.out' });
      }
    }

    // Responsive Layout Positioning
    let hoodieAnchorY = 0.22;
    let baseWingY = -12;
    const handleResize = () => {
      const w = Math.max(1, heroSection.clientWidth);
      const h = Math.max(1, heroSection.clientHeight);
      camera.aspect = w / h;

      const isMobile = w < 640;
      camera.position.z = isMobile ? 7.55 : w < 960 ? 6.6 : 6.15;
      hoodieAnchorY = isMobile ? 0.3 : 0.05;
      baseWingY = isMobile ? -26 : -10;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      const vFovRad = (camera.fov * Math.PI) / 180;
      const halfVisH = Math.tan(vFovRad / 2) * (camera.position.z - -0.45);
      const halfVisW = halfVisH * camera.aspect;
      const edgeOffset = isMobile ? halfVisW * 1.18 : halfVisW * 1.12;
      const starScale = isMobile ? 0.44 : w < 1024 ? 0.62 : 0.76;

      leftChromeStar.position.set(-edgeOffset, isMobile ? 0.6 : 0.08, -0.45);
      rightChromeStar.position.set(edgeOffset, isMobile ? 0.6 : 0.08, -0.45);
      leftChromeStar.scale.setScalar(starScale);
      rightChromeStar.scale.setScalar(starScale);

      if (wingsEl) {
        wingsEl.style.transform = `translate3d(0px, ${baseWingY}px, 0)`;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Interactive Mouse Follow + Drag Spin
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragSpinOffset = 0;
    let currentDragSpin = 0;

    heroSection.addEventListener('pointermove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));

      if (isDragging) {
        const dx = e.clientX - dragStartX;
        dragStartX = e.clientX;
        dragSpinOffset += dx * 0.0085;
      }
    });

    canvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      dragStartX = e.clientX;
    });
    window.addEventListener('pointerup', () => {
      isDragging = false;
    });
    heroSection.addEventListener('pointerleave', () => {
      targetMouseX = 0;
      targetMouseY = 0;
    });

    // Animation Loop
    let clockTime = 0;
    let lastTs = performance.now();
    const animateHero = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      clockTime += dt;

      currentMouseX += (targetMouseX - currentMouseX) * 0.06;
      currentMouseY += (targetMouseY - currentMouseY) * 0.06;
      if (!isDragging) {
        dragSpinOffset *= 0.94;
      }
      currentDragSpin += (dragSpinOffset - currentDragSpin) * 0.1;

      const floatBob = Math.sin(clockTime * 1.45) * 0.1;
      hoodiePivot.position.y = hoodieAnchorY + floatBob;
      hoodiePivot.rotation.y = currentMouseX * 0.36 + currentDragSpin + Math.sin(clockTime * 0.55) * 0.05;
      hoodiePivot.rotation.x = currentMouseY * 0.14;

      shadowPlane.position.y = hoodieAnchorY - 1.92;
      const shadowScale = 1 - floatBob * 0.45;
      shadowPlane.scale.set(shadowScale, shadowScale, 1);

      // Subtle liquid chrome star reflections & counter-drift
      leftChromeStar.rotation.z = Math.sin(clockTime * 0.8) * 0.06 + currentMouseY * 0.12;
      leftChromeStar.rotation.y = 0.28 + currentMouseX * 0.25 + Math.cos(clockTime * 0.65) * 0.06;
      rightChromeStar.rotation.z = -Math.sin(clockTime * 0.8) * 0.06 - currentMouseY * 0.12;
      rightChromeStar.rotation.y = -0.28 + currentMouseX * 0.25 - Math.cos(clockTime * 0.65) * 0.06;

      if (wingsEl) {
        wingsEl.style.transform = `translate3d(${-currentMouseX * 10}px, ${baseWingY - currentMouseY * 8}px, 0)`;
      }

      renderer.render(scene, camera);
      requestAnimationFrame(animateHero);
    };
    requestAnimationFrame(animateHero);
  };

  document.addEventListener('DOMContentLoaded', () => {
    initAnnouncementBar();
    initNavigationAndSearch();
    initBagDrawer();
    hydrateStoreDetails();
    initHomepageSections();
    initHeroGlbShowcase();
    initThreeHoodieShowcase();

    initCatalogFilterEngine({
      gridId: 'collections-grid',
      searchId: 'collections-search-input',
      clearId: 'collections-search-clear',
      pillsId: 'collections-category-pills',
      badgePillsId: 'collections-badge-pills',
      sortId: 'collections-sort-select',
      countId: 'collections-results-count',
      syncUrl: true
    });

    initCatalogFilterEngine({
      gridId: 'new-arrivals-page-grid',
      searchId: 'new-arrivals-search-input',
      clearId: 'new-arrivals-search-clear',
      pillsId: 'new-arrivals-category-pills',
      sortId: 'new-arrivals-sort-select',
      countId: 'new-arrivals-results-count',
      onlyNewArrivals: true,
      syncUrl: false
    });

    initProductDetailPage();
    initLightbox();
    initContactForms();
    initGalleryFilters();
    initGSAPAnimations();
  });
})();
