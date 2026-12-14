/**
 * Raman M. Mohammed — Commercial 3D & Brand Visual Direction (Studio V2)
 * View-Transition Category Filters, Interactive Before/After Sliders,
 * Native <dialog closedby="any"> Lightbox, Smart Motion Playback & Contact
 */

const CONTACT_EMAIL = 'ramanmirkhan123@gmail.com';

// Curated archive in visual reading order (Hero -> ORIS Featured -> Selected Work)
// span: 'full' (6 cols), 'half' (3 cols), 'third' (2 cols)
const CURATED_WORKS = [
  {
    id: 'flight-campaign',
    file: 'flight_nb3_poster.webp',
    title: 'FLIGHT NB3 — Collection ’26',
    category: 'Footwear Campaign & Art Direction',
    group: 'footwear',
    width: 1920,
    height: 1080,
    ratio: '16x9',
    span: 'full',
    inHero: true
  },
  {
    id: 'oris-poster',
    file: 'oris_artelier_poster.webp',
    title: 'ORIS Artelier — Calibre 745',
    category: 'Key Visual & Autumn Set Direction',
    group: 'horology',
    width: 1920,
    height: 1080,
    ratio: '16x9',
    span: 'full',
    inFeatured: true
  },
  {
    id: 'oris-model-1',
    file: 'oris_model_01.webp',
    title: 'ORIS Artelier — Tailored White',
    category: 'On-Wrist Lifestyle Editorial',
    group: 'horology',
    width: 1400,
    height: 1751,
    ratio: '3x4',
    span: 'third',
    inFeatured: true
  },
  {
    id: 'oris-model-2',
    file: 'oris_model_02.webp',
    title: 'ORIS Artelier — Charcoal Studio',
    category: 'On-Wrist Studio Lookbook',
    group: 'horology',
    width: 1400,
    height: 1709,
    ratio: '3x4',
    span: 'third',
    inFeatured: true
  },
  {
    id: 'oris-model-3',
    file: 'oris_model_03.webp',
    title: 'ORIS Artelier — Casual Editorial',
    category: 'On-Wrist Contemporary Styling',
    group: 'horology',
    width: 1400,
    height: 1400,
    ratio: '3x4',
    span: 'third',
    inFeatured: true
  },
  {
    id: 'hearts-on-fire',
    file: 'hearts_on_fire_campaign.webp',
    title: 'Hearts On Fire — Light, Perfected.',
    category: 'Fine Diamond Jewelry Campaign',
    group: 'jewelry',
    width: 1920,
    height: 1080,
    ratio: '16x9',
    span: 'half'
  },
  {
    id: 'maison-orea-knot',
    file: 'maison_orea_knot_campaign.webp',
    title: 'Maison Oréa — The Knot',
    category: 'Haute Joaillerie Editorial Poster',
    group: 'jewelry',
    width: 1920,
    height: 1080,
    ratio: '16x9',
    span: 'half'
  },
  {
    id: 'piggu-campaign',
    file: 'piggu_campaign.webp?v=2',
    title: 'PIGGU — Skin Ritual Campaign',
    category: 'Skincare Editorial & Typography',
    group: 'skincare',
    width: 1920,
    height: 1080,
    ratio: '16x9',
    span: 'full'
  },
  {
    id: 'aura-campaign',
    file: 'aura_campaign.webp',
    title: 'AURA Paris — Eau de Parfum',
    category: 'Commercial Poster & 3D Set Design',
    group: 'fragrance',
    width: 1920,
    height: 1072,
    ratio: '16x9',
    span: 'full'
  },
  {
    id: 'aura-caustics',
    file: 'aura_caustics.webp',
    title: 'AURA — Golden Hour Caustics',
    category: '3D Staging & Lighting Direction',
    group: 'fragrance',
    width: 1400,
    height: 1875,
    ratio: '3x4',
    span: 'third'
  },
  {
    id: 'rainbow-midnight',
    file: 'rainbow_midnight.webp',
    title: 'Rainbow — Midnight Frosted Glass',
    category: 'Packaging & Studio Shadow Study',
    group: 'fragrance',
    width: 1400,
    height: 1875,
    ratio: '3x4',
    span: 'third'
  },
  {
    id: 'nova-burgundy',
    file: 'nova_burgundy.webp',
    title: 'NOVA MR — Burgundy Marble',
    category: 'Luxury Fragrance Campaign',
    group: 'fragrance',
    width: 1400,
    height: 1738,
    ratio: '3x4',
    span: 'third'
  }
];

