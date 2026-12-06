/* Work grid, filters (FLIP), and Behance-style project viewer */
(() => {
  const { esc, ICONS, coverHTML, cardHTML, observe, magnetic, reduceMotion } = window.UI;
  const P = window.PROJECTS || [];

  /* Home: featured cards */
  const featured = document.getElementById('featuredGrid');
  if (featured) {
    const list = P.filter((p) => p.featured).slice(0, 3);
    featured.innerHTML = (list.length ? list : P.slice(0, 3)).map(cardHTML).join('');
    observe(featured);
  }

  const grid = document.getElementById('workGrid');
  if (!grid) return;

  grid.innerHTML = P.map(cardHTML).join('');
  observe(grid);
  const countEl = document.getElementById('workCount');
  if (countEl) countEl.textContent = String(P.length).padStart(2, '0');

  /* Filters */
  const filtersEl = document.getElementById('filters');
  const cats = ['All', ...new Set(P.map((p) => p.category))];
  filtersEl.innerHTML = cats
    .map((c, i) => {
      const n = c === 'All' ? P.length : P.filter((p) => p.category === c).length;
      return `<button class="chip${i === 0 ? ' is-active' : ''}" type="button" data-filter="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}<sup>${n}</sup></button>`;
    })
    .join('');

  filtersEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b || b.classList.contains('is-active')) return;
    filtersEl.querySelectorAll('.chip').forEach((c) => { c.classList.toggle('is-active', c === b); c.setAttribute('aria-pressed', c === b); });
    const f = b.dataset.filter;
    const cards = [...grid.children];
    // FLIP: First
    const first = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
    cards.forEach((c) => c.classList.toggle('is-filtered', f !== 'All' && c.dataset.cat !== f));
    if (reduceMotion) return;
    // Last, Invert, Play
    cards.forEach((c) => {
      if (c.classList.contains('is-filtered')) return;
      const a = first.get(c), z = c.getBoundingClientRect();
      const wasHidden = a.width === 0;
      if (wasHidden) {
        c.animate([{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' });
      } else {
        const dx = a.left - z.left, dy = a.top - z.top;
        if (dx || dy) c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' });
      }
    });
  });

  /* Viewer */
  const viewer = document.getElementById('viewer');
  const panel = viewer.querySelector('.viewer-panel');
  const content = viewer.querySelector('.viewer-content');
  const vbTitle = viewer.querySelector('.vb-title');
  let current = -1;
  let lastFocus = null;

  function render(i) {
    const p = P[i];
    const next = P[(i + 1) % P.length];
    vbTitle.textContent = p.title;
    content.innerHTML = `
      <span class="eyebrow">${esc(p.category)} · ${esc(p.year)}</span>
      <h2 class="h-display" data-split>${esc(p.title)}</h2>
      <p class="lead" style="margin-top:24px" data-reveal>${esc(p.summary)}</p>
      <div class="viewer-hero${p.image ? ' is-image' : ''}" data-reveal>${coverHTML(p)}</div>
      <dl class="viewer-meta" data-reveal>
        <div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
        <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
        <div><dt>Tools</dt><dd>${(p.tools || []).map(esc).join(', ')}</dd></div>
      </dl>
      ${(p.sections || []).map((s) => `<div class="viewer-section" data-reveal><h3>${esc(s.heading)}</h3><p>${esc(s.text)}</p></div>`).join('')}
      <div class="viewer-gallery">
        ${(p.gallery && p.gallery.length
          ? p.gallery.map((src, k) => `<img class="${k === 0 && p.gallery.length % 2 ? 'wide' : ''}" src="${esc(src)}" alt="" loading="lazy" data-reveal style="border-radius:18px">`).join('')
          : `<div class="ph wide" data-reveal><span>Project image — add <code>gallery</code> in config.js</span></div>
             <div class="ph" data-reveal>Detail</div><div class="ph" data-reveal style="--d:.1s">Detail</div>`)}
      </div>
      <a class="viewer-next" href="#${esc(next.slug)}" data-next>
        <span class="label">Next project</span>
        <span class="name">${esc(next.title)}</span>
      </a>`;
    panel.scrollTop = 0;
    observe(content);
  }

  function open(slug, push = true) {
    const i = P.findIndex((p) => p.slug === slug);
    if (i < 0) return;
    if (!viewer.classList.contains('is-open')) lastFocus = document.activeElement;
    current = i;
    render(i);
    viewer.classList.add('is-open');
    viewer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (push && location.hash !== '#' + slug) history.pushState({ slug }, '', '#' + slug);
    setTimeout(() => viewer.querySelector('.close').focus({ preventScroll: true }), 50);
  }

  function close(push = true) {
    if (!viewer.classList.contains('is-open')) return;
    viewer.classList.remove('is-open');
    viewer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (push && location.hash) history.pushState({}, '', location.pathname + location.search);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  const step = (d) => open(P[(current + d + P.length) % P.length].slug);

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (!card || e.target.closest('[data-like]')) return;
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    open(card.dataset.slug);
  });
  viewer.addEventListener('click', (e) => {
    if (e.target.closest('.viewer-backdrop') || e.target.closest('.close')) close();
    else if (e.target.closest('[data-prev]')) step(-1);
    else if (e.target.closest('[data-step-next]')) step(1);
    else if (e.target.closest('[data-next]')) { e.preventDefault(); step(1); }
  });
  document.addEventListener('keydown', (e) => {
    if (!viewer.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  window.addEventListener('popstate', () => {
    const slug = location.hash.slice(1);
    if (slug) open(slug, false); else close(false);
  });

  viewer.querySelector('.vb-actions').innerHTML = `
    <button class="icon-btn" type="button" data-prev aria-label="Previous project">${ICONS.left}</button>
    <button class="icon-btn" type="button" data-step-next aria-label="Next project">${ICONS.right}</button>
    <button class="icon-btn close" type="button" aria-label="Close project">${ICONS.close}</button>`;
  magnetic(viewer);

  if (location.hash.length > 1) {
    const slug = decodeURIComponent(location.hash.slice(1));
    setTimeout(() => open(slug, false), 350);
  }
})();
