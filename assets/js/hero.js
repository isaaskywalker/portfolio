/* Landing hero — like typing on a laptop:
   1) "Portfolio" is typed in pixels, 2) a pause, 3) backspaced away,
   4) typed again in Inkbleed (each letter settles from Blurred to Soft).
   Click the word to replay. */
(() => {
  const title = document.getElementById('heroTitle');
  const canvas = document.getElementById('heroCanvas');
  if (!title || !canvas) return;

  const WORD = title.dataset.word || 'Portfolio';
  const textEl = title.querySelector('.ht-text');
  const probe = title.querySelector('.baseline-probe');
  const wrap = title.parentElement;
  const ctx = canvas.getContext('2d');
  const off = document.createElement('canvas');
  const octx = off.getContext('2d', { willReadFrequently: true });
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INK = '#222222';
  const BLUE = '#155DFD';

  let G = null;
  let runId = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const rand = (a, b) => a + Math.random() * (b - a);

  function measure() {
    textEl.textContent = WORD; // measure with the full word laid out
    const wr = wrap.getBoundingClientRect();
    const tr = title.getBoundingClientRect();
    const pr = probe.getBoundingClientRect();
    const cs = getComputedStyle(title);
    const fs = parseFloat(cs.fontSize);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.ceil(wr.width);
    const H = Math.ceil(tr.height + fs * 0.1);
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    canvas.style.left = tr.left - wr.left + 'px';
    canvas.style.top = tr.top - wr.top + 'px';
    G = { W, H, fs, ls: parseFloat(cs.letterSpacing) || 0, dpr, baseline: pr.top - tr.top, p: Math.max(5, Math.round(fs / 14)) };
  }

  function setFont(c, scale) {
    c.font = `700 ${G.fs / scale}px "Inkbleed Soft"`;
    if ('letterSpacing' in c) c.letterSpacing = G.ls / scale + 'px';
  }

  /* Pixel text + pixel caret on the canvas */
  function drawPixels(str, caretOn) {
    const { W, H, dpr, baseline, p } = G;
    const ow = Math.ceil(W / p), oh = Math.ceil(H / p);
    off.width = ow; off.height = oh;
    octx.fillStyle = INK;
    setFont(octx, p);
    octx.fillText(str, 0, baseline / p);
    const img = octx.getImageData(0, 0, ow, oh);
    const d = img.data;
    for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 105 ? 255 : 0;
    octx.putImageData(img, 0, 0);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, ow * p, oh * p);

    if (caretOn) {
      ctx.save(); setFont(ctx, 1);
      const w = str ? ctx.measureText(str).width : 0;
      ctx.restore();
      const x = Math.ceil(w / p) * p + (str ? p : 0);
      const top = Math.floor((baseline - G.fs * 0.74) / p) * p;
      ctx.fillStyle = BLUE;
      ctx.fillRect(x, top, p, Math.ceil((G.fs * 0.74) / p) * p);
    }
  }

  function addChar(ch) {
    const s = document.createElement('span');
    s.className = 'ht-char settle';
    s.textContent = ch;
    textEl.appendChild(s);
    setTimeout(() => s.classList.remove('settle'), 160);
  }

  function showFinal() {
    canvas.style.opacity = 0;
    title.classList.remove('is-hidden', 'typing');
    textEl.innerHTML = '';
    [...WORD].forEach((ch) => { const s = document.createElement('span'); s.className = 'ht-char'; s.textContent = ch; textEl.appendChild(s); });
    document.body.classList.add('hero-ready');
  }

  async function play() {
    const id = ++runId;
    const alive = () => id === runId;
    try {
      await Promise.all([
        document.fonts.load('700 100px "Inkbleed Soft"'),
        document.fonts.load('100px "Inkbleed Blurred"'),
      ]);
    } catch {}
    if (!alive()) return;
    if (reduce) { showFinal(); return; }

    // --- 1. pixel typing on canvas
    title.classList.add('is-hidden');
    measure();
    canvas.style.opacity = 1;
    let typed = '';
    let typing = false;
    let raf;
    const frame = (t) => {
      if (!alive()) return;
      drawPixels(typed, typing || Math.floor(t / 530) % 2 === 0);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    await wait(800);
    typing = true;
    for (let i = 1; i <= WORD.length; i++) {
      if (!alive()) return;
      typed = WORD.slice(0, i);
      await wait(i === 4 ? rand(220, 300) : rand(90, 190));
    }
    typing = false;

    // --- 2. wait, like re-reading what you wrote
    await wait(1300);
    if (!alive()) return;

    // --- 3. backspace
    typing = true;
    for (let i = WORD.length - 1; i >= 0; i--) {
      if (!alive()) return;
      typed = WORD.slice(0, i);
      await wait(i === WORD.length - 1 ? 260 : rand(45, 75));
    }
    typing = false;
    await wait(550);
    if (!alive()) return;
    cancelAnimationFrame(raf);

    // --- 4. retype in the real font (DOM)
    canvas.style.opacity = 0;
    textEl.innerHTML = '';
    title.classList.remove('is-hidden');
    title.classList.add('typing');
    for (let i = 0; i < WORD.length; i++) {
      if (!alive()) return;
      addChar(WORD[i]);
      await wait(i === 3 ? rand(200, 260) : rand(85, 170));
    }
    title.classList.remove('typing');
    document.body.classList.add('hero-ready');
  }

  title.addEventListener('click', () => play());
  title.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });

  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { if (title.classList.contains('is-hidden')) measure(); }, 100);
  });

  play();
})();
