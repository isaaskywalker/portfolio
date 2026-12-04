/* Shared UI: header, footer, page transitions, reveals, magnetic buttons */
(() => {
  const SITE = window.SITE || {};
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const page = document.body.dataset.page || '';

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const ICONS = {
    x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.3 22H3.2l7.3-8.3L2.8 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.7L8.3 3.9H6.5L17.8 20Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9.75h4V21H3V9.75Zm7 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.93 1.3-1.93 2.64V21H10V9.75Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  };

  // Only allow http(s)/mailto links from config (blocks javascript: etc.)
  const safeUrl = (u) => (/^(https?:\/\/|mailto:)/i.test(String(u || '').trim()) ? String(u).trim() : '#');
  const fmt = (n) => (n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n));

  /* Cover (generated or image) */
  function coverHTML(p, opts = {}) {
    if (p.image) return `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">`;
    const c = p.cover || {};
    return `<div class="cover p-${esc(c.pattern || 'grid')}" style="--bg-c:${esc(c.bg || '#155DFD')};--fg-c:${esc(c.fg || '#fff')}">
      <span class="cover-glyph">${esc(c.glyph || p.title.charAt(0))}</span></div>`;
  }

  /* Liked state (per browser) */
  const LIKE_KEY = 'pf-liked';
  const getLiked = () => { try { return JSON.parse(localStorage.getItem(LIKE_KEY) || '[]'); } catch { return []; } };
  const setLiked = (arr) => { try { localStorage.setItem(LIKE_KEY, JSON.stringify(arr)); } catch {} };

  function cardHTML(p, i = 0) {
    const liked = getLiked().includes(p.slug);
    return `<a class="card" href="work.html#${esc(p.slug)}" data-slug="${esc(p.slug)}" data-cat="${esc(p.category)}" data-reveal style="--d:${(i % 3) * 0.08}s">
      <div class="card-media">${coverHTML(p)}
        <div class="card-overlay"><span class="title">${esc(p.title)}</span><span>${ICONS.arrowUpRight.replace('<svg', '<svg width="22" height="22"')}</span></div>
      </div>
      <div class="card-info">
        <div><h3 class="card-title">${esc(p.title)}</h3><span class="card-cat">${esc(p.category)} · ${esc(p.year)}</span></div>
        <div class="card-stats">
          <button class="like-btn${liked ? ' is-liked' : ''}" type="button" aria-pressed="${liked}" aria-label="Appreciate ${esc(p.title)}" data-like="${esc(p.slug)}">${ICONS.heart}<span>${fmt(p.likes + (liked ? 1 : 0))}</span></button>
          <span class="stat">${ICONS.eye}${fmt(p.views)}</span>
        </div>
      </div>
    </a>`;
  }

  /* Like button (delegated) */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-like]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const slug = btn.dataset.like;
    const p = (window.PROJECTS || []).find((x) => x.slug === slug);
    let liked = getLiked();
    const on = !liked.includes(slug);
    liked = on ? [...liked, slug] : liked.filter((s) => s !== slug);
    setLiked(liked);
    document.querySelectorAll(`[data-like="${CSS.escape(slug)}"]`).forEach((b) => {
      b.classList.toggle('is-liked', on);
      b.setAttribute('aria-pressed', on);
      b.querySelector('span').textContent = fmt(p.likes + (on ? 1 : 0));
    });
    if (on && !reduceMotion) {
      btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
      for (let i = 0; i < 8; i++) {
        const s = document.createElement('i');
        s.className = 'burst';
        const a = (Math.PI * 2 * i) / 8;
        s.style.setProperty('--x', Math.cos(a) * 22 + 'px');
        s.style.setProperty('--y', Math.sin(a) * 22 + 'px');
        btn.appendChild(s);
        setTimeout(() => s.remove(), 650);
      }
    }
  });

  /* Fill [data-site="key"] with config values */
  document.querySelectorAll('[data-site]').forEach((el) => {
    const v = SITE[el.dataset.site];
    if (v != null) el.textContent = v;
  });
  if (SITE.available === false) document.querySelectorAll('[data-available]').forEach((el) => el.remove());
  if (SITE.name && document.title.includes('Your Name')) document.title = document.title.replace('Your Name', SITE.name);

  /* Header */
  const links = [
    ['index.html', 'Home', 'home'],
    ['work.html', 'Work', 'work'],
    ['about.html', 'About', 'about'],
    ['testimonial.html', 'Testimonial', 'testimonial'],
  ];
  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    headerEl.className = 'site-header';
    headerEl.innerHTML = `<div class="container header-inner">
      <a class="logo" href="index.html" data-magnetic><span class="logo-mark"></span>${esc(SITE.name)}</a>
      <nav class="nav" aria-label="Main">
        ${links.slice(1).map(([h, t, k]) => `<a href="${h}" ${k === page ? 'aria-current="page"' : ''}><span class="roll-clip"><span class="roll" data-text="${t}">${t}</span></span></a>`).join('')}
        <a class="nav-cta" href="#contact" data-magnetic><span class="roll-clip"><span class="roll" data-text="Contact">Contact</span></span></a>
      </nav>
      <button class="menu-btn" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
    </div>
    <div class="mobile-menu" aria-hidden="true">
      ${links.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}
      <a href="#contact" class="blue-white">Contact</a>
    </div>`;
    const btn = headerEl.querySelector('.menu-btn');
    const mm = headerEl.querySelector('.mobile-menu');
    const toggle = (open) => {
      document.documentElement.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mm.setAttribute('aria-hidden', !open);
      document.body.classList.toggle('no-scroll', open);
    };
    btn.addEventListener('click', () => toggle(!document.documentElement.classList.contains('menu-open')));
    mm.addEventListener('click', (e) => { if (e.target.closest('a')) toggle(false); });

    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      headerEl.classList.toggle('is-scrolled', y > 20);
      headerEl.classList.toggle('is-hidden', y > 300 && y > lastY && !document.documentElement.classList.contains('menu-open'));
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Footer */
  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.className = 'site-footer';
    footerEl.id = 'contact';
    const year = new Date().getFullYear();
    footerEl.innerHTML = `<div class="container">
      <div class="footer-card">
        <div class="footer-card-text">
          <span class="eyebrow" style="color:rgba(255,255,255,.6)">Get in touch</span>
          <a class="footer-cta" href="${esc(safeUrl('mailto:' + SITE.email))}">Let's make something <span class="hl">move${ICONS.arrowUpRight}</span></a>
          <div class="footer-email"><span>${esc(SITE.email)}</span><button class="copy-btn" type="button" data-copy="${esc(SITE.email)}">Copy</button></div>
        </div>
        <div class="socials">
          <div class="social-wrap"><a class="social" href="${esc(safeUrl(SITE.twitter))}" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" data-magnetic>${ICONS.x}</a><span class="tip">X</span></div>
          <div class="social-wrap"><a class="social" href="${esc(safeUrl(SITE.linkedin))}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-magnetic>${ICONS.linkedin}</a><span class="tip">LinkedIn</span></div>
          <div class="social-wrap"><a class="social" href="${esc(safeUrl('mailto:' + SITE.email))}" aria-label="Email" data-magnetic>${ICONS.mail}</a><span class="tip">Email</span></div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${year} ${esc(SITE.name)}</span>
        <span>${esc(SITE.location)} · <span class="clock" data-clock></span></span>
        <a href="#top" class="to-top" data-top>Back to top ↑</a>
      </div>
    </div>`;

    const clock = footerEl.querySelector('[data-clock]');
    const tick = () => {
      try {
        clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: SITE.timezone || undefined }).format(new Date());
      } catch { clock.textContent = new Date().toLocaleTimeString(); }
    };
    tick(); setInterval(tick, 1000);

    footerEl.querySelector('[data-top]').addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* Toast + copy */
  const toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  let toastT;
  const showToast = (msg) => { toast.textContent = msg; toast.classList.add('is-show'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('is-show'), 2000); };
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); showToast('Email copied ✓'); b.textContent = 'Copied'; setTimeout(() => (b.textContent = 'Copy'), 1600); }
    catch { showToast(b.dataset.copy); }
  });

  /* Smooth anchor to #contact */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href="#contact"]');
    if (!a) return;
    const t = document.getElementById('contact');
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* Page transitions: soft fade (no stripes) */
  const fade = document.createElement('div');
  fade.className = 'page-fade';
  document.body.appendChild(fade);
  let fromNav = false;
  try { fromNav = sessionStorage.getItem('pf-nav') === '1'; sessionStorage.removeItem('pf-nav'); } catch {}
  if (fromNav) requestAnimationFrame(() => requestAnimationFrame(() => fade.classList.add('is-gone')));
  else fade.classList.add('is-gone');
  window.addEventListener('pageshow', (e) => { if (e.persisted) { fade.classList.remove('is-in'); fade.classList.add('is-gone'); } });

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname) return; // same page (hash links handled elsewhere)
    if (reduceMotion) return;
    e.preventDefault();
    try { sessionStorage.setItem('pf-nav', '1'); } catch {}
    fade.classList.remove('is-gone');
    fade.classList.add('is-in');
    setTimeout(() => (location.href = url.href), 280);
  });

  /* Split text into words for line reveal */
  function splitWords(el) {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = '1';
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(' ')); return; }
            const outer = document.createElement('span');
            outer.className = 'split-line';
            outer.style.display = 'inline-block';
            const inner = document.createElement('span');
            inner.className = 'split-word';
            inner.textContent = w;
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
    el.querySelectorAll('.split-word').forEach((w, i) => w.style.setProperty('--d', (i * 0.04).toFixed(2) + 's'));
  }

  /* Reveal on scroll */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  function observe(root = document) {
    root.querySelectorAll('[data-split]').forEach((el) => { splitWords(el); io.observe(el); });
    root.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
  }

  /* Count-up numbers */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      countIO.unobserve(en.target);
      const el = en.target;
      const target = parseFloat(el.dataset.count);
      if (reduceMotion) { el.textContent = target; return; }
      const start = performance.now(), dur = 1600;
      const step = (t) => {
        const k = Math.min(1, (t - start) / dur);
        const e = 1 - Math.pow(1 - k, 4);
        el.textContent = Math.round(target * e);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach((el) => countIO.observe(el));

  /* Magnetic */
  function magnetic(root = document) {
    if (!finePointer || reduceMotion) return;
    root.querySelectorAll('[data-magnetic]').forEach((el) => {
      if (el.dataset.magDone) return;
      el.dataset.magDone = '1';
      el.style.transition = 'transform .5s cubic-bezier(.22,1,.36,1)';
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.3;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('mouseleave', () => (el.style.transform = ''));
    });
  }

  /* Marquee: duplicate content for seamless loop */
  document.querySelectorAll('[data-marquee]').forEach((m) => {
    const track = m.querySelector('.marquee-track');
    const items = m.dataset.marquee === 'clients' ? (window.CLIENTS || []) : (m.dataset.items || '').split('|');
    const html = items.map((t) => `<span class="marquee-item">${esc(t)}</span>`).join('');
    track.innerHTML = html + html;
  });

  window.UI = { esc, ICONS, fmt, coverHTML, cardHTML, observe, magnetic, showToast, reduceMotion, finePointer };

  observe();
  magnetic();
})();
