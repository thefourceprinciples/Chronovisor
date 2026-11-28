let PALIMPSEST_ORIG = null;
const OVERLAY_IMGS = { base: null, top: null };

window.loadPalimpsestImage = function(ev) {
  const file = ev.target.files?.at(0);
  if (!file) return;
  const img = new Image();
  img.onload = () => {
    const c = document.getElementById('palimpsest_canvas');
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const scale = Math.min(c.width / img.width, c.height / img.height);
    const w = img.width * scale, h = img.height * scale;
    ctx.drawImage(img, (c.width - w) / 2, (c.height - h) / 2, w, h);
    PALIMPSEST_ORIG = ctx.getImageData(0, 0, c.width, c.height);
  };
  img.src = URL.createObjectURL(file);
};

window.applyPalimpsestFilter = function(mode) {
  if (!PALIMPSEST_ORIG) return;
  const c = document.getElementById('palimpsest_canvas');
  const ctx = c.getContext('2d');
  const out = new ImageData(new Uint8ClampedArray(PALIMPSEST_ORIG.data), PALIMPSEST_ORIG.width, PALIMPSEST_ORIG.height);
  const d = out.data;

  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i + 1], b = d[i + 2];
    if (mode === 'invert') {
      d[i] = 255 - r; d[i + 1] = 255 - g; d[i + 2] = 255 - b;
    } else if (mode === 'red') {
      d[i] = r; d[i + 1] = r; d[i + 2] = r;
    } else if (mode === 'blue') {
      d[i] = b; d[i + 1] = b; d[i + 2] = b;
    } else if (mode === 'contrast') {
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const v = lum > 118 ? 255 : 0;
      d[i] = v; d[i + 1] = v; d[i + 2] = v;
    } else if (mode === 'sobel' && i > PALIMPSEST_ORIG.width * 4) {
      const prev = d[i - 4];
      const diff = Math.min(255, Math.abs(r - prev) * 4);
      d[i] = diff; d[i + 1] = diff; d[i + 2] = diff;
    }
  }
  ctx.putImageData(out, 0, 0);
};

window.exportPalimpsestPng = function() {
  const c = document.getElementById('palimpsest_canvas');
  const a = document.createElement('a');
  a.href = c.toDataURL('image/png');
  a.download = `Chronovisor_Palimpsest_Plate_${Date.now()}.png`;
  a.click();
};

window.loadOverlayImg = function(ev, slot) {
  const file = ev.target.files?.at(0);
  if (!file) return;
  const img = new Image();
  img.onload = () => {
    OVERLAY_IMGS[slot] = img;
    renderStrataOverlay();
  };
  img.src = URL.createObjectURL(file);
};

window.renderStrataOverlay = function() {
  const c = document.getElementById('overlay_canvas');
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  if (OVERLAY_IMGS.base) ctx.drawImage(OVERLAY_IMGS.base, 0, 0, c.width, c.height);
  if (OVERLAY_IMGS.top) {
    const alpha = (Number(document.getElementById('overlay_alpha')?.value || 55)) / 100;
    const wipeW = (Number(document.getElementById('overlay_wipe')?.value || 100) / 100) * c.width;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, wipeW, c.height);
    ctx.clip();
    ctx.globalAlpha = alpha;
    ctx.drawImage(OVERLAY_IMGS.top, 0, 0, c.width, c.height);
    ctx.restore();
  }
};

window.runWitnessCollation = function() {
  const a = (document.getElementById('wit_a')?.value || '').trim().split(/\s+/).filter(Boolean);
  const b = (document.getElementById('wit_b')?.value || '').trim().split(/\s+/).filter(Boolean);
  if (!a.length || !b.length) return;
  const setA = new Set(a.map(w => w.toLowerCase()));
  const setB = new Set(b.map(w => w.toLowerCase()));
  const shared = [...setA].filter(w => setB.has(w));
  const unionSize = new Set([...setA, ...setB]).size || 1;
  const pct = Math.round((shared.length / unionSize) * 100);
  const onlyA = [...setA].filter(w => !setB.has(w)).slice(0, 15);
  const onlyB = [...setB].filter(w => !setA.has(w)).slice(0, 15);

  document.getElementById('collation_score').textContent = `${pct}% Lexical Agreement`;
  document.getElementById('collation_out').textContent =
    `SHARED VOCABULARY (${shared.length} unique tokens): ${shared.slice(0, 20).join(', ')}\n\n` +
    `ONLY IN WITNESS A: ${onlyA.join(', ') || 'None'}\n` +
    `ONLY IN WITNESS B: ${onlyB.join(', ') || 'None'}`;
};
