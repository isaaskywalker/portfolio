/* About: interactive pixel portrait.
   - SITE.portrait 이미지가 있으면: 픽셀화된 사진이 마우스를 올리면 선명해집니다.
   - 없으면: "Hi!" 픽셀 필드가 커서를 피해 흩어집니다. */
(() => {
  const host = document.getElementById('portrait');
  if (!host) return;
  const canvas = host.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SITE = window.SITE || {};
  let W, H, dpr, cells = [], mouse = { x: -999, y: -999 }, img = null, pix = 28, pixTarget = 28;

  function size() {
    const r = host.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!img) buildCells();
  }

  function buildCells() {
    const s = Math.max(12, Math.round(W / 26));
    const cols = Math.ceil(W / s), rows = Math.ceil(H / s);
    const o = document.createElement('canvas');
    o.width = cols; o.height = rows;
    const c = o.getContext('2d');
    c.fillStyle = '#000';
    c.font = `700 ${Math.round(cols * 0.42)}px "Inkbleed Soft", sans-serif`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('Hi!', cols / 2, rows * 0.46);
    const d = c.getImageData(0, 0, cols, rows).data;
    cells = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const on = d[(y * cols + x) * 4 + 3] > 110;
      cells.push({ hx: x * s, hy: y * s, x: x * s, y: y * s, vx: 0, vy: 0, s, on, tw: Math.random() });
    }
  }

  function drawField() {
    ctx.fillStyle = '#155DFD';
    ctx.fillRect(0, 0, W, H);
    const R = W * 0.22;
    for (const c of cells) {
      const cx = c.hx + c.s / 2, cy = c.hy + c.s / 2;
      const dx = cx - mouse.x, dy = cy - mouse.y;
      const dist = Math.hypot(dx, dy);
      let tx = c.hx, ty = c.hy;
      if (dist < R && !reduce) {
        const f = (1 - dist / R) * 38;
        tx += (dx / (dist || 1)) * f; ty += (dy / (dist || 1)) * f;
      }
      c.vx = (c.vx + (tx - c.x) * 0.12) * 0.78;
      c.vy = (c.vy + (ty - c.y) * 0.12) * 0.78;
      c.x += c.vx; c.y += c.vy;
      if (c.on) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(c.x + 1, c.y + 1, c.s - 2, c.s - 2);
      } else {
        c.tw += 0.01;
        const a = 0.06 + 0.06 * Math.sin(c.tw * 3);
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fillRect(c.x + c.s / 2 - 1, c.y + c.s / 2 - 1, 2, 2);
      }
    }
  }

  const off = document.createElement('canvas');
  const octx = off.getContext('2d');
  function drawImage() {
    pix += (pixTarget - pix) * 0.12;
    const p = Math.max(1, Math.round(pix));
    const ow = Math.ceil(W / p), oh = Math.ceil(H / p);
    off.width = ow; off.height = oh;
    const sc = Math.max(W / img.width, H / img.height);
    const iw = img.width * sc, ih = img.height * sc;
    octx.drawImage(img, (W - iw) / 2 / p, (H - ih) / 2 / p, iw / p, ih / p);
    ctx.imageSmoothingEnabled = p <= 1;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(off, 0, 0, ow * p, oh * p);
  }

  function loop() {
    img ? drawImage() : drawField();
    requestAnimationFrame(loop);
  }

  host.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    pixTarget = 1;
  });
  host.addEventListener('mouseleave', () => { mouse.x = mouse.y = -999; pixTarget = 28; });
  host.addEventListener('touchstart', () => { pixTarget = pixTarget === 1 ? 28 : 1; }, { passive: true });

  const start = () => { size(); loop(); };
  window.addEventListener('resize', size);
  if (SITE.portrait) {
    const im = new Image();
    im.onload = () => { img = im; start(); };
    im.onerror = () => document.fonts.ready.then(start);
    im.src = SITE.portrait;
  } else {
    document.fonts.ready.then(start);
  }
})();