/* ==========================================================================
   1. Populate Selected Work Grid + View-Transition Category Filtering
   ========================================================================== */
function renderWorkGrid(activeFilter = 'all') {
  const grid = document.getElementById('work-grid');
  if (!grid) return;

  const items = CURATED_WORKS.filter((item) => {
    if (activeFilter === 'all') return !item.inHero && !item.inFeatured;
    return item.group === activeFilter;
  });

  const fragment = document.createDocumentFragment();

  items.forEach((item, idx) => {
    const figure = document.createElement('figure');
    const spanClass = `work-item--${item.span}`;
    const ratioClass = `work-item--${item.ratio}`;
    figure.className = `work-item ${spanClass} ${ratioClass}`;
    figure.style.viewTransitionName = `work-${item.id}`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'work-trigger';
    btn.dataset.lightboxId = item.id;
    btn.setAttribute('aria-label', `Inspect ${item.title} full screen`);

    const img = document.createElement('img');
    img.src = `./assets/renders/${item.file}`;
    img.alt = `${item.title} — ${item.category}`;
    img.width = item.width;
    img.height = item.height;
    img.loading = idx <= 1 ? 'eager' : 'lazy';
    img.decoding = 'async';

    const badge = document.createElement('span');
    badge.className = 'inspect-badge';
    badge.setAttribute('aria-hidden', 'true');
    badge.textContent = 'Inspect ↗';

    btn.append(img, badge);

    const caption = document.createElement('figcaption');
    caption.className = 'work-caption';
    caption.innerHTML = `
      <span class="work-caption__title">${item.title}</span>
      <span class="work-caption__cat">${item.category}</span>
    `;

    figure.append(btn, caption);
    fragment.appendChild(figure);
  });

  grid.replaceChildren(fragment);
}

function initCategoryFilters() {
  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  if (buttons.length === 0) return;

  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      if (btn.classList.contains('is-active')) return;

      const applyUpdate = () => {
        for (const other of buttons) {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-selected', active ? 'true' : 'false');
        }
        renderWorkGrid(filter);
      };

      if (typeof document.startViewTransition === 'function') {
        document.startViewTransition(applyUpdate);
      } else {
        applyUpdate();
      }
    });
  }
}

/* ==========================================================================
   2. Interactive Before & After Comparison Sliders (Drag + Pill Snap + Reset)
   ========================================================================== */
function initCompareSliders() {
  const frames = Array.from(document.querySelectorAll('[data-compare]'));

  for (const frame of frames) {
    const input = frame.querySelector('.compare-input');
    if (!input) continue;

    let snapTimer = 0;

    const setPos = (val, animate = false) => {
      const clamped = Math.max(2, Math.min(98, Number(val)));
      if (snapTimer) clearTimeout(snapTimer);
      if (animate) {
        frame.classList.add('is-snapping');
        snapTimer = window.setTimeout(() => frame.classList.remove('is-snapping'), 360);
      } else {
        frame.classList.remove('is-snapping');
      }
      input.value = String(clamped);
      frame.style.setProperty('--pos', `${clamped}%`);
    };

    input.addEventListener('input', () => setPos(input.value, false));
    input.addEventListener('pointerdown', () => {
      frame.classList.remove('is-snapping');
      frame.classList.add('is-active');
    });
    window.addEventListener('pointerup', () => frame.classList.remove('is-active'));
    input.addEventListener('dblclick', () => setPos(50, true));

    for (const pill of frame.querySelectorAll('[data-snap]')) {
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        const target = Number(pill.getAttribute('data-snap'));
        if (!Number.isNaN(target)) setPos(target, true);
      });
    }

    setPos(input.value || 50, false);
  }
}

