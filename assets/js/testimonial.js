/* Testimonials: drag slider, tilt/spotlight cards, full-text popup */
(() => {
  const { esc, ICONS, observe, magnetic, reduceMotion, finePointer } = window.UI;
  const T = window.TESTIMONIALS || [];
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const more = '<span class="t-more">Read full <span aria-hidden="true">↗</span></span>';
  const openAttrs = (i, t) => `data-t="${i}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="Read full testimonial from ${esc(t.name)}"`;
  const person = (t) => `<div class="person"><span class="avatar">${t.photo ? `<img src="${esc(t.photo)}" alt="" loading="lazy" decoding="async">` : esc(initials(t.name))}</span><div><div class="person-name">${esc(t.name)}</div><div class="person-title">${esc(t.title)}</div></div></div>`;

  /* Home teaser */
  const teaser = document.getElementById('teaserQuote');
  if (teaser && T[0]) {
    teaser.innerHTML = `<span class="q">“</span>${esc(T[0].quote)}<span class="q">”</span> ${more}`;
    teaser.classList.add('t-open');
    teaser.setAttribute('data-t', '0'); teaser.setAttribute('role', 'button'); teaser.setAttribute('tabindex', '0');
    teaser.setAttribute('aria-haspopup', 'dialog');
    const who = document.getElementById('teaserWho');
    if (who) who.innerHTML = person(T[0]);
  }

  /* Slider */
  const track = document.getElementById('sliderTrack');
  if (track) {
    const featured = T.slice(0, 4);
    track.innerHTML = featured.map((t, i) => `<figure class="slide t-open" style="margin:0" ${openAttrs(i, t)}><blockquote class="slide-quote">${esc(t.quote)}</blockquote><figcaption class="slide-foot">${person(t)}${more}</figcaption></figure>`).join('');
    const bar = document.querySelector('#sliderProgress span');
    const count = document.getElementById('sliderCount');
    const slides = [...track.children];
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const k = max > 0 ? track.scrollLeft / max : 0;
      bar.style.transform = `scaleX(${Math.max(0.08, k)})`;
      const idx = Math.round(k * (slides.length - 1));
      count.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    };
    track.addEventListener('scroll', update, { passive: true });
    update();

    const by = (d) => {
      const w = slides[0].getBoundingClientRect().width + 24;
      track.scrollBy({ left: d * w, behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    document.querySelector('[data-slide-prev]').addEventListener('click', () => by(-1));
    document.querySelector('[data-slide-next]').addEventListener('click', () => by(1));
    document.querySelector('[data-slide-prev]').innerHTML = ICONS.left;
    document.querySelector('[data-slide-next]').innerHTML = ICONS.right;

    // drag to scroll (mouse)
    let down = false, sx = 0, sl = 0, moved = false, v = 0, lastX = 0, raf;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; sx = lastX = e.clientX; sl = track.scrollLeft; v = 0;
      cancelAnimationFrame(raf);
      track.classList.add('is-dragging');
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 3) moved = true;
      v = e.clientX - lastX; lastX = e.clientX;
      track.scrollLeft = sl - dx;
    });
    const end = () => {
      if (!down) return;
      down = false;
      // inertia, then snap
      const glide = () => {
        v *= 0.92;
        track.scrollLeft -= v;
        if (Math.abs(v) > 0.5) raf = requestAnimationFrame(glide);
        else track.classList.remove('is-dragging');
      };
      if (reduceMotion) track.classList.remove('is-dragging'); else glide();
    };
    track.addEventListener('pointerup', end);
    track.addEventListener('pointercancel', end);
    track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  }

  /* Grid */
  const grid = document.getElementById('tGrid');
  if (grid) {
    grid.innerHTML = T.map((t, i) => `<div class="t-item" style="--d:${(i % 3) * 0.08}s" data-reveal><figure class="t-card t-open" ${openAttrs(i, t)}>
      <div class="stars" aria-label="5 stars"><i></i><i></i><i></i><i></i><i></i></div>
      <p>${esc(t.quote)}</p><figcaption class="slide-foot">${person(t)}${more}</figcaption></figure></div>`).join('');
    observe(grid);
    if (finePointer && !reduceMotion) {
      grid.querySelectorAll('.t-card').forEach((c) => {
        c.addEventListener('mousemove', (e) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          c.style.setProperty('--mx', x * 100 + '%');
          c.style.setProperty('--my', y * 100 + '%');
          c.style.setProperty('--ry', (x - 0.5) * 8 + 'deg');
          c.style.setProperty('--rx', (0.5 - y) * 8 + 'deg');
        });
        c.addEventListener('mouseleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
      });
    }
  }
  /* Full-text popup: click a card to open; click outside, ✕ or Esc to close */
  if (document.querySelector('[data-t]')) {
    const modal = document.createElement('div');
    modal.className = 't-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `<div class="t-modal-backdrop" data-close></div>
      <div class="t-modal-card" role="dialog" aria-modal="true" aria-labelledby="tModalName">
        <button class="icon-btn close t-modal-close" type="button" aria-label="Close" data-close>${ICONS.close}</button>
        <div class="stars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="t-modal-body"></div>
        <div class="t-modal-person"></div>
      </div>`;
    document.body.appendChild(modal);
    const body = modal.querySelector('.t-modal-body');
    const who = modal.querySelector('.t-modal-person');
    let lastFocus = null;

    const open = (i) => {
      const t = T[i];
      if (!t) return;
      const text = (t.full && t.full.trim()) || t.quote;
      body.innerHTML = text.split(/\n\s*\n/).map((para) => `<p>${esc(para.trim())}</p>`).join('');
      who.innerHTML = person(t);
      who.querySelector('.person-name').id = 'tModalName';
      lastFocus = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      modal.querySelector('.t-modal-card').scrollTop = 0;
      setTimeout(() => modal.querySelector('.t-modal-close').focus({ preventScroll: true }), 50);
    };
    const close = () => {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    };

    document.addEventListener('click', (e) => {
      const c = e.target.closest('[data-t]');
      if (c && !modal.contains(c)) { e.preventDefault(); open(+c.dataset.t); }
    });
    document.addEventListener('keydown', (e) => {
      if (modal.classList.contains('is-open') && e.key === 'Escape') close();
      const c = e.target.closest && e.target.closest('[data-t]');
      if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+c.dataset.t); }
    });
    modal.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
  }

  magnetic();
})();
