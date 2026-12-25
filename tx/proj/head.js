// "부상자 0명" 로보택시 — Tesla vs Waymo safety numbers.
const W = 1920, H = 1080, FPS = 30;
const cv = document.getElementById('out'), ctx = cv.getContext('2d');
let DUR = 200, TL = null, CAPS = [], SC = [];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const eo = t => 1 - Math.pow(1 - clamp(t), 3);
const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const back = (t, s = 1.6) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
const ap = (t, t0, d = 0.3) => eo(seg(t, t0, t0 + d));
const C = { bg: '#0E0E0C', panel: '#151512', ink: '#F7F5EF', honey: '#FFC21A', red: '#FF4A3D', grey: '#8D8B83', dark: '#5E5C55', rule: 'rgba(255,255,255,.045)', margin: 'rgba(255,74,61,.38)', paper: '#F3EFE6' };
const K9 = s => `900 ${s}px KB`, K7 = s => `700 ${s}px KM`, K5 = s => `500 ${s}px KR`, P7 = s => `700 ${s}px PN, KB`, P5 = s => `500 ${s}px PM, KR`;

// ---------- timeline helpers ----------
const Lt = id => TL.lines[id];
function kw(id, sub, off = 0) { const l = Lt(id); const i = l.chars.indexOf(sub); if (i < 0) { console.warn('kw miss', id, sub); return l.t0; } return l.ts[i] + l.t0 + off; }
const EVS = [];   // sound events registered while building (stamp, whoosh, shutter, roll, pop, tick)
const ev = (type, t, d) => (EVS.push({ type, t, d }), t);