/* ==========================================================================
   3. Native Modal <dialog> Lightbox (Top Layer, Light Dismiss, Zoom & Swipe)
   ========================================================================== */
function initLightbox() {
  const dialog = document.getElementById('lightbox');
  const stage = document.getElementById('lightbox-stage');
  const imgEl = document.getElementById('lightbox-img');
  const counterEl = document.getElementById('lightbox-counter');
  const titleEl = document.getElementById('lightbox-title');
  const catEl = document.getElementById('lightbox-cat');
  const zoomBtn = document.getElementById('lb-zoom');
  const prevBtn = document.getElementById('lb-prev');
  const nextBtn = document.getElementById('lb-next');
  const closeBtn = document.getElementById('lb-close');

  if (!(dialog instanceof HTMLDialogElement) || !imgEl || !stage) return;

  let currentIndex = 0;
  let touchStartX = 0;

  const setZoom = (zoomed) => {
    stage.classList.toggle('is-zoomed', zoomed);
    if (zoomBtn) {
      zoomBtn.setAttribute('aria-pressed', zoomed ? 'true' : 'false');
      zoomBtn.textContent = zoomed ? 'Fit' : 'Zoom';
    }
    if (!zoomed) {
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    }
  };

  const preloadAdjacent = (idx) => {
    const total = CURATED_WORKS.length;
    for (const offset of [-1, 1]) {
      const nextItem = CURATED_WORKS[(idx + offset + total) % total];
      const preloadImg = new Image();
      preloadImg.src = `./assets/renders/${nextItem.file}`;
    }
  };

  const showSlide = (idx) => {
    currentIndex = (idx + CURATED_WORKS.length) % CURATED_WORKS.length;
    const item = CURATED_WORKS[currentIndex];
    setZoom(false);
    imgEl.src = `./assets/renders/${item.file}`;
    imgEl.alt = `${item.title} — ${item.category}`;
    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${CURATED_WORKS.length}`;
    if (titleEl) titleEl.textContent = item.title;
    if (catEl) catEl.textContent = item.category;
    preloadAdjacent(currentIndex);
  };

  const openById = (id) => {
    const found = CURATED_WORKS.findIndex((item) => item.id === id);
    showSlide(found >= 0 ? found : 0);
    if (!dialog.open) dialog.showModal();
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target instanceof Element ? e.target.closest('[data-lightbox-id]') : null;
    if (trigger) {
      openById(trigger.getAttribute('data-lightbox-id') || '');
    }
  });

  // Clicking empty dark stage around the image closes cleanly
  stage.addEventListener('click', (e) => {
    if (e.target === stage && dialog.open) dialog.close();
  });

  // Safari fallback for <dialog closedby="any"> backdrop clicks
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e) && dialog.open) dialog.close();
    });
  }

  dialog.addEventListener('close', () => {
    setZoom(false);
    dialog.returnValue = '';
  });

  imgEl.addEventListener('click', (e) => {
    e.stopPropagation();
    setZoom(!stage.classList.contains('is-zoomed'));
  });

  zoomBtn?.addEventListener('click', () => setZoom(!stage.classList.contains('is-zoomed')));
  prevBtn?.addEventListener('click', () => showSlide(currentIndex - 1));
  nextBtn?.addEventListener('click', () => showSlide(currentIndex + 1));
  closeBtn?.addEventListener('click', () => dialog.close());

  stage.addEventListener(
    'touchstart',
    (e) => {
      if (stage.classList.contains('is-zoomed') || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
    },
    { passive: true }
  );

  stage.addEventListener(
    'touchend',
    (e) => {
      if (stage.classList.contains('is-zoomed') || !touchStartX) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = 0;
      if (Math.abs(dx) > 48) {
        showSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    },
    { passive: true }
  );

  // Native <dialog> handles Escape automatically; wire Left/Right arrows only
  dialog.addEventListener('keydown', (e) => {
    if (!dialog.open) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showSlide(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      showSlide(currentIndex + 1);
    }
  });
}

/* ==========================================================================
   4. Viewport-Aware Motion Videos (Auto-Play Only When Visible + Pause Button)
   ========================================================================== */
function initSmartVideos() {
  const cards = Array.from(document.querySelectorAll('.motion-media'));
  if (cards.length === 0) return;

  const reduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const userPaused = new WeakSet();

  const syncButton = (video, btn) => {
    if (!btn) return;
    const paused = video.paused;
    btn.textContent = paused ? 'Play' : 'Pause';
    btn.setAttribute('aria-label', paused ? 'Play film' : 'Pause film');
  };

  for (const card of cards) {
    const video = card.querySelector('video[data-smart-video]');
    const btn = card.querySelector('.video-toggle');
    if (!video || !btn) continue;

    if (reduced) {
      userPaused.add(video);
      video.pause();
      syncButton(video, btn);
    }

    btn.addEventListener('click', () => {
      if (video.paused) {
        userPaused.delete(video);
        video.play().catch(() => {});
      } else {
        userPaused.add(video);
        video.pause();
      }
      syncButton(video, btn);
    });

    video.addEventListener('play', () => syncButton(video, btn));
    video.addEventListener('pause', () => syncButton(video, btn));
  }

  if (reduced || typeof IntersectionObserver === 'undefined') return;

  const obs = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target;
        if (!(video instanceof HTMLVideoElement)) continue;
        if (entry.isIntersecting && !userPaused.has(video)) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      }
    },
    { threshold: 0.2 }
  );

  for (const card of cards) {
    const video = card.querySelector('video[data-smart-video]');
    if (video) obs.observe(video);
  }
}

/* ==========================================================================
   5. Scroll Progress Fallback, Mobile Navigation, Reveals & Email Copy
   ========================================================================== */
function initScrollProgressFallback() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  const reduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || (typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline', 'scroll()'))) {
    return;
  }

  let ticking = false;
  const update = () => {
    ticking = false;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
}

function initMobileMenu() {
  const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  const setOpen = (open) => {
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  };

  btn.addEventListener('click', () => setOpen(menu.hidden));
  for (const link of menu.querySelectorAll('a')) {
    link.addEventListener('click', () => setOpen(false));
  }
}

function initScrollReveals() {
  const reduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = Array.from(document.querySelectorAll('.fade-in'));
  if (reduced || targets.length === 0 || typeof IntersectionObserver === 'undefined') return;

  document.documentElement.classList.add('js-ready');
  const obs = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  for (const el of targets) obs.observe(el);
}

function initCopyEmail() {
  const btn = document.getElementById('copy-btn');
  const toast = document.getElementById('copy-toast');
  if (!btn) return;

  let timer = 0;

  btn.addEventListener('click', async () => {
    let ok = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        ok = true;
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = CONTACT_EMAIL;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }

    if (timer) clearTimeout(timer);
    btn.textContent = ok ? 'Copied' : 'Copy Email';
    if (toast) {
      toast.textContent = ok ? `Copied ${CONTACT_EMAIL} to clipboard` : CONTACT_EMAIL;
    }

    timer = setTimeout(() => {
      btn.textContent = 'Copy Email';
      if (toast) toast.textContent = '';
    }, 2400);
  });
}

/* Bootstrap */
renderWorkGrid('all');
initCategoryFilters();
initCompareSliders();
initLightbox();
initSmartVideos();
initScrollProgressFallback();
initMobileMenu();
initScrollReveals();
initCopyEmail();
