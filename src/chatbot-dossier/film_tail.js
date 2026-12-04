
// ============================================================
// render
// ============================================================
const boilT = document.getElementById('boilT');
function render(t) {
  const frame = Math.round(t * FPS);
  boilT.setAttribute('seed', 1 + (Math.floor(t * 10) % 40));
  for (const s of scenes) { const on = t >= s.t0 && t < s.t1; show(s.g, on); if (on) s.update(t); }
  let dx = 0, dy = 0;
  for (const [t0, a, d] of SHAKES) if (t >= t0 && t < t0 + d) { const k = 1 - (t - t0) / d; dx += a * k * k * Math.sin(t * 91 + t0); dy += a * k * k * Math.cos(t * 77 + t0 * 3); }
  const beat = TL.beat, quiet = (t >= Lt('cb10').t1 && t < Lt('cb11').t0) || t >= Lt('cb27').t1;
  const pulse = quiet ? 1 : 1 + 0.006 * Math.exp(-((t % beat) / 0.07));
  cam.setAttribute('transform', `translate(${(dx + 960 * (1 - pulse)).toFixed(2)} ${(dy + 540 * (1 - pulse)).toFixed(2)}) scale(${pulse.toFixed(4)})`);
  let fl = 0;
  for (const f of FLASHES) if (t >= f && t < f + 0.3) fl = Math.max(fl, 0.5 * Math.pow(1 - (t - f) / 0.3, 2));
  op(flash, fl);
  op(fade, seg(t, DUR - 0.8, DUR - 0.1));
  hudUpdate(t); capUpdate(t); wipeUpdate(t);
  drawFx(frame);
}
window.render = render;
async function init() {
  TL = await (await fetch('timeline.json')).json();
  CAPS = await (await fetch('caps.json')).json();
  DUR = TL.dur; window.DUR = DUR;
  const fams = ['900 50px KRSerif', '900 50px KRSans', '700 50px KRMono'];
  const sample = document.documentElement.innerHTML + CAPS.map(c => c.parts.map(p => p[0]).join('')).join('');
  await Promise.all(fams.map(f => document.fonts.load(f, sample)));
  await document.fonts.ready;
  buildPaper();
  buildAll();
  const all2 = document.getElementById('stage').textContent;
  await Promise.all(fams.map(f => document.fonts.load(f, all2)));
  await document.fonts.ready;
  const q = new URLSearchParams(location.search);
  render(parseFloat(q.get('t') || '0'));
  window.EV = [...STAMPS.map(t => ({ t, type: 'stamp' })), ...FLASHES.map(t => ({ t, type: 'shutter' })), ...WIPES.map(([t]) => ({ t, type: 'wipe' })), ...Object.entries(TL.lines).map(([id, l]) => ({ t: l.t0, type: 'voice', id }))].sort((a, b) => a.t - b.t);
  window.READY = true;
}
init();
</script>
</body>
</html>