// ---------- drawing primitives ----------
function text(s, x, y, font, color, align = 'left', base = 'alphabetic') { ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base; ctx.fillText(s, x, y); }
function tw(s, font) { ctx.font = font; return ctx.measureText(s).width; }
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function A(a, f) { ctx.save(); ctx.globalAlpha *= clamp(a); f(); ctx.restore(); }
function at(x, y, s, f, rot = 0) { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(s, s); f(); ctx.restore(); }
// fixed-width digit cells so counters never jitter
function num(s, x, y, size, color, align = 'left', font = P7) {
  ctx.font = font(size); const cw = ctx.measureText('0').width;
  const wOf = ch => /[0-9]/.test(ch) ? cw : ctx.measureText(ch).width;
  let tot = 0; for (const ch of s) tot += wOf(ch);
  let cx = align === 'left' ? x : align === 'right' ? x - tot : x - tot / 2;
  ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  for (const ch of s) { const w = wOf(ch); ctx.fillText(ch, cx + (w - ctx.measureText(ch).width) / 2, y); cx += w; }
  return tot;
}
const fmt = n => Math.round(n).toLocaleString('en-US');
// yellow block behind a word, wiping left -> right
function block(s, x, y, size, k, font = K9, fg = C.bg, bg = C.honey, pad = 0.22) {
  const w = tw(s, font(size)), p = size * pad;
  ctx.fillStyle = bg; ctx.fillRect(x - p, y - size * 0.92, (w + 2 * p) * eo(k), size * 1.22);
  ctx.save(); ctx.beginPath(); ctx.rect(x - p, y - size, (w + 2 * p) * eo(k), size * 1.4); ctx.clip(); text(s, x, y, font(size), fg); ctx.restore();
  return w;
}
function slam(t, t0, f, x, y) { const k = seg(t, t0, t0 + 0.13); if (k <= 0) return; at(x, y, lerp(1.3, 1, back(k)), () => A(seg(t, t0, t0 + 0.04), f)); }
// the ledger card: the ground every data card stands on
function ledger(t, a, slide = true, x0 = 0) {
  const k = slide ? eo(seg(t, a - 0.05, a + 0.13)) : 1; const ox = (1 - k) * W;
  ctx.save(); ctx.translate(ox, 0);
  ctx.fillStyle = C.panel; ctx.fillRect(x0, 0, W - x0, H);
  ctx.fillStyle = C.rule; for (let y = 54; y < H; y += 54) ctx.fillRect(x0, y, W - x0, 2);
  ctx.fillStyle = C.margin; ctx.fillRect(x0 + 78, 0, 2, H); ctx.fillRect(x0 + 86, 0, 2, H);
  if (k < 1) { ctx.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 7; i++) ctx.fillRect(x0 - 200 - i * 60, 120 + i * 130, 160 + 90 * (i % 3), 3); }
  ctx.restore();
}
function ground(t) {   // dark desk with a slow honey glow drifting under everything
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  const gx = 1300 + 260 * Math.sin(t * 0.13), gy = 420 + 120 * Math.cos(t * 0.11);
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 900); g.addColorStop(0, 'rgba(255,194,26,.07)'); g.addColorStop(1, 'rgba(255,194,26,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.025)'; for (let x = 0; x < W; x += 96) ctx.fillRect(x, 0, 1, H); for (let y = 0; y < H; y += 96) ctx.fillRect(0, y, W, 1);
}
function push(t, a, b, z1 = 1.03, cx = W / 2, cy = H / 2) { const z = lerp(1, z1, eio(seg(t, a, b))); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function title(t, t0, ko, en, x = 150, y = 285) {   // chart title, top left
  slam(t, t0, () => text(ko, 0, 0, K9(64), C.ink), x, y);
  A(ap(t, t0 + 0.1, 0.18), () => text(en, x, y + 50 + 10 * (1 - ap(t, t0 + 0.1, 0.18)), P5(28), '#BDBAB0'));
}
function src(t, t0, label) {   // source tag, slides in under the channel logo
  const k = ap(t, t0, 0.25); if (k <= 0) return;
  ctx.save(); ctx.translate(-260 * (1 - k), 0); ctx.globalAlpha = k;
  const w = tw(label, K7(24)) + 92;
  ctx.fillStyle = 'rgba(14,14,12,.82)'; ctx.fillRect(34, 152, w, 42); ctx.fillStyle = C.honey; ctx.fillRect(34, 152, 6, 42);
  text('출처', 52, 181, K7(22), C.honey); text(label, 106, 182, K7(24), C.ink);
  ctx.restore();
}
function chip(s, x, y, k, col = C.honey, fg = C.bg, size = 30) {
  if (k <= 0) return; const w = tw(s, K7(size)) + size;
  A(k, () => { ctx.fillStyle = col; rr(x, y - size * 1.05, w * eo(k), size * 1.5, 6); ctx.fill(); text(s, x + size / 2, y, K7(size), fg); });
  return w;
}
function monogram(x, y, r, s, col) {   // initials badge: stands in for a person, never a likeness
  ctx.fillStyle = '#1F1E1A'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = r * 0.08; ctx.stroke();
  text(s, x, y + r * 0.02, P7(r * 0.78), col, 'center', 'middle');
}
function wrap(s, font, maxW) { ctx.font = font; const words = s.split(' '); const out = []; let cur = ''; for (const w of words) { const n = cur ? cur + ' ' + w : w; if (ctx.measureText(n).width > maxW && cur) { out.push(cur); cur = w; } else cur = n; } if (cur) out.push(cur); return out; }
// quote lines with a highlighter that sweeps the marked words
function quote(lines, x, y, size, lh, col, marks, t) {
  lines.forEach((ln, i) => {
    const yy = y + i * lh;
    for (const m of marks) if (m.line === i) {
      ctx.font = P5(size); const x0 = x + ctx.measureText(ln.slice(0, m.from)).width, w = ctx.measureText(ln.slice(m.from, m.to)).width;
      const k = eo(seg(t, m.t, m.t + 0.4)); ctx.fillStyle = m.col || 'rgba(255,194,26,.9)'; ctx.fillRect(x0 - 6, yy - size * 0.86, (w + 12) * k, size * 1.12);
    }
    text(ln, x, yy, P5(size), col);
  });
}
function flashAt(t, t0, d = 0.12) { const k = seg(t, t0, t0 + d); if (k <= 0 || k >= 1) return; ctx.fillStyle = `rgba(255,255,255,${(1 - k) * .85})`; ctx.fillRect(0, 0, W, H); }
function ring(t, t0, x, y, r0, r1, col = C.honey) { const k = seg(t, t0, t0 + 0.7); if (k <= 0 || k >= 1) return; ctx.strokeStyle = col; ctx.globalAlpha = 1 - k; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, lerp(r0, r1, eo(k)), 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
function stamp(t, t0, s, x, y, col = C.red, size = 64, rot = -0.08) {
  const k = seg(t, t0, t0 + 0.16); if (k <= 0) return;
  at(x, y, lerp(2.2, 1, eo(k)), () => A(k * 0.95, () => {
    const w = tw(s, K9(size)) + size;
    ctx.strokeStyle = col; ctx.lineWidth = 7; rr(-w / 2, -size * 0.85, w, size * 1.5, 10); ctx.stroke();
    text(s, 0, size * 0.36, K9(size), col, 'center');
  }), rot);
}

// ---------- caption card (the subtitle is the graphic) ----------
function capCard(t) {
  const c = CAPS.find(c => t >= c.t0 && t < c.t1); if (!c) return;
  const g = ctx.createLinearGradient(0, 760, 0, H); g.addColorStop(0, 'rgba(14,14,12,0)'); g.addColorStop(1, 'rgba(14,14,12,.86)');
  ctx.fillStyle = g; ctx.fillRect(0, 760, W, H - 760);
  const size = 62, font = K9(size); let w = 0;
  for (const [s, h] of c.parts) w += tw(s, font) + (h ? 24 : 0);
  const x0 = (W - w) / 2, y = 1000, k = seg(t, c.t0, c.t0 + 0.13);
  ctx.save(); ctx.translate(W / 2, y - 20); ctx.scale(lerp(1.18, 1, back(k)), lerp(1.18, 1, back(k))); ctx.translate(-W / 2, -(y - 20));
  ctx.globalAlpha = seg(t, c.t0, c.t0 + 0.04);
  let x = x0;
  for (const [s, h] of c.parts) {
    if (h) { block(s, x + 12, y, size, seg(t, c.t0 + 0.12, c.t0 + 0.24)); x += tw(s, font) + 24; }
    else { ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 20; text(s, x, y, font, C.ink); ctx.shadowBlur = 0; x += tw(s, font); }
  }
  ctx.restore();
}
function bug(t) {   // channel logo + topic, top left
  if (LOGO.complete && LOGO.naturalWidth) ctx.drawImage(LOGO, 34, 34, 170, 170 * LOGO.naturalHeight / LOGO.naturalWidth);
  A(ap(t, 0.2, 0.3), () => { text('부상자 0명?', 228, 74, K9(30), C.ink); text('로보택시 팩트체크', 228, 112, K7(24), C.honey); });
}
const LOGO = new Image(); LOGO.src = 'logo.png';


// ---------- real footage: photos are drawn here, video windows are filled by compose.py ----------
const IMG = {}; for (const n of ['sf_cab', 'miami_cab', 'i5_cab', 'inside_cab', 'waymo', 'pothole']) { const im = new Image(); im.src = `clips/${n}.jpg`; IMG[n] = im; }
const WIN = { R: [960, 200, 840, 472], C: [360, 150, 1200, 675] };
function frameWin(r, label, credit, k) {
  const [x, y, w, h] = r;
  ctx.strokeStyle = C.honey; ctx.lineWidth = 4; ctx.strokeRect(x - 6, y - 6, w + 12, h + 12);
  const lw = tw(label, K7(24)) + 28; ctx.fillStyle = C.honey; ctx.fillRect(x - 6, y + h + 6, lw, 38); text(label, x + 8, y + h + 33, K7(24), C.bg);
  text(credit, x + w + 4, y + h + 32, K5(20), C.grey, 'right');
}
let FT = {}; const FR = {};   // footage.json, and the one decoded frame per clip that render(t) needs
const ftNo = (n, t) => Math.max(1, Math.min(FT[n].n, Math.floor((t - FT[n].t0) * FPS + 1e-4) + 1));
async function prep(t) {   // load the footage frames visible at t before render(t)
  await Promise.all(Object.keys(FT).filter(n => t >= FT[n].t0 - 0.01 && t < FT[n].t1 + 0.04).map(async n => { const no = ftNo(n, t); if (FR[n]?.no === no) return; const im = new Image(); im.src = `ft/${n}/${String(no).padStart(5, '0')}.jpg`; await im.decode(); im.no = no; FR[n] = im; }));
}
window.prep = prep;
function clip(n, x, y, w, h) { const im = FR[n]; ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, h); if (im) { ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, x, y, w, h); } }
function footWin(t, t0, n, r, label, credit) { const k = ap(t, t0, 0.25); if (k <= 0) return; A(k, () => { clip(n, ...r); frameWin(r, label, credit); }); }
// full-screen footage: opens bright, then dims to d so the graphics on top read; left = extra shade on the text side
function bgFoot(t, a, n, d, credit, left = 0) {
  clip(n, 0, 0, W, H); const k = lerp(Math.min(d, 0.3), d, eio(seg(t, a + 0.15, a + 0.75)));
  ctx.fillStyle = `rgba(14,14,12,${k})`; ctx.fillRect(0, 0, W, H);
  if (left) { const g = ctx.createLinearGradient(0, 0, 1250, 0); g.addColorStop(0, `rgba(14,14,12,${left})`); g.addColorStop(1, 'rgba(14,14,12,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1250, H); }
  const g = ctx.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, 'rgba(14,14,12,.6)'); g.addColorStop(1, 'rgba(14,14,12,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 200);
  text('자료 화면 · ' + credit, W - 40, 62, K5(22), 'rgba(247,245,239,.78)', 'right');
}
// photo with a slow push; f = focus point in the picture (0-1), z = zoom range
function photoWin(t, a, b, n, r, label, credit, f = [0.5, 0.5], z = [1.02, 1.12]) {
  const k = ap(t, a + 0.05, 0.25); if (k <= 0) return; const im = IMG[n], [x, y, w, h] = r;
  A(k, () => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const s = Math.max(w / im.naturalWidth, h / im.naturalHeight) * lerp(z[0], z[1], seg(t, a, b)), iw = im.naturalWidth * s, ih = im.naturalHeight * s;
    ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, clamp(x + w / 2 - f[0] * iw, x + w - iw, x), clamp(y + h / 2 - f[1] * ih, y + h - ih, y), iw, ih); ctx.restore(); frameWin(r, label, credit); });
}
