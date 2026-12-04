/* Testimonials: drag slider + tilt/spotlight cards */
(() => {
  const { esc, ICONS, observe, magnetic, reduceMotion, finePointer } = window.UI;
  const T = window.TESTIMONIALS || [];
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const person = (t) => `<div class="person"><span class="avatar">${esc(initials(t.name))}</span><div><div class="person-name">${esc(t.name)}</div><div class="person-title">${esc(t.title)}</div></div></div>`;

  /* Home teaser */
  const teaser = document.getElementById('teaserQuote');
  if (teaser && T[0]) {
    teaser.innerHTML = `<span class="q">“</span>${esc(T[0].quote)}<span class="q">”</span>`;
    const who = document.getElementById('teaserWho');
    if (who) who.innerHTML = person(T[0]);
  }

  /* Slider */
  const track = document.getElementById('sliderTrack');
  if (track) {
    const featured = T.slice(0, 4);
    track.innerHTML = featured.map((t) => `<figure class="slide" style="margin:0"><blockquote class="slide-quote">${esc(t.quote)}</blockquote><figcaption>${person(t)}</figcaption></figure>`).join('');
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
    track.addEventListener('click', (e) => { if (moved) e.preventDefault(); }, true);
  }

  /* Grid */
  const grid = document.getElementById('tGrid');
  if (grid) {
    grid.innerHTML = T.map((t, i) => `<div class="t-item" style="--d:${(i % 3) * 0.08}s" data-reveal><figure class="t-card">
      <div class="stars" aria-label="5 stars"><i></i><i></i><i></i><i></i><i></i></div>
      <p>${esc(t.quote)}</p><figcaption>${person(t)}</figcaption></figure></div>`).join('');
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
  magnetic();
})();
