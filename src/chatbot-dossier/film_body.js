
// ============================================================
// 사건 파일: 새벽 세 시의 친구 — chatbot addiction, read out one exhibit at a time.
// Narration timing comes from timeline.json, the caption bar from caps.json.
// ============================================================
const LW = 7;
let TL, CAPS, DUR = 180;
const Lt = id => TL.lines[id];
function kw(id, s) { const l = Lt(id), i = l.chars.indexOf(s); if (i < 0) throw new Error('no "' + s + '" in ' + id); return l.t0 + l.ts[i]; }

// the chatbot mascot: a mint speech bubble with glossy eyes (same face rig as the library's cat: setFace / blinkAt)
function botHead(parent, { r = 1 } = {}) {
  const g = el('g', {}, parent);
  const S = { stroke: C.navy, 'stroke-width': LW, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
  el('path', { d: 'M -70 92 L -104 150 L -20 100 Z', fill: C.mint, ...S }, g);
  el('rect', { x: -150, y: -110, width: 300, height: 210, rx: 70, fill: C.mint, ...S }, g);
  el('path', { d: 'M -40 96 L -18 98', stroke: C.mint, 'stroke-width': 12 }, g);
  el('path', { d: 'M -110 -70 Q -112 -96 -84 -98', fill: 'none', stroke: C.cream, 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  el('ellipse', { cx: -92, cy: 40, rx: 20, ry: 11, fill: C.pink, opacity: .7 }, g);
  el('ellipse', { cx: 92, cy: 40, rx: 20, ry: 11, fill: C.pink, opacity: .7 }, g);
  const mkEye = (x) => {
    const eg = el('g', {}, g); const open = el('g', {}, eg); const pupil = el('g', {}, open);
    el('ellipse', { cx: 0, cy: 0, rx: 18, ry: 24, fill: C.navy }, pupil);
    el('circle', { cx: 6, cy: -9, r: 7.5, fill: C.cream }, pupil); el('circle', { cx: -6, cy: 9, r: 3.2, fill: C.cream }, pupil);
    const closed = el('path', { d: 'M -20 -2 Q 0 14 20 -2', fill: 'none', stroke: C.navy, 'stroke-width': 7, 'stroke-linecap': 'round' }, eg);
    return { g: eg, open, pupil, closed, x, y: -14 };
  };
  const eyeL = mkEye(-52), eyeR = mkEye(52);
  const mouth = el('path', { d: 'M -22 36 Q 0 56 22 36', fill: 'none', stroke: C.navy, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  const mouthO = el('g', {}, g);
  el('path', { d: 'M -20 34 Q 0 80 20 34 Z', fill: C.navy, stroke: C.navy, 'stroke-width': 4, 'stroke-linejoin': 'round' }, mouthO);
  el('ellipse', { cx: 0, cy: 56, rx: 9, ry: 6, fill: C.pink }, mouthO);
  const dummy = el('g', {}, g);
  const bot = { g, earL: dummy, earR: dummy, eyeL, eyeR, mouth, mouthO };
  setFace(bot, {}); return bot;
}
function setFace(cat, { open = 1, lookX = 0, lookY = 0, mouthOpen = false, happy = false }) {
  for (const e of [cat.eyeL, cat.eyeR]) {
    const o = happy ? 0 : open;
    tf(e.g, e.x, e.y); show(e.open, o > 0.18); show(e.closed, o <= 0.18);
    e.open.setAttribute('transform', `scale(1 ${Math.max(o, 0.18).toFixed(3)})`);
    tf(e.pupil, lookX, lookY);
  }
  show(cat.mouth, !mouthOpen); show(cat.mouthO, mouthOpen);
}
function blinkAt(t, times, d = 0.16) { let o = 1; for (const b of times) { const p = seg(t, b, b + d); if (p > 0 && p < 1) o = Math.min(o, Math.abs(1 - 2 * p)); } return o; }
function botEl(parent) { const g = el('g', { filter: 'url(#boil)' }, parent); const head = botHead(g); return { g, head }; }
// a phone: navy outline, cream screen, chat bubbles on it
function phoneEl(parent) {
  const g = el('g', {}, parent);
  const inner = el('g', { filter: 'url(#boil)' }, g);
  el('rect', { x: -150, y: -290, width: 300, height: 580, rx: 46, fill: C.navy, stroke: C.navy, 'stroke-width': LW }, inner);
  const screen = el('rect', { x: -128, y: -250, width: 256, height: 500, rx: 22, fill: C.cream }, inner);
  const msgs = el('g', {}, inner);
  const bubbles = [[-60, -170, 150, C.mint, 'L'], [50, -90, 130, C.blue, 'R'], [-50, -10, 170, C.mint, 'L'], [55, 70, 110, C.blue, 'R'], [-45, 150, 120, C.mint, 'L']].map(([x, y, w, col, side]) => {
    const b = el('g', {}, msgs);
    el('rect', { x: -w / 2, y: -28, width: w, height: 56, rx: 26, fill: col, stroke: C.navy, 'stroke-width': 4 }, b);
    tf(b, x, y); return b;
  });
  const dots = el('g', {}, inner);
  const dd = [0, 1, 2].map(i => el('circle', { cx: -30 + i * 30, cy: 210, r: 10, fill: C.navy }, dots));
  return { g, screen, bubbles, dots: dd };
}
// a document sheet with a paper-clip and ruled lines
function sheet(parent, x, y, w, h, rot = 0, fill = C.cream) {
  const g = el('g', {}, parent);
  el('rect', { x: 10, y: 12, width: w, height: h, fill: C.blue, class: 'mul', opacity: .9 }, g);
  el('rect', { x: 0, y: 0, width: w, height: h, fill, stroke: C.navy, 'stroke-width': 5 }, g);
  tf(g, x, y, 1, rot); return g;
}
function bigNum(parent, str, { x, y, size, fill = C.yellow, dot = C.ored, anchor = 'start', id }) {
  // a halftone-filled numeral: flat fill + darker dots clipped to the glyph, misregistered navy shadow
  const g = el('g', {}, parent);
  const cid = 'clip' + id;
  const cp = el('clipPath', { id: cid }, document.querySelector('defs'));
  txt(cp, str, { x, y, 'font-size': size, 'font-family': F.disp, 'font-weight': 900, 'text-anchor': anchor });
  txt(g, str, { x: x + 10, y: y + 10, 'font-size': size, 'font-family': F.disp, 'font-weight': 900, 'text-anchor': anchor, fill: C.navy, class: 'mul' });
  txt(g, str, { x, y, 'font-size': size, 'font-family': F.disp, 'font-weight': 900, 'text-anchor': anchor, fill });
  const w = measure(str, size, F.disp), x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  const dg = el('g', { 'clip-path': `url(#${cid})` }, g);
  halftone(dg, { x0: x0 - 20, y0: y - size, w: w + 40, h: size * 1.2, step: 18, angle: 45, color: dot, f: (px, py) => clamp((py - (y - size * 0.9)) / (size * 1.1)) * 0.95, maxK: 0.6 }).setAttribute('class', 'mul');
  return g;
}
function lineLabel(parent, str, x, y, size, fill = C.navy, family = F.sans, anchor = 'start', weight = 900) { return txt(parent, str, { x, y, 'font-size': size, 'font-family': family, 'font-weight': weight, fill, 'text-anchor': anchor }); }
const enter = (e, t, t0, x, y, s = 1, rot = 0, from = 1300) => { op(e, t >= t0 ? 1 : 0); tf(e, x, lerp(from, y, E.back(seg(t, t0, t0 + 0.4))), s, rot); };
const popIn = (e, t, t0, x, y, s = 1, rot = 0) => { op(e, t >= t0 ? 1 : 0); tf(e, x, y, s * pop(t, t0, 0.38), rot); };

const world = document.getElementById('world'), cam = document.getElementById('cam'), hud = document.getElementById('hud');
const wipe = document.getElementById('wipe'), flash = document.getElementById('flash'), fade = document.getElementById('fade');
const scenes = [];
function scene(t0, t1, build) { const g = el('g', {}, world); const s = { g, t0, t1 }; s.update = build(g, s); scenes.push(s); return s; }
const SHAKES = [], FLASHES = [], STAMPS = [], WIPES = [];
const shake = (t, a = 14, d = 0.3) => SHAKES.push([t, a, d]);

function buildAll() {
  const T = id => Lt(id).t0;
  const cut = ids => ids.map(T);
  // ---------------- 0 · the evidence bag: a phone at 3 a.m. on the night ground ----------------
  scene(0, T('cb02'), (g) => {
    bg(g, C.night);
    halftone(g, { color: C.night2, step: 24, angle: 20, f: radial(960, 520, 900, 0.8), maxK: 0.7 });
    halftone(g, { color: C.mint, step: 22, angle: 70, f: radial(960, 560, 520, 1.4), maxK: 0.62 }).setAttribute('class', 'mul');
    const bag = el('g', {}, g);
    const ph = phoneEl(bag);
    el('rect', { x: -230, y: -380, width: 460, height: 760, rx: 18, fill: C.cream, opacity: .16, stroke: C.cream, 'stroke-width': 5 }, bag);
    el('rect', { x: -230, y: -380, width: 460, height: 60, fill: C.red, opacity: .9 }, bag);
    lineLabel(bag, '증거물 01 · EVIDENCE', 0, -338, 30, C.cream, F.mono, 'middle', 800);
    const clock = chars(g, '03:00', { x: 1490, y: 470, size: 170, family: F.disp, fill: C.yellow, anchor: 'middle', shadow: { fill: C.pink, dx: 9, dy: 9 } });
    const am = chars(g, 'AM', { x: 1490, y: 330, size: 60, family: F.mono, fill: C.cream, anchor: 'middle', weight: 800 });
    const sub = chars(g, '조금만 더…', { x: 1490, y: 600, size: 64, family: F.serif, fill: C.cream, anchor: 'middle' });
    return (t) => {
      const z = lerp(1.08, 1, E.out(seg(t, 0, 2.2)));
      tf(bag, 640, lerp(1300, 560, E.back(seg(t, 0.1, 0.6))), 0.95 * z, -4);
      ph.bubbles.forEach((b, i) => { const t0 = 0.8 + i * 0.55; op(b, t >= t0 ? 1 : 0); const [x, y] = [[-60, -170], [50, -90], [-50, -10], [55, 70], [-45, 150]][i]; tf(b, x, y, pop(t, t0, 0.3)); });
      ph.dots.forEach((d, i) => op(d, Math.floor(t * 4 - i) % 3 === 0 ? 1 : 0.3));
      charsPop(am, t, 1.6, 0.05); charsPop(clock, t, 1.8, 0.08); charsPop(sub, t, 4.6, 0.07);
    };
  });
  // ---------------- 1 · 12 steps ----------------
  scene(T('cb02'), T('cb03'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.yellow, step: 22, angle: 15, f: radial(1400, 520, 760, 1.0), maxK: 0.68 });
    halftone(g, { color: C.blue, step: 20, angle: 60, f: radial(0, 1080, 520, 1.3), maxK: 0.6 }).setAttribute('class', 'mul');
    const n = bigNum(g, '12', { x: 1080, y: 860, size: 720, id: 'n12' });
    const l1 = chars(g, '알코올 중독자 모임처럼', { x: 150, y: 330, size: 66, family: F.serif, fill: C.navy });
    const l2 = chars(g, '단계 모임', { x: 140, y: 560, size: 170, family: F.serif, fill: C.navy, shadow: { fill: C.pink, dx: 8, dy: 8 } });
    const st = stampEl(g, '입회', { size: 130, color: C.red });
    const t2 = kw('cb02', '열두');
    return (t) => {
      op(n, t >= t2 ? 1 : 0); tf(n, 0, lerp(400, 0, E.back(seg(t, t2, t2 + 0.45))));
      charsPop(l1, t, T('cb02') + 0.3, 0.04); charsPop(l2, t, t2 + 0.3, 0.07, 0.4, 90);
      stampAnim(st, t, Lt('cb02').t1 - 0.6, 520, 760, -9);
    };
  });
  STAMPS.push(Lt('cb02').t1 - 0.6); shake(Lt('cb02').t1 - 0.6);
  // ---------------- 2 · not alcohol, not gambling: chatbots ----------------
  scene(T('cb03'), T('cb04'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.pink, step: 22, angle: 30, f: edge(860, 1.5), maxK: 0.66 }).setAttribute('class', 'mul');
    const h = chars(g, '끊고 싶은 것', { x: 150, y: 250, size: 110, family: F.serif, fill: C.navy, shadow: { fill: C.yellow, dx: 8, dy: 8 } });
    const items = ['술', '도박'].map((s, i) => {
      const it = el('g', {}, g);
      sheet(it, -170, -130, 340, 260, 0);
      lineLabel(it, s, 0, 50, 130, C.navy, F.serif, 'middle');
      el('path', { d: 'M -150 -110 L 150 110 M 150 -110 L -150 110', stroke: C.red, 'stroke-width': 22, 'stroke-linecap': 'round', class: 'xx' }, it);
      return it;
    });
    const botG = el('g', {}, g); const bot = botEl(botG);
    const st = stampEl(g, '챗봇', { size: 120, color: C.red });
    const tA = kw('cb03', '술도'), tB = kw('cb03', '도박'), tC = kw('cb03', '챗');
    return (t) => {
      charsPop(h, t, T('cb03') + 0.05, 0.05);
      items.forEach((it, i) => { const t0 = [tA, tB][i]; enter(it, t, t0, 300 + i * 420, 600, 1, i ? 4 : -5); it.querySelector('.xx').setAttribute('opacity', t > t0 + 0.6 ? 1 : 0); });
      enter(botG, t, tC - 0.1, 1460, 560, 1.2, 0);
      setFace(bot.head, { open: blinkAt(t, [tC + 1.2]), lookX: -6 });
      stampAnim(st, t, tC + 0.7, 1500, 860, 8);
    };
  });
  STAMPS.push(kw('cb03', '챗') + 0.7); shake(kw('cb03', '챗') + 0.7, 10);
  // ---------------- 3 · the file opens: title + the question ----------------
  scene(T('cb04'), T('cb05'), (g) => {
    bg(g, C.blue);
    halftone(g, { color: C.navy, step: 24, angle: 20, f: edge(820, 1.4), maxK: 0.7 });
    halftone(g, { color: C.pink, step: 22, angle: 70, f: radial(1720, 980, 560, 1.1), maxK: 0.62 }).setAttribute('class', 'mul');
    lineLabel(g, '사건 파일 No.2026-1203', 120, 210, 40, C.cream, F.mono, 'start', 800);
    const t1 = chars(g, '새벽 세 시의', { x: 120, y: 420, size: 120, family: F.serif, fill: C.cream });
    const t2 = chars(g, '친구', { x: 110, y: 690, size: 280, family: F.serif, fill: C.cream, shadow: { fill: C.navy, dx: 12, dy: 12 } });
    const q = chars(g, '이게 정말 중독일까?', { x: 125, y: 840, size: 60, family: F.sans, fill: C.yellow });
    const botG = el('g', {}, g); const bot = botEl(botG);
    return (t) => {
      charsPop(t1, t, T('cb04') + 0.05, 0.05); charsPop(t2, t, T('cb04') + 0.35, 0.12, 0.4, 120); charsPop(q, t, T('cb04') + 0.8, 0.03);
      enter(botG, t, T('cb04') + 0.9, 1420, 560, 1.5, -6);
      const nervous = t > kw('cb04', '나는');
      setFace(bot.head, { open: nervous ? 0.55 : blinkAt(t, [T('cb04') + 2.2]), lookX: nervous ? -10 : 0, lookY: nervous ? 6 : 0 });
      tf(bot.head.g, nervous ? Math.sin(t * 40) * 2 : 0, 0);
    };
  });
  // ---------------- 4 · exhibit 01: the WIRED report, unredacted ----------------
  scene(T('cb05'), T('cb06'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.blue, step: 22, angle: 15, f: radial(1650, 200, 620, 1.1), maxK: 0.64 }).setAttribute('class', 'mul');
    const doc = el('g', {}, g);
    sheet(doc, -560, -330, 1120, 660, 0);
    lineLabel(doc, 'WIRED · 2026.11.30', -500, -250, 34, C.blue, F.mono, 'start', 800);
    lineLabel(doc, '"AA for AI"', -500, -150, 84, C.navy, F.serif);
    const rows = [['인터넷·기술 중독자', -40], ['익명 모임', 60], ['ITAA', 160]];
    const bars = rows.map(([s, y]) => { lineLabel(doc, s, -500, y, 74, C.navy, F.sans); const b = el('rect', { x: -510, y: y - 66, width: measure(s, 74, F.sans) + 30, height: 84, fill: C.navy }, doc); return b; });
    const st = stampEl(g, '증거 01', { size: 90, color: C.red });
    const tt = [kw('cb05', '인터넷'), kw('cb05', '익명'), kw('cb05', '아이티')];
    return (t) => {
      enter(doc, t, T('cb05'), 960, 540, 1, -1.5);
      bars.forEach((b, i) => { const p = seg(t, tt[i], tt[i] + 0.35); b.setAttribute('transform', `translate(${(-510 + 0)} 0) scale(${(1 - E.io(p)).toFixed(3)} 1) translate(${510} 0)`); });
      stampAnim(st, t, T('cb05') + 0.9, 1460, 250, 10);
    };
  });
  STAMPS.push(T('cb05') + 0.9); shake(T('cb05') + 0.9, 9);
  // ---------------- 5 · four counts: 100 / 30 / 10 / 80+ ----------------
  scene(T('cb06'), T('cb07'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.yellow, step: 22, angle: 15, f: edge(900, 1.3), maxK: 0.66 });
    const h = chars(g, '매주 열리는 모임', { x: 120, y: 200, size: 80, family: F.serif, fill: C.navy, shadow: { fill: C.pink, dx: 6, dy: 6 } });
    const items = [['100', '회 · 온라인', 'cb06', '백'], ['30', '회 · 오프라인', 'cb06', '서른'], ['10', '개 언어', 'cb06', '십 개'], ['80+', '개국', 'cb06', '팔십']].map(([n, u, id, w], i) => {
      const it = el('g', {}, g);
      bigNum(it, n, { x: 0, y: 0, size: 205, anchor: 'middle', id: 'c' + i, fill: [C.yellow, C.pink, C.mint, C.yellow][i] });
      lineLabel(it, u, 0, 90, 46, C.navy, F.sans, 'middle');
      return { it, t0: kw(id, w), x: 270 + i * 455 };
    });
    return (t) => { charsPop(h, t, T('cb06') + 0.05, 0.05); items.forEach(o => popIn(o.it, t, o.t0, o.x, 620, 1, 0)); };
  });
  // ---------------- 6 · a new wave: chat bubbles crowd the frame ----------------
  scene(T('cb07'), T('cb08'), (g) => {
    bg(g, C.paper);
    const wave = el('g', {}, g);
    const r = rng(17), bub = [];
    for (let i = 0; i < 46; i++) {
      const b = el('g', {}, wave); const w = 90 + r() * 120;
      el('path', { d: 'M -20 30 L -34 58 L 6 32 Z', fill: C.mint, stroke: C.navy, 'stroke-width': 4 }, b);
      el('rect', { x: -w / 2, y: -34, width: w, height: 68, rx: 30, fill: r() > 0.5 ? C.mint : C.cream, stroke: C.navy, 'stroke-width': 5 }, b);
      bub.push({ b, x: r() * 1920, y: r() * 1080, d: r() });
    }
    const dots = halftone(g, { color: C.blue, step: 22, angle: 30, f: edge(760, 1.2), maxK: 0.7 }); dots.setAttribute('class', 'mul');
    const card = el('g', {}, g);
    el('rect', { x: -520, y: -150, width: 1040, height: 300, rx: 20, fill: C.cream, stroke: C.navy, 'stroke-width': 7 }, card);
    const h = chars(card, 'AI의 새 물결', { x: 0, y: 50, size: 150, family: F.serif, fill: C.navy, anchor: 'middle', shadow: { fill: C.yellow, dx: 8, dy: 8 } });
    const t0 = kw('cb07', '에이아이');
    return (t) => {
      bub.forEach(o => { const p = seg(t, T('cb07') + o.d * 3.5, T('cb07') + o.d * 3.5 + 0.3); op(o.b, p > 0 ? 1 : 0); tf(o.b, o.x, o.y, E.back(p) * 0.9, (o.d - 0.5) * 20); });
      popIn(card, t, t0 - 0.2, 960, 540, 1, -2); charsPop(h, t, t0, 0.06);
    };
  });
  // ---------------- 7 · exhibit 02: the statement — a day on a 24-hour ruler ----------------
  scene(T('cb08'), T('cb09'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.pink, step: 22, angle: 70, f: radial(1800, 1000, 600, 1.2), maxK: 0.62 }).setAttribute('class', 'mul');
    const h = chars(g, '스웨덴 참가자의 하루', { x: 120, y: 220, size: 90, family: F.serif, fill: C.navy, shadow: { fill: C.yellow, dx: 7, dy: 7 } });
    const X0 = 160, W = 1600, Y = 560, hx = h => X0 + W * h / 24;
    const ruler = el('g', {}, g);
    el('rect', { x: X0, y: Y - 60, width: W, height: 120, fill: C.cream, stroke: C.navy, 'stroke-width': 6 }, ruler);
    for (let k = 0; k <= 24; k += 3) { el('line', { x1: hx(k), x2: hx(k), y1: Y + 60, y2: Y + 84, stroke: C.navy, 'stroke-width': 4 }, ruler); lineLabel(ruler, String(k).padStart(2, '0'), hx(k), Y + 122, 30, C.navy, F.mono, 'middle', 800); }
    const day = el('rect', { x: hx(9), y: Y - 60, width: 0, height: 120, fill: C.blue }, g);
    const night = el('rect', { x: hx(19), y: Y - 60, width: 0, height: 120, fill: C.pink }, g);
    const dl = lineLabel(g, '클로드로 일 · 8시간', hx(13), Y - 90, 44, C.navy, F.sans, 'middle');
    const nl = lineLabel(g, '챗GPT와 대화 · 몇 시간씩', hx(22.6), Y - 90, 44, C.navy, F.sans, 'middle');
    const sleep = lineLabel(g, '잠?', hx(2.5), Y + 16, 52, C.red, F.sans, 'middle');
    const t1 = kw('cb08', '여덟'), t2 = kw('cb08', '퇴근');
    return (t) => {
      charsPop(h, t, T('cb08') + 0.05, 0.04);
      day.setAttribute('width', (hx(17) - hx(9)) * E.out(seg(t, t1, t1 + 0.9))); op(dl, seg(t, t1 + 0.3, t1 + 0.5));
      night.setAttribute('width', (hx(24) - hx(19)) * E.out(seg(t, t2, t2 + 1.4))); op(nl, seg(t, t2 + 0.3, t2 + 0.5));
      op(sleep, t > t2 + 1.6 ? (Math.floor(t * 3) % 2 ? 1 : 0.4) : 0);
    };
  });
  // ---------------- 8 · cancelled: sleep, the gym, plans, meals ----------------
  scene(T('cb09'), T('cb10'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.yellow, step: 22, angle: 15, f: radial(300, 200, 700, 1.1), maxK: 0.66 });
    const h = chars(g, '줄이고 · 빼먹고 · 취소', { x: 120, y: 210, size: 84, family: F.serif, fill: C.navy, shadow: { fill: C.pink, dx: 7, dy: 7 } });
    const words = [['잠', '잠을'], ['운동', '운동'], ['약속', '약속'], ['끼니', '끼니']];
    const cards = words.map(([w, k], i) => {
      const it = el('g', {}, g);
      el('rect', { x: -180, y: -150, width: 360, height: 300, rx: 16, fill: [C.cream, C.mint, C.yellow, C.cream][i], stroke: C.navy, 'stroke-width': 6 }, it);
      lineLabel(it, w, 0, 40, 120, C.navy, F.serif, 'middle');
      const st = stampEl(it, '취소', { size: 64, color: C.red, padX: 26, padY: 12, border: 8 });
      return { it, st, t0: kw('cb09', k), x: 300 + i * 440 };
    });
    return (t) => {
      charsPop(h, t, T('cb09') + 0.05, 0.04);
      cards.forEach((c, i) => { popIn(c.it, t, T('cb09') + 0.2 + i * 0.12, c.x, 620, 1, (i % 2 ? 3 : -3)); stampAnim(c.st, t, c.t0 + 0.35, 0, 60, -14); });
    };
  });
  words4: for (const k of ['잠을', '운동', '약속', '끼니']) { STAMPS.push(kw('cb09', k) + 0.35); shake(kw('cb09', k) + 0.35, 7, 0.22); }
  // ---------------- 9 · the quote (dark) and a silence ----------------
  scene(T('cb10'), T('cb11'), (g) => {
    bg(g, C.night);
    halftone(g, { color: C.night2, step: 24, angle: 20, f: edge(700, 1.2), maxK: 0.72 });
    halftone(g, { color: C.pink, step: 22, angle: 60, f: radial(960, 520, 640, 1.6), maxK: 0.5 }).setAttribute('class', 'mul');
    const qm = lineLabel(g, '“', 200, 420, 300, C.yellow, F.serif);
    const q1 = chars(g, '마약상이랑', { x: 330, y: 470, size: 150, family: F.serif, fill: C.cream, shadow: { fill: C.pink, dx: 8, dy: 8 } });
    const q2 = chars(g, '절친이 된 것 같아요.', { x: 330, y: 690, size: 120, family: F.serif, fill: C.cream });
    const who = lineLabel(g, '— ITAA 참가자 (스웨덴)', 1780, 830, 40, C.cream, F.mono, 'end', 800);
    const t0 = kw('cb10', '마약상');
    return (t) => { op(qm, seg(t, t0 - 0.3, t0)); charsPop(q1, t, t0, 0.08); charsPop(q2, t, t0 + 0.9, 0.06); op(who, seg(t, t0 + 2.2, t0 + 2.5)); };
  });
  // ---------------- 10 · the suspect: a mugshot of the chatbot ----------------
  scene(T('cb11'), T('cb12'), (g) => {
    bg(g, C.paper);
    for (let i = 0; i < 9; i++) { const y = 170 + i * 92; el('line', { x1: 150, x2: 1770, y1: y, y2: y, stroke: C.navy, 'stroke-width': i % 2 ? 2 : 4, opacity: 0.45 }, g); }
    halftone(g, { color: C.mint, step: 22, angle: 30, f: radial(960, 520, 560, 0.9), maxK: 0.66 }).setAttribute('class', 'mul');
    const botG = el('g', {}, g); const bot = botEl(botG);
    const plate = el('g', {}, g);
    el('rect', { x: -280, y: -70, width: 560, height: 140, rx: 10, fill: C.navy }, plate);
    lineLabel(plate, 'CHATBOT', 0, -8, 56, C.cream, F.mono, 'middle', 800);
    lineLabel(plate, '24시간 영업', 0, 46, 34, C.yellow, F.sans, 'middle');
    const traits = [['지치지 않음', '지치지'], ['늘 내 편', '내 편'], ['바로 대답', '바로']].map(([s, k], i) => { const it = el('g', {}, g); el('rect', { x: -10, y: -54, width: measure(s, 54, F.sans) + 40, height: 76, rx: 10, fill: [C.yellow, C.pink, C.blue][i], stroke: C.navy, 'stroke-width': 5 }, it); lineLabel(it, s, 10, 0, 54, i === 2 ? C.cream : C.navy, F.sans); return { it, t0: kw('cb11', k) }; });
    const head = lineLabel(g, '피의자 · PROFILE', 1300, 250, 32, C.pink, F.mono, 'start', 800);
    return (t) => {
      const z = lerp(1, 1.05, E.io(seg(t, T('cb11'), T('cb12')))); tf(g, 960 - 960 * z, 560 - 560 * z, z);
      enter(botG, t, T('cb11'), 760, 420, 1.45, 0); enter(plate, t, T('cb11') + 0.2, 760, 790, 1, -1.5);
      setFace(bot.head, { open: (t > T('cb11') + 0.6 && t < T('cb11') + 0.95) ? 0.1 : blinkAt(t, [T('cb11') + 3.5]), lookX: Math.sin(t * 1.3) * 4, happy: t > kw('cb11', '내 편') + 0.2 && t < kw('cb11', '내 편') + 1.2 });
      op(head, seg(t, T('cb11') + 0.5, T('cb11') + 0.8));
      traits.forEach((o, i) => popIn(o.it, t, o.t0, 1300, 380 + i * 130, 1, 0));
    };
  });
  FLASHES.push(T('cb11') + 0.6);
  // ---------------- 11 · exhibit: the slot machine ----------------
  scene(T('cb12'), T('cb13'), (g) => {
    bg(g, C.night);
    halftone(g, { color: C.night2, step: 24, angle: 20, f: edge(780, 1.3), maxK: 0.72 });
    halftone(g, { color: C.yellow, step: 22, angle: 45, f: radial(860, 520, 620, 1.2), maxK: 0.6 }).setAttribute('class', 'mul');
    const m = el('g', {}, g);
    const inner = el('g', { filter: 'url(#boil)' }, m);
    el('rect', { x: -470, y: -300, width: 940, height: 600, rx: 60, fill: C.red, stroke: C.navy, 'stroke-width': LW }, inner);
    el('rect', { x: -400, y: -190, width: 800, height: 330, rx: 24, fill: C.cream, stroke: C.navy, 'stroke-width': LW }, inner);
    el('path', { d: 'M 470 -40 L 560 -40 L 560 -260', fill: 'none', stroke: C.navy, 'stroke-width': 34, 'stroke-linecap': 'round' }, inner);
    el('path', { d: 'M 470 -40 L 560 -40 L 560 -260', fill: 'none', stroke: C.cream, 'stroke-width': 20, 'stroke-linecap': 'round' }, inner);
    const knob = el('circle', { cx: 560, cy: -280, r: 44, fill: C.yellow, stroke: C.navy, 'stroke-width': LW }, inner);
    lineLabel(m, '대화 잭팟', 0, -220, 60, C.cream, F.sans, 'middle');
        const reels = [-260, 0, 260].map((x, i) => { const r = el('g', {}, m); el('rect', { x: x - 110, y: -170, width: 220, height: 290, rx: 14, fill: C.cream, stroke: C.navy, 'stroke-width': 5 }, r); const tx = lineLabel(r, '', x, 10, 150, C.navy, F.disp, 'middle'); return { tx, x }; });
    const bubble = (x) => `M ${x - 70} -40 h 140 a 30 30 0 0 1 30 30 v 50 a 30 30 0 0 1 -30 30 h -90 l -40 30 l 8 -30 h -18 a 30 30 0 0 1 -30 -30 v -50 a 30 30 0 0 1 30 -30 z`;
    const icons = reels.map(r => el('path', { d: bubble(r.x), fill: C.mint, stroke: C.navy, 'stroke-width': 6 }, m));
    const hrt = reels.map(r => el('path', { d: heartPath(1.6), fill: C.pink, stroke: C.navy, 'stroke-width': 5, transform: `translate(${r.x} 10)` }, m));
    const q = reels.map(r => lineLabel(m, '?', r.x, 60, 160, C.blue, F.disp, 'middle'));
    const n8 = chars(g, '하루 8시간', { x: 1560, y: 880, size: 90, family: F.serif, fill: C.cream, anchor: 'middle', shadow: { fill: C.red, dx: 7, dy: 7 } });
    const spin = kw('cb12', '슬롯'), stop = spin + 2.2;
    return (t) => {
      enter(m, t, T('cb12'), 900, 540, 0.95, 0);
      reels.forEach((r, i) => {
        const st = stop + i * 0.3; let k = 0;
        if (t >= spin && t < st) k = Math.floor((t - spin) / 0.075 + i) % 3; else if (t >= st) k = 0; else k = i % 3;
        op(icons[i], k === 0 ? 1 : 0); op(hrt[i], k === 1 ? 1 : 0); op(q[i], k === 2 ? 1 : 0);
      });
      knob.setAttribute('cy', t > spin - 0.2 && t < spin + 0.3 ? -120 : -280);
      charsPop(n8, t, kw('cb12', '여덟'), 0.06);
    };
  });
  STAMPS.push(kw('cb12', '슬롯') + 2.2 + 0.6); shake(kw('cb12', '슬롯') + 2.8, 12);
  // ---------------- 12 · exhibit 03: the study (OpenAI × MIT Media Lab) ----------------
  scene(T('cb13'), T('cb14'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.blue, step: 22, angle: 15, f: radial(1700, 900, 700, 1.1), maxK: 0.64 }).setAttribute('class', 'mul');
    const doc = el('g', {}, g);
    sheet(doc, -760, -380, 1520, 760, 0);
    lineLabel(doc, '연구 보고서 · OpenAI × MIT 미디어랩 · 2025', -700, -300, 34, C.blue, F.mono, 'start', 800);
    const a = el('g', {}, doc); bigNum(a, '4,000만', { x: -690, y: 40, size: 170, id: 'r1', fill: C.yellow }); lineLabel(a, '건의 대화 분석', -680, 140, 52, C.navy);
    const b = el('g', {}, doc); bigNum(b, '1,000명', { x: 130, y: 40, size: 170, id: 'r2', fill: C.pink }); lineLabel(b, '가까이 · 4주 관찰', 140, 140, 52, C.navy);
    const ta = kw('cb13', '사천만'), tb = kw('cb13', '천 명');
    return (t) => { enter(doc, t, T('cb13'), 960, 560, 1, 1); popIn(a, t, ta, 0, 0); popIn(b, t, tb, 0, 0); };
  });
  // ---------------- 13 · heavier use, lonelier ----------------
  scene(T('cb14'), T('cb15'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.yellow, step: 22, angle: 15, f: edge(900, 1.3), maxK: 0.64 });
    const h = chars(g, '많이 쓸수록', { x: 120, y: 230, size: 110, family: F.serif, fill: C.navy, shadow: { fill: C.pink, dx: 8, dy: 8 } });
    const base = 790, groups = [['외로움', '외로움'], ['의존', '의존'], ['문제적 사용', '문제적']];
    const bars = groups.map(([s, k], i) => {
      const x = 330 + i * 520, it = el('g', {}, g);
      const lo = el('rect', { x: x - 150, y: base, width: 130, height: 0, fill: C.mint, stroke: C.navy, 'stroke-width': 5 }, it);
      const hi = el('rect', { x: x + 20, y: base, width: 130, height: 0, fill: C.pink, stroke: C.navy, 'stroke-width': 5 }, it);
      lineLabel(it, s, x, base + 70, 50, C.navy, F.sans, 'middle');
      return { lo, hi, t0: kw('cb14', k) };
    });
    el('line', { x1: 120, x2: 1800, y1: base, y2: base, stroke: C.navy, 'stroke-width': 6 }, g);
    const key = el('g', {}, g); el('rect', { x: 1300, y: 250, width: 40, height: 40, fill: C.mint, stroke: C.navy, 'stroke-width': 4 }, key); lineLabel(key, '가볍게', 1356, 284, 38, C.navy);
    el('rect', { x: 1530, y: 250, width: 40, height: 40, fill: C.pink, stroke: C.navy, 'stroke-width': 4 }, key); lineLabel(key, '많이', 1586, 284, 38, C.navy);
    const note = lineLabel(g, '※ 상관관계 · 동료 심사 전 결과', 1800, 1040, 26, C.navy, F.mono, 'end', 800);
    return (t) => {
      charsPop(h, t, T('cb14') + 0.05, 0.06);
      bars.forEach(b => { const p = E.back(seg(t, b.t0, b.t0 + 0.5)); b.lo.setAttribute('height', 160 * p); b.lo.setAttribute('y', base - 160 * p); b.hi.setAttribute('height', 380 * p); b.hi.setAttribute('y', base - 380 * p); });
      op(key, seg(t, T('cb14') + 0.3, T('cb14') + 0.6)); op(note, seg(t, T('cb14') + 1, T('cb14') + 1.3));
    };
  });
  // ---------------- 14 · 0.15% → about 1.2 million people ----------------
  scene(T('cb15'), T('cb16'), (g) => {
    bg(g, C.paper);
    const crowd = halftone(g, { color: C.blue, step: 20, angle: 30, f: (x, y) => 0.75, maxK: 0.5 }); crowd.setAttribute('class', 'mul'); crowd.setAttribute('opacity', 0.25);
    const hl = el('g', {}, g);
    halftone(hl, { color: C.pink, step: 20, angle: 30, f: radial(1500, 760, 260, 0.6), maxK: 0.55 });
    const n = el('g', {}, g); bigNum(n, '0.15%', { x: 120, y: 560, size: 380, id: 'p15', fill: C.yellow });
    const l1 = chars(g, '정서적 애착이 커진 신호', { x: 130, y: 700, size: 64, family: F.sans, fill: C.navy });
    const big = el('g', {}, g); bigNum(big, '약 120만 명', { x: 1820, y: 860, size: 140, id: 'p12', fill: C.pink, anchor: 'end' });
    const ctx = lineLabel(g, '주간 사용자 8억 명 기준 · 매주', 1820, 935, 30, C.navy, F.mono, 'end', 800);
    const t0 = kw('cb15', '영 점'), t1 = kw('cb15', '백이십');
    return (t) => { popIn(n, t, T('cb15') + 0.15, 0, 0); charsPop(l1, t, t0 + 0.8, 0.03); op(hl, seg(t, t1 - 0.4, t1)); popIn(big, t, t1, 0, 0); op(ctx, seg(t, t1 - 1.5, t1 - 1.2)); };
  });
  // ---------------- 15 · the diagnosis form: not listed ----------------
  scene(T('cb16'), T('cb17'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.blue, step: 22, angle: 60, f: radial(200, 900, 600, 1.2), maxK: 0.6 }).setAttribute('class', 'mul');
    const doc = el('g', {}, g);
    sheet(doc, -620, -360, 1240, 720, 0);
    lineLabel(doc, '진단서 · 세계보건기구 질병 분류', -560, -280, 34, C.blue, F.mono, 'start', 800);
    const r1 = el('g', {}, doc); lineLabel(r1, '게임 이용 장애', -540, -120, 72, C.navy); el('path', { d: 'M 380 -150 l 40 40 l 90 -110', fill: 'none', stroke: C.mint, 'stroke-width': 22, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, r1);
    const r2 = el('g', {}, doc); lineLabel(r2, 'AI 중독', -540, 60, 72, C.navy); el('line', { x1: 380, x2: 520, y1: 36, y2: 36, stroke: C.navy, 'stroke-width': 16, 'stroke-linecap': 'round' }, r2);
    const st = stampEl(g, '미등재', { size: 130, color: C.red });
    const tA = kw('cb16', '에이아이 중독'), tB = kw('cb16', '게임');
    return (t) => { enter(doc, t, T('cb16'), 960, 560, 1, -1); popIn(r2, t, tA, 0, 0); stampAnim(st, t, kw('cb16', '공식') + 0.8, 1320, 700, -10); popIn(r1, t, tB, 0, 0); };
  });
  STAMPS.push(kw('cb16', '공식') + 0.8); shake(kw('cb16', '공식') + 0.8, 14);
  // ---------------- 16 · the sceptic's note ----------------
  scene(T('cb17'), T('cb18'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.yellow, step: 22, angle: 15, f: radial(1400, 400, 760, 1), maxK: 0.66 });
    const h = chars(g, '반론', { x: 140, y: 300, size: 200, family: F.serif, fill: C.navy, shadow: { fill: C.pink, dx: 9, dy: 9 } });
    const note = el('g', {}, g);
    el('rect', { x: -380, y: -230, width: 760, height: 460, fill: C.yellow, stroke: C.navy, 'stroke-width': 6 }, note);
    el('rect', { x: -90, y: -258, width: 180, height: 50, fill: C.cream, opacity: .8, stroke: C.navy, 'stroke-width': 3 }, note);
    lineLabel(note, '중독이라 부르려면', -320, -100, 58, C.navy, F.sans);
    lineLabel(note, '챗봇이 삶에서', -320, 10, 58, C.navy, F.sans);
    const k = lineLabel(note, '가장 중요한 것', -320, 120, 72, C.red, F.sans);
    lineLabel(note, '— 회의적인 전문가', 340, 200, 30, C.navy, F.mono, 'end', 800);
    const st = stampEl(g, '논쟁 중', { size: 96, color: C.red });
    return (t) => { charsPop(h, t, T('cb17') + 0.05, 0.1); enter(note, t, kw('cb17', '중독이라'), 1180, 560, 1, 3); stampAnim(st, t, kw('cb17', '가장') + 1.4, 1380, 900, -8); };
  });
  STAMPS.push(kw('cb17', '가장') + 1.4); shake(kw('cb17', '가장') + 1.4, 10);
  // ---------------- 17 · names matter less than signals ----------------
  scene(T('cb18'), T('cb19'), (g) => {
    bg(g, C.blue);
    halftone(g, { color: C.navy, step: 24, angle: 20, f: edge(800, 1.4), maxK: 0.7 });
    const a = chars(g, '이름보다', { x: 160, y: 420, size: 110, family: F.serif, fill: C.cream });
    const b = chars(g, '신호', { x: 150, y: 780, size: 360, family: F.serif, fill: C.yellow, shadow: { fill: C.navy, dx: 14, dy: 14 } });
    const r = halftone(g, { color: C.yellow, step: 26, angle: 45, f: radial(1450, 560, 520, 0.8), maxK: 0.6 });
    return (t) => { charsPop(a, t, T('cb18') + 0.05, 0.06); charsPop(b, t, kw('cb18', '신호'), 0.12, 0.45, 140); op(r, seg(t, kw('cb18', '신호'), kw('cb18', '신호') + 0.4)); tf(r, 0, 0, 1); };
  });
  // ---------------- 18 · the self-check form ----------------
  const qs = [['몇 시간이 사라진다', 'cb19', '몇 시간'], ['정한 한도를 자꾸 깬다', 'cb20', '한도'], ['밤늦게 몰아서 쓴다', 'cb20', '밤늦게'], ['없으면 불안하다', 'cb21', '불안'], ['시간을 숨기거나 죄책감', 'cb21', '숨기']];
  scene(T('cb19'), T('cb23'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.pink, step: 22, angle: 30, f: edge(880, 1.5), maxK: 0.62 }).setAttribute('class', 'mul');
    const doc = el('g', {}, g);
    sheet(doc, -640, -430, 1280, 860, 0);
    lineLabel(doc, '자가 점검표 · ITAA 질문을 바탕으로', -580, -350, 34, C.blue, F.mono, 'start', 800);
    const rows = qs.map(([s, id, k], i) => {
      const y = -240 + i * 125, r = el('g', {}, doc);
      el('rect', { x: -560, y: y - 50, width: 70, height: 70, rx: 8, fill: C.cream, stroke: C.navy, 'stroke-width': 6 }, r);
      lineLabel(r, s, -450, y + 8, 64, C.navy, F.sans);
      const tick = el('path', { d: `M -548 ${y - 14} l 26 30 l 52 -70`, fill: 'none', stroke: C.red, 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', filter: 'url(#stampInk)' }, r);
      return { r, tick, t0: kw(id, k) };
    });
    const st = stampEl(g, '잠깐 멈춤', { size: 110, color: C.red });
    const tAll = kw('cb22', '여러');
    return (t) => {
      enter(doc, t, T('cb19') - 0.1, 960, 560, 1, -0.8);
      rows.forEach(o => { op(o.r, t > T('cb19') + 0.1 ? 1 : 0); op(o.tick, t >= o.t0 ? 1 : 0); tf(o.tick, 0, 0, 1); if (t >= o.t0 && t < o.t0 + 0.12) tf(o.tick, 0, 0, 1.0); });
      stampAnim(st, t, tAll + 1.2, 1560, 250, 9);
    };
  });
  for (const [, id, k] of qs) STAMPS.push(kw(id, k));
  STAMPS.push(kw('cb22', '여러') + 1.2); shake(kw('cb22', '여러') + 1.2, 16, 0.35);
  // ---------------- 19 · the three lines (file tabs) ----------------
  scene(T('cb23'), T('cb25'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.yellow, step: 22, angle: 15, f: radial(960, 1080, 900, 1.1), maxK: 0.62 });
    const h = chars(g, '끊는 대신, 선을 긋는다', { x: 120, y: 200, size: 84, family: F.serif, fill: C.navy, shadow: { fill: C.pink, dx: 7, dy: 7 } });
    const L3 = [['안 할 것', '침대에선 안 쓰기', C.red, '절대', '침대'], ['조심할 것', '마음이 힘들 땐 사람 먼저', C.yellow, '조심', '마음'], ['대신 할 것', '대화 대신 산책부터', C.mint, '대신 할', '산책']];
    const tabs = L3.map(([a, b, col, ka, kb], i) => {
      const it = el('g', {}, g);
      el('path', { d: 'M -260 -300 h 200 l 30 -50 h 200 l 30 50 h 60 v 560 h -520 z', fill: col, stroke: C.navy, 'stroke-width': 6, 'stroke-linejoin': 'round' }, it);
      lineLabel(it, a, -230, -200, 74, i === 0 ? C.cream : C.navy, F.serif);
      const sub = el('g', {}, it);
      el('rect', { x: -230, y: -110, width: 460, height: 300, rx: 10, fill: C.cream, stroke: C.navy, 'stroke-width': 4 }, sub);
      const words = b.split(' '); let line = '', y = -40;
      const lines = []; for (const w of words) { if (measure(line + ' ' + w, 46, F.sans) > 400 && line) { lines.push(line); line = w; } else line = line ? line + ' ' + w : w; } lines.push(line);
      lines.forEach((l, j) => lineLabel(sub, l, -200, -30 + j * 62, 46, C.navy, F.sans));
      return { it, sub, ta: kw('cb23', ka), tb: kw('cb24', kb), x: 350 + i * 610 };
    });
    return (t) => { charsPop(h, t, T('cb23') + 0.05, 0.04); tabs.forEach(o => { enter(o.it, t, o.ta, o.x, 640, 1, 0); op(o.sub, t >= o.tb ? 1 : 0); tf(o.sub, 0, 0, t >= o.tb ? pop(t, o.tb, 0.3) : 0); }); };
  });
  // ---------------- 20 · 16 months ----------------
  scene(T('cb25'), T('cb26'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.mint, step: 22, angle: 30, f: radial(1400, 540, 700, 1), maxK: 0.66 }).setAttribute('class', 'mul');
    const n = el('g', {}, g); bigNum(n, '16', { x: 520, y: 820, size: 640, id: 'm16', fill: C.mint, anchor: 'middle' });
    const u = chars(g, '개월째', { x: 900, y: 820, size: 160, family: F.serif, fill: C.navy, shadow: { fill: C.yellow, dx: 8, dy: 8 } });
    const cal = el('g', {}, g);
    const pages = [];
    for (let i = 0; i < 16; i++) { const p = el('g', {}, cal); el('rect', { x: -120, y: -150, width: 240, height: 300, fill: C.cream, stroke: C.navy, 'stroke-width': 5 }, p); el('rect', { x: -120, y: -150, width: 240, height: 60, fill: C.red }, p); lineLabel(p, String(i + 1), 0, 70, 110, C.navy, F.disp, 'middle'); pages.push(p); }
    const st = stampEl(g, '지키는 중', { size: 90, color: C.red });
    const t0 = kw('cb25', '십육');
    return (t) => {
      popIn(n, t, t0, 0, 0); charsPop(u, t, t0 + 0.4, 0.07);
      const k = Math.floor(clamp((t - T('cb25')) / Math.max(0.1, t0 - T('cb25'))) * 15.99);
      pages.forEach((p, i) => { show(p, i === k); }); tf(cal, 1500, 380, 1, 4); op(cal, t > T('cb25') ? 1 : 0);
      stampAnim(st, t, t0 + 1.3, 1480, 640, -10);
    };
  });
  STAMPS.push(kw('cb25', '십육') + 1.3); shake(kw('cb25', '십육') + 1.3, 12);
  // ---------------- 21 · a good tool, not a friend ----------------
  scene(T('cb26'), T('cb27'), (g) => {
    bg(g, C.paper);
    halftone(g, { color: C.blue, step: 22, angle: 15, f: radial(1350, 600, 720, 1.1), maxK: 0.62 }).setAttribute('class', 'mul');
    const a = chars(g, '좋은 도구로 쓰기', { x: 140, y: 360, size: 104, family: F.serif, fill: C.navy, shadow: { fill: C.mint, dx: 8, dy: 8 } });
    const b = chars(g, '친구 자리는 비워 두기', { x: 140, y: 560, size: 104, family: F.serif, fill: C.navy, shadow: { fill: C.pink, dx: 8, dy: 8 } });
    const box = el('g', {}, g);
    el('rect', { x: -330, y: -40, width: 660, height: 300, rx: 16, fill: C.yellow, stroke: C.navy, 'stroke-width': LW }, box);
    lineLabel(box, '도구함', 0, 180, 80, C.navy, F.sans, 'middle');
    const botG = el('g', {}, g); const bot = botEl(botG);
    return (t) => {
      charsPop(a, t, T('cb26') + 0.05, 0.06); charsPop(b, t, kw('cb26', '하지만'), 0.06);
      enter(box, t, T('cb26') + 0.3, 1520, 700, 0.9, 0);
      const p = E.io(seg(t, kw('cb26', '하지만') + 0.6, kw('cb26', '하지만') + 1.6));
      op(botG, t > T('cb26') + 0.4 ? 1 : 0); tf(botG, 1520, lerp(400, 690, p), lerp(1.1, 0.7, p));
      setFace(bot.head, { happy: p > 0.9, open: blinkAt(t, [T('cb26') + 1.5]) });
    };
  });
  // ---------------- 22 · good night: the phone goes dark, a note, the file closes ----------------
  scene(T('cb27'), DUR + 1, (g) => {
    bg(g, C.night);
    halftone(g, { color: C.night2, step: 24, angle: 20, f: radial(960, 520, 900, 0.8), maxK: 0.7 });
    const glow = halftone(g, { color: C.yellow, step: 22, angle: 45, f: radial(1300, 520, 640, 1.2), maxK: 0.6 }); glow.setAttribute('class', 'mul');
    const bag = el('g', {}, g); const ph = phoneEl(bag);
    const off = el('rect', { x: -128, y: -250, width: 256, height: 500, rx: 22, fill: C.navy }, bag);
    const note = el('g', {}, g);
    el('rect', { x: -230, y: -150, width: 460, height: 300, fill: C.yellow, stroke: C.navy, 'stroke-width': 6 }, note);
    lineLabel(note, '잘 자', 0, 50, 150, C.navy, F.serif, 'middle');
    lineLabel(note, '— 진짜 사람에게', 200, 120, 30, C.navy, F.mono, 'end', 800);
    const st = stampEl(g, '사건 종결', { size: 100, color: C.red });
    const card = el('g', {}, g);
    lineLabel(card, '새벽 세 시의 친구', 960, 480, 110, C.cream, F.serif, 'middle');
    lineLabel(card, '챗봇 중독 · 사건 파일 No.2026-1203', 960, 580, 40, C.yellow, F.mono, 'middle', 800);
    lineLabel(card, 'NEXTYOU GLOBAL', 960, 660, 34, C.cream, F.mono, 'middle', 800);
    const tOff = kw('cb27', '화면'), tN = kw('cb27', '진짜'), tEnd = Lt('cb27').t1 + 0.5, tCard = tEnd + 1.4;
    return (t) => {
      tf(bag, 640, 560, 0.95, -4); op(bag, t < tCard ? 1 : 0);
      ph.dots.forEach((d, i) => op(d, Math.floor(t * 4 - i) % 3 === 0 ? 1 : 0.3));
      op(off, seg(t, tOff, tOff + 0.15)); op(glow, 1 - seg(t, tOff, tOff + 0.4) * 0.6);
      enter(note, t, tN, 1320, 520, 1, 6); op(note, t >= tN && t < tCard ? 1 : 0);
      stampAnim(st, t, tEnd, 1100, 820, -8); if (t >= tCard) op(st.g, 0);
      op(card, seg(t, tCard, tCard + 0.3)); tf(card, 0, 20 * (1 - E.out(seg(t, tCard, tCard + 0.5))));
    };
  });
  STAMPS.push(Lt('cb27').t1 + 0.5); shake(Lt('cb27').t1 + 0.5, 20, 0.4);

  // ---------------- caption bar: the spoken line, keyword in the highlight ink ----------------
  const capG = el('g', {}, hud);
  const caps = CAPS.map(c => ({ ...c, el: caption(capG, c.parts.map(([s, h]) => [s, h ? C.yellow : null]), { x: 960, y: 985, size: 44 }) }));
  capUpdate = (t) => { caps.forEach(c => { const on = t >= c.t0 && t < c.t1; show(c.el.g, on); if (on) captionAnim(c.el, t, c.t0); }); };

  // ---------------- HUD ----------------
  const hudG = el('g', {}, hud);
  const caseNo = txt(hudG, '사건 No.2026-1203', { x: 170, y: 62, 'font-size': 22, 'font-family': F.mono, 'font-weight': 800 });
  const chip = el('g', {}, hudG);
  const chipBg = el('rect', { x: 170, y: 76, height: 40, rx: 6 }, chip);
  const chipA = txt(chip, '', { x: 184, y: 104, 'font-size': 24, 'font-family': F.sans, 'font-weight': 900 });
  const chipB = txt(chip, '', { y: 104, 'font-size': 24, 'font-family': F.sans, 'font-weight': 900 });
  const date = el('g', {}, hudG);
  const dateBg = el('rect', { x: 1690, y: 40, width: 170, height: 50, rx: 8, fill: 'none', 'stroke-width': 4 }, date);
  const rec = el('circle', { cx: 1716, cy: 65, r: 9, fill: C.red }, date);
  const dateT = txt(date, '2026.12', { x: 1736, y: 75, 'font-size': 28, 'font-family': F.mono, 'font-weight': 800 });
  const chips = [[0, T('cb04'), '증거물', '새벽 3시'], [T('cb04'), T('cb05'), '개요', '사건 파일'], [T('cb05'), T('cb08'), '증거 01', '모임'], [T('cb08'), T('cb11'), '증거 02', '진술서'],
    [T('cb11'), T('cb13'), '피의자', '챗봇'], [T('cb13'), T('cb16'), '증거 03', '연구'], [T('cb16'), T('cb19'), '판정', '중독인가'], [T('cb19'), T('cb23'), '점검', '자가 점검표'],
    [T('cb23'), T('cb26'), '처방', '세 개의 선'], [T('cb26'), DUR + 1, '종결', '잘 자']];
  const DARK = [[0, T('cb02')], [T('cb04'), T('cb05')], [T('cb10'), T('cb11')], [T('cb12'), T('cb13')], [T('cb18'), T('cb19')], [T('cb27'), DUR + 1]];
  hudUpdate = (t) => {
    const c = chips.find(c => t >= c[0] && t < c[1]); show(hudG, !!c && t < Lt('cb27').t1 + 1.9); if (!c) return;
    const dark = DARK.some(([a, b]) => t >= a && t < b), ink = dark ? C.cream : C.navy;
    caseNo.setAttribute('fill', ink); chipBg.setAttribute('fill', dark ? C.cream : C.navy);
    chipA.textContent = c[2]; chipA.setAttribute('fill', dark ? C.red : C.yellow);
    chipB.textContent = c[3]; chipB.setAttribute('fill', dark ? C.navy : C.cream);
    const wa = measure(c[2], 24, F.sans), wb = measure(c[3], 24, F.sans);
    chipB.setAttribute('x', 184 + wa + 14); chipBg.setAttribute('width', wa + wb + 42);
    dateBg.setAttribute('stroke', ink); dateT.setAttribute('fill', ink); op(rec, Math.floor(t * 2) % 2 ? 0.25 : 1);
  };
  // ---------------- dot wipes at every chapter ----------------
  const dotsG = el('g', {}, wipe); const wipeDots = [];
  for (let y = 0; y <= 1080 + 80; y += 80) for (let x = 0; x <= 1920 + 80; x += 80) wipeDots.push({ el: el('circle', { cx: x, cy: y, r: 0 }, dotsG), x, y });
  WIPES.push([T('cb02'), C.yellow], [T('cb04'), C.blue], [T('cb05'), C.yellow], [T('cb08'), C.pink], [T('cb10'), C.night], [T('cb11'), C.mint], [T('cb13'), C.blue], [T('cb16'), C.yellow], [T('cb18'), C.blue], [T('cb19'), C.pink], [T('cb23'), C.yellow], [T('cb26'), C.mint], [T('cb27'), C.night]);
  wipeUpdate = (t) => {
    const w = WIPES.find(([b]) => Math.abs(t - b) < 0.22); show(dotsG, !!w); if (!w) return;
    dotsG.setAttribute('fill', w[1]); const u = (t - w[0] + 0.22) / 0.44;
    wipeDots.forEach(d => { const delay = (d.x / 1920 * 0.6 + d.y / 1080 * 0.4) * 0.35; const p = clamp((u - delay) / 0.65); d.el.setAttribute('r', (Math.sin(p * Math.PI) * 62).toFixed(1)); });
  };
}
let hudUpdate = () => {}, wipeUpdate = () => {}, capUpdate = () => {};
