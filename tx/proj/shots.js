// ============================================================
// shots — one function per narration beat (robotaxi: what does "zero" count?)
// ============================================================
const TS = 'Tesla 로보택시 안전 보고서 · 2026.10', EL = 'Electrek · 2026.12.17', WH = 'Waymo Safety Impact Hub · 2026.12.16', GW = 'Gridwise · 2026년 2분기', SEO = '서울시 · 2026.12';
const T = '#E8E4DA', WM = '#6FB7E8';   // Tesla = ink, Waymo = blue
function countUp(t, t0, d, v1, x, y, size, col, fmtf = fmt, align = 'left', font = P7) {
  if (t < t0) return 0; ev('roll', t0, d);
  const k = eo(seg(t, t0, t0 + d)); return num(fmtf(v1 * k), x, y, size, k >= 1 ? col : C.ink, align, font);
}
const cellW = (n, size) => tw('0', P7(size)) * n;
// side-view car, wheels on y; roof sensor for Waymo; empty = no driver
function car(x, y, s, col, o = {}) {
  at(x, y, s, () => {
    ctx.fillStyle = col; rr(-150, -78, 300, 54, 20); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-104, -74); ctx.quadraticCurveTo(-70, -130, -30, -132); ctx.lineTo(40, -132); ctx.quadraticCurveTo(82, -128, 112, -74); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#16150F'; ctx.beginPath(); ctx.moveTo(-78, -78); ctx.quadraticCurveTo(-52, -117, -26, -119); ctx.lineTo(-4, -119); ctx.lineTo(-4, -78); ctx.fill();
    ctx.beginPath(); ctx.moveTo(8, -119); ctx.lineTo(38, -119); ctx.quadraticCurveTo(66, -116, 88, -78); ctx.lineTo(8, -78); ctx.fill();
    if (o.sensor) { ctx.fillStyle = '#2B2A25'; rr(-22, -158, 50, 28, 8); ctx.fill(); ctx.fillStyle = WM; ctx.fillRect(-22, -147, 50, 5); }
    if (o.driver) { ctx.fillStyle = o.driver; ctx.beginPath(); ctx.arc(38, -98, 11, 0, 7); ctx.fill(); ctx.fillRect(26, -86, 24, 9); }
    ctx.fillStyle = '#0B0B09'; for (const w of [-88, 88]) { ctx.beginPath(); ctx.arc(w, -24, 27, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#77746A'; for (const w of [-88, 88]) { ctx.beginPath(); ctx.arc(w, -24, 13, 0, 7); ctx.fill(); }
  }, o.rot || 0);
}
function road(y, x0 = 0, x1 = W) { ctx.fillStyle = '#24231E'; ctx.fillRect(x0, y, x1 - x0, 10); }
function person(x, y, s, col, a = 1) { A(a, () => at(x, y, s, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -78, 20, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-30, -34); ctx.quadraticCurveTo(-30, -52, -12, -52); ctx.lineTo(12, -52); ctx.quadraticCurveTo(30, -52, 30, -34); ctx.lineTo(30, 0); ctx.closePath(); ctx.fill(); })); }
function burst(x, y, r, k, col = C.red) { if (k <= 0) return; at(x, y, back(k), () => { ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 16; i++) { const q = i % 2 ? r * 0.5 : r, an = i * Math.PI / 8; ctx.lineTo(Math.cos(an) * q, Math.sin(an) * q); } ctx.fill(); }); }
// horizontal bar, label above, value after
function hbar(t, t0, x, y, len, h, col, label, val, size = 60) {
  if (t < t0 - 0.2) return; ev('pop', t0); const k = eo(seg(t, t0, t0 + 0.6));
  A(ap(t, t0 - 0.2, 0.2), () => text(label, x, y - 20, K7(34), C.ink));
  ctx.fillStyle = col; rr(x, y, Math.max(6, len * k), h, 8); ctx.fill();
  if (k > 0.5) A(seg(k, 0.5, 0.9), () => text(val, x + len * k + 24, y + h / 2 + size * 0.36, P7(size), col));
}
function panel(x, y, w, h, bar) { ctx.fillStyle = '#1C1B17'; rr(x, y, w, h, 16); ctx.fill(); if (bar) { ctx.fillStyle = bar; ctx.fillRect(x, y + 14, 8, h - 28); } }

// 01 — hook: zero people hurt
function s01(t, a, b) {
  ground(t); photoWin(t, a - 0.3, b, 'sf_cab', WIN.R, '자료 사진 · 테슬라 사이버캡, 샌프란시스코 2026.06', '9yz · CC BY 4.0', [0.52, 0.55]);
  A(ap(t, 0.15, 0.15), () => text('테슬라 로보택시', 150, 330, K9(60), C.ink));
  const tz = kw('tx01', '영 명');
  A(ap(t, kw('tx01', '다치게'), 0.2), () => text('다치게 한 사람', 150, 430, K7(42), C.grey));
  slam(t, ev('stamp', tz), () => { text('0', 0, 0, P7(330), C.honey); text('명', tw('0', P7(330)) + 20, 0, K9(110), C.ink); }, 150, 720);
}
// 02 — the number changes with the ruler
function s02(t, a, b) {
  bgFoot(t, a, 'count', .5, 'Pixabay / Rktony99'); const tc = kw('tx02', '달라져요');
  slam(t, a + 0.1, () => block('세는 방법', 0, 0, 120, seg(t, a + 0.1, a + 0.4)), W / 2 - tw('세는 방법', K9(120)) / 2, 380);
  const k = eio(seg(t, tc - 0.2, tc + 0.35)); if (k > 0 && k < 1) ev('tick', tc);
  ctx.save(); ctx.beginPath(); ctx.rect(660, 450, 600, 330); ctx.clip(); ctx.fillStyle = 'rgba(14,14,12,.88)'; ctx.fillRect(660, 450, 600, 330);
  text('0', W / 2, 740 - 340 * k, P7(330), C.honey, 'center'); text('?', W / 2, 1080 - 340 * k, P7(330), C.red, 'center'); ctx.restore();
  ctx.strokeStyle = C.honey; ctx.lineWidth = 4; rr(660, 450, 600, 330, 20); ctx.stroke();
}
// 03 — Tesla's own report: 5 million km with no safety monitor
function s03(t, a, b) {
  ledger(t, ev('whoosh', a)); photoWin(t, a, b, 'miami_cab', WIN.R, '자료 사진 · 테슬라 사이버캡, 마이애미 2026.12', 'Phillip Pessar · CC BY 4.0', [0.5, 0.5]);
  A(ap(t, a + 0.15), () => { text('테슬라가 직접 낸', 150, 310, K7(40), C.grey); text('안전 보고서', 150, 390, K9(72), C.ink); });
  const td = kw('tx03', '안전요원'), tc = kw('tx03', '오백만');
  A(ap(t, td), () => text('안전요원 없이 달린 거리', 150, 520, K7(38), C.honey));
  if (t > tc) { A(ap(t, tc, 0.15), () => text('약', 150, 660, K9(56), C.ink)); const w = countUp(t, tc, 0.6, 500, 230, 665, 130, C.honey, v => String(Math.round(v))); text('만 km', 230 + w + 14, 660, K9(64), C.ink); }
  A(ap(t, tc + 0.6), () => text('3,112,541마일 · 2026.01.22–10.18', 150, 735, K5(28), C.grey)); src(t, a, TS);
}
// 04 — three zeros
function s04(t, a, b) {
  ledger(t, a, false); title(t, a + 0.05, '보고서의 0 세 개', 'Three zeros on the report');
  [['부상자', '명', '부상자'], ['로보택시 에어백', '번', '에어백'], ['보행자·자전거 사고', '건', '보행자']].forEach(([l, u, key], i) => {
    const t0 = kw('tx04', key), x = 150 + i * 555; if (t < t0) return; ev('pop', t0);
    A(ap(t, t0, 0.15), () => { panel(x, 380, 510, 420); text(l, x + 255, 460, K7(38), C.ink, 'center'); });
    slam(t, t0 + 0.12, () => { text('0', -30, 0, P7(260), C.honey, 'center'); text(u, 70, 0, K9(70), C.ink); }, x + 255, 715);
  }); src(t, a, TS);
}
// 05 — the definition: only when the robotaxi touches first
function s05(t, a, b) {
  ledger(t, ev('whoosh', a)); const t1 = kw('tx05', '로보택시가'), t2 = kw('tx05', '부상자만');
  title(t, a + 0.05, '설명란의 작은 글씨', "Tesla's definition of “People Injured”");
  A(ap(t, a + 0.3), () => { panel(150, 370, 1620, 190, C.honey);
    ctx.font = P5(38); quote(['“…injured in a collision in which', 'Robotaxi made first contact.”'], 200, 450, 38, 62, C.ink, [{ line: 1, from: 0, to: 27, t: t1 + 0.3, col: 'rgba(255,194,26,.38)' }], t); });
  if (t > t1) { road(850, 150, 1770);
    const k = eo(seg(t, t1, t1 + 0.7)); car(lerp(330, 560, k), 850, 0.95, C.honey); car(860, 850, 0.95, '#77746A'); burst(712, 770, 44, seg(t, t1 + 0.65, t1 + 0.85));
    A(ap(t, t2), () => chip('센다', 590, 650, 1, C.honey, C.bg, 36));
    car(1210, 850, 0.95, C.honey); car(lerp(1740, 1508, k), 850, 0.95, '#77746A'); burst(1360, 770, 44, seg(t, t1 + 0.65, t1 + 0.85)); A(ap(t, t2 + 0.25), () => chip('안 센다', 1300, 650, 1, C.red, C.ink, 36)); }
  src(t, a, TS);
}
// 06 — Waymo counts everything it is part of
function s06(t, a, b) {
  ledger(t, ev('whoosh', a)); const r = [1130, 220, 640, 360];
  photoWin(t, a, b, 'waymo', r, '자료 사진 · 웨이모, 로스앤젤레스 2026.05', 'EEJCC · CC0');
  slam(t, a + 0.15, () => block('웨이모', 0, 0, 96, seg(t, a + 0.15, a + 0.4), K9, C.bg, WM), 172, 340);
  [['누구 잘못이든', '누구'], ['자기 차가 낀 사고에서', '자기 차'], ['누가 다치면 다 센다', '누가 다치면']].forEach(([s, key], i) => { const t0 = kw('tx06', key), y = 480 + i * 110; if (t < t0) return; ev('pop', t0);
    A(ap(t, t0, 0.2), () => { ctx.strokeStyle = WM; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(156, y - 18); ctx.lineTo(174, y); ctx.lineTo(206, y - 40); ctx.stroke(); ctx.lineCap = 'butt'; text(s, 240, y, K9(56), i === 2 ? WM : C.ink); }); });
  src(t, a, EL);
}
// 07 — recount with one ruler
function s07(t, a, b) {
  bgFoot(t, a, 'desk', .62, 'Pixabay / DespiertaYa'); title(t, a + 0.05, '같은 자로 다시 세기', "Recounting Tesla's crashes by Waymo's rule");
  const tk = kw('tx07', '웨이모 방식'), n = 32, t1 = kw('tx07', '다시 세어');
  // 32 reported driverless crashes as tiles; a blue scan line passes over; two turn red
  for (let i = 0; i < n; i++) { const c = i % 8, r = Math.floor(i / 8), x = 150 + c * 205, y = 412 + r * 114, k = ap(t, a + 0.15 + i * 0.012, 0.2); if (k <= 0) continue;
    const hit = (i === 13 || i === 22) && t > lerp(tk, t1 + 0.6, c / 8); A(k, () => { ctx.fillStyle = hit ? C.red : '#2A2924'; rr(x, y, 188, 98, 12); ctx.fill(); car(x + 94, y + 84, 0.5, hit ? C.ink : '#8A877C'); }); }
  const ks = seg(t, tk, t1 + 0.7); if (ks > 0 && ks < 1) { ev('whoosh', tk); const x = lerp(130, 1800, ks); ctx.fillStyle = 'rgba(111,183,232,.18)'; ctx.fillRect(x - 90, 380, 90, 490); ctx.fillStyle = WM; ctx.fillRect(x, 380, 6, 490); }
  A(ap(t, a + 0.5), () => text('테슬라가 미국 정부에 신고한 무인 사고 32건 (10월 18일까지)', 150, 388, K7(30), '#CFCCC2')); src(t, a, EL);
}
// 08 — zero becomes two
function s08(t, a, b) {
  ctx.fillStyle = '#060605'; ctx.fillRect(0, 0, W, H); const t2 = kw('tx08', '둘이');
  slam(t, a + 0.1, () => { text('0', 0, 0, P7(420), t > t2 ? C.dark : C.honey, 'center'); }, 640, 680);
  A(ap(t, t2 - 0.25, 0.2), () => text('→', W / 2, 610, P7(150), C.grey, 'center'));
  slam(t, ev('stamp', t2), () => text('2', 0, 0, P7(480), C.red, 'center'), 1290, 700); flashAt(t, t2, 0.1);
  A(ap(t, a + 0.15), () => text('테슬라 기준', 640, 790, K7(36), C.grey, 'center')); A(ap(t, t2 + 0.2), () => text('웨이모 기준', 1290, 790, K7(36), WM, 'center'));
}
// 09 — first case: Dallas pothole
function s09(t, a, b) {
  ledger(t, ev('whoosh', a)); const tp = FT.pothole ? FT.pothole.t0 : b;
  if (t < tp) footWin(t, a + 0.05, 'street', WIN.R, '자료 화면 · 샌프란시스코 도로 (사고 현장 아님)', 'Pixabay / mdreisch'); else footWin(t, tp - 1, 'pothole', WIN.R, '자료 화면 · 파인 도로 (사고 현장 아님)', 'Pixabay / WizArto');
  chip('사고 1', 150, 290, ap(t, a + 0.1), C.red, C.ink, 40); A(ap(t, kw('tx09', '구월')), () => text('2026.09.26 · 댈러스', 330, 292, K7(38), C.ink));
  const tv = kw('tx09', '시속'); if (t > tv) { const w = countUp(t, tv, 0.6, 47, 150, 500, 170, C.honey, v => String(Math.round(v))); text('km/h', 150 + w + 20, 498, P7(64), C.ink); }
  A(ap(t, kw('tx09', '승객')), () => { text('승객 1명', 150, 620, K9(56), C.ink); }); A(ap(t, kw('tx09', '치료를')), () => text('치료를 받으려 했다고 말함', 150, 695, K9(50), C.red));
  src(t, a, EL);
}
// 10 — Tesla's page vs Tesla's federal filing
function s10(t, a, b) {
  bgFoot(t, a, 'nurse', .66, 'Pixabay / Amorn_mimi'); title(t, a + 0.05, '같은 사고, 다른 기록', 'One crash, two records');
  const t1 = kw('tx10', '부상이 없었다'), t2 = kw('tx10', '정작'), t3 = kw('tx10', '병원에 간');
  A(ap(t, a + 0.25), () => { panel(150, 380, 780, 420, C.honey); text('테슬라 안전 페이지', 200, 460, K7(36), C.grey); });
  A(ap(t, t1), () => { text('부상 없음', 200, 590, K9(92), C.ink); text('“found no injury associated', 200, 680, P5(30), C.grey); text('with the event”', 200, 722, P5(30), C.grey); });
  A(ap(t, t2), () => { ev('whoosh', t2); panel(990, 380, 780, 420, C.red); text('미국 도로교통안전국 신고서', 1040, 460, K7(36), C.grey); });
  A(ap(t, t3), () => { text('경상 · 병원', 1040, 590, K9(92), C.red); text('Highest Injury Severity Alleged:', 1040, 680, P5(30), C.grey); text('“Minor W/ Hospitalization”', 1040, 722, P5(30), C.ink); });
  src(t, a, EL);
}
// 11 — second case: pushed into a waiting robotaxi
function s11(t, a, b) {
  ledger(t, ev('whoosh', a)); chip('사고 2', 150, 290, ap(t, a + 0.1), C.red, C.ink, 40); A(ap(t, kw('tx11', '시월')), () => text('2026.10.10 · 댈러스', 330, 292, K7(38), C.ink));
  const t1 = kw('tx11', '다른 차에'), t2 = kw('tx11', '밀려와서'), t3 = kw('tx11', '쳤어요'), t4 = kw('tx11', '로보택시 잘못');
  road(760, 100, 1820); const k1 = eio(seg(t, t1 - 0.3, t1 + 0.6)), k2 = eo(seg(t, t2, t3));
  car(lerp(-260, 430, k1) + 60 * k2, 760, 1.25, C.red); car(lerp(820, 1010, k2), 760, 1.25, '#8A877C'); car(1400 + 14 * eo(seg(t, t3, t3 + 0.2)), 760, 1.25, C.honey);
  burst(625, 650, 52, seg(t, t1 + 0.55, t1 + 0.75)); burst(1208, 650, 52, seg(t, t3, t3 + 0.2)); if (t > t3) ev('stamp', t3);
  A(ap(t, a + 0.4), () => { text('다른 차', 460, 850, K7(32), C.grey, 'center'); text('SUV', 960, 850, P7(34), C.grey, 'center'); text('서 있던 로보택시', 1400, 850, K7(32), C.honey, 'center'); });
  if (t > t4) stamp(t, ev('stamp', t4), '로보택시 과실 아님', 1330, 420, C.honey, 58, -0.05); src(t, a, EL);
}
// 12 — disclosed, not counted
function s12(t, a, b) {
  bgFoot(t, a, 'docs', .5, 'Pixabay / blackmarketmusic'); const t1 = kw('tx12', '숨긴'), t2 = kw('tx12', '두 건'), t3 = kw('tx12', '세지');
  const row = (y, t0, s, v, ok) => { if (t < t0) return; ev('pop', t0); A(ap(t, t0), () => { panel(360, y - 90, 1200, 140); text(s, 420, y + 2, K9(60), C.ink); text(v, 1500, y + 2, K9(60), ok ? C.honey : C.red, 'right'); }); };
  A(ap(t, a + 0.05), () => text('테슬라 보고서에서 두 사고는?', W / 2, 300, K9(56), C.ink, 'center'));
  row(470, t1, '숨겼다', '아니요', false); row(630, t2, '설명란에 적었다', '네', true); row(790, t3, '숫자에 넣었다', '아니요', false); src(t, a, EL);
}
// 13 — turn
function s13(t, a, b) {
  clip('dusk', 0, 0, W, H); ctx.fillStyle = 'rgba(6,6,5,.38)'; ctx.fillRect(0, 0, W, H); text('자료 화면 · 샌프란시스코 101번 고속도로 · editor · CC BY 3.0', W - 40, 62, K5(22), 'rgba(247,245,239,.78)', 'right'); const t1 = kw('tx13', '누가'); ev('boom', a + 0.15);
  A(ap(t, a + 0.15), () => { chip('테슬라', 620, 620, 1, C.honey, C.bg, 60); chip('웨이모', 1100, 620, 1, WM, C.bg, 60); text('vs', W / 2 + 10, 615, P7(52), C.ink, 'center'); }); slam(t, t1, () => block('누가 더 안전할까?', 0, 0, 120, seg(t, t1, t1 + 0.3)), W / 2 - tw('누가 더 안전할까?', K9(120)) / 2, 420); flashAt(t, a + 0.15, 0.1);
}
// 14 — 0.64 vs 0.63
function s14(t, a, b) {
  ledger(t, ev('whoosh', a)); title(t, a + 0.05, '100만 마일당 부상 사고', 'Injury crashes per million miles, same counting rule');
  hbar(t, kw('tx14', '테슬라 영'), 150, 460, 1100, 110, C.honey, '테슬라 로보택시', '0.64', 90); hbar(t, kw('tx14', '웨이모 영'), 150, 690, 1100 * 0.63 / 0.64, 110, WM, '웨이모', '0.63', 90);
  const te = kw('tx14', '거의'); if (t > te) stamp(t, ev('stamp', te), '거의 같다', 1580, 300, C.red, 60, 0.07); src(t, a, EL);
}
// 15 — the distance behind the number: 109 squares vs 1
function s15(t, a, b) {
  bgFoot(t, a, 'la', .68, 'Pixabay / rodneyeastman5'); const t1 = kw('tx15', '달린'), t2 = kw('tx15', '웨이모는'), t3 = kw('tx15', '백구');
  slam(t, t1, () => text('달린 거리', 0, 0, K9(84), C.ink), 150, 300);
  A(ap(t, t1 + 0.2), () => { ctx.fillStyle = C.honey; ctx.fillRect(150, 420, 44, 44); text('테슬라', 220, 458, K9(44), C.honey); text('약 500만 km', 370, 458, K7(38), C.ink); });
  A(ap(t, t2), () => { ctx.fillStyle = WM; ctx.fillRect(150, 520, 44, 44); text('웨이모', 220, 558, K9(44), WM); text('약 5억 4,600만 km', 370, 558, K7(38), C.ink); });
  if (t > t2) ev('roll', t2, 1.6);
  for (let i = 0; i < 109; i++) { const k = ap(t, t2 + i * 0.015, 0.12); if (k <= 0) continue; A(k, () => { ctx.fillStyle = WM; ctx.fillRect(1000 + (i % 12) * 62, 250 + Math.floor(i / 12) * 62, 54, 54); }); }
  A(ap(t, t1 + 0.2), () => { ctx.fillStyle = C.honey; ctx.fillRect(1000 + 62, 250 + 9 * 62, 54, 54); });
  if (t > t3) { slam(t, t3, () => { text('109', 0, 0, P7(190), WM); text('배', tw('109', P7(190)) + 16, 0, K9(90), C.ink); }, 150, 790); ev('stamp', t3); } src(t, a, 'Tesla · Waymo 안전 자료 · 2026');
}
// 16 — the error bar
function s16(t, a, b) {
  ledger(t, ev('whoosh', a)); title(t, a + 0.05, '사고 2건으로 알 수 있는 범위', 'Injury crashes per million miles, 95% confidence interval');
  const X = v => 330 + v / 2.5 * 1330, y1 = 500, y2 = 700, t1 = kw('tx16', '아직'), t2 = kw('tx16', '여덟'), t3 = kw('tx16', '네 배');
  A(ap(t, a + 0.3), () => { ctx.fillStyle = '#3A3832'; ctx.fillRect(X(0), 810, 1330, 3); [0, 0.5, 1, 1.5, 2, 2.5].forEach(v => { ctx.fillRect(X(v), 806, 3, 12); text(v.toFixed(1), X(v), 856, P5(28), C.grey, 'center'); }); text('테슬라', 150, y1 + 14, K9(44), C.honey); text('웨이모', 150, y2 + 14, K9(44), WM); });
  A(ap(t, a + 0.5), () => { ctx.fillStyle = WM; ctx.beginPath(); ctx.arc(X(0.63), y2, 20, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(111,183,232,.4)'; ctx.setLineDash([8, 8]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X(0.63), 420); ctx.lineTo(X(0.63), 806); ctx.stroke(); ctx.setLineDash([]); });
  const k = eo(seg(t, t1, t1 + 0.8)); if (k > 0) { ev('whoosh', t1); ctx.fillStyle = 'rgba(255,194,26,.35)'; const l = lerp(X(0.64), X(0.08), k), r = lerp(X(0.64), X(2.3), k); rr(l, y1 - 26, r - l, 52, 26); ctx.fill(); }
  ctx.fillStyle = C.honey; ctx.beginPath(); ctx.arc(X(0.64), y1, 20, 0, 7); ctx.fill();
  A(ap(t, t2), () => { text('8배 안전', X(0.08) - 20, 430, K9(46), C.ink); }); A(ap(t, t3), () => { text('4배 위험', X(2.3), 430, K9(46), C.red, 'right'); }); src(t, a, EL);
}
// 17 — Waymo's own claim vs people
function s17(t, a, b) {
  ev('whoosh', a); bgFoot(t, a, 'freeway', .72, 'Pixabay / Ronaldbrownjr'); chip('웨이모 자체 발표', 150, 290, ap(t, a + 0.1), WM, C.bg, 38);
  const tc = kw('tx17', '팔십사'); A(ap(t, kw('tx17', '사람보다')), () => text('사람보다 부상 사고', 150, 430, K9(60), C.ink));
  if (t > tc) { const w = countUp(t, tc, 0.7, 84, 220, 700, 260, WM, v => String(Math.round(v))); text('−', 130, 690, P7(150), WM); text('%', 220 + w + 10, 700, P7(130), WM); }
  // 100 human-driver injury crashes, 84 fade
  for (let i = 0; i < 100; i++) { const x = 1050 + (i % 10) * 74, y = 250 + Math.floor(i / 10) * 62, off = t > tc + i * 0.006 && i >= 16; A(ap(t, a + 0.2 + i * 0.004, 0.15), () => { ctx.fillStyle = off ? 'rgba(255,255,255,.13)' : i < 16 && t > tc ? WM : C.grey; ctx.beginPath(); ctx.arc(x, y, 20, 0, 7); ctx.fill(); }); }
  A(ap(t, tc + 0.6), () => text('사람이라면 100건일 때, 웨이모는 16건', 1383, 900, K7(30), C.ink, 'center')); src(t, a, WH);
}
// 18 — independent check: IIHS
function s18(t, a, b) {
  ground(t); footWin(t, a + 0.05, 'crash', WIN.R, '자료 화면 · 정면 충돌 시험 (미국 도로교통안전국)', 'NHTSA · 퍼블릭 도메인');
  const t1 = kw('tx18', '미국'), tc = kw('tx18', '팔십일'); A(ap(t, a + 0.1), () => text('회사 말 말고, 외부 조사', 150, 300, K9(50), C.grey));
  A(ap(t, t1), () => { text('미국 고속도로', 150, 410, K9(64), C.ink); text('안전보험협회 (IIHS)', 150, 490, K9(64), C.ink); });
  if (t > tc) { text('−', 140, 700, P7(120), C.honey); const w = countUp(t, tc, 0.7, 81, 215, 705, 200, C.honey, v => String(Math.round(v))); text('%', 215 + w + 10, 705, P7(100), C.honey); }
  A(ap(t, tc + 0.4), () => { text('웨이모 부상 사고, 사람 대비', 150, 770, K7(32), C.ink); text('2021–2024년 · 웨이모 무인 주행 약 5,000만 마일', 150, 815, K5(26), C.grey); }); src(t, a, 'IIHS · 2026');
}
// 19 — by city
function s19(t, a, b) {
  ledger(t, ev('whoosh', a)); title(t, a + 0.05, '도시별 전체 사고, 사람 대비', 'Waymo police-reportable crash rate vs human drivers, 2021–2024');
  const base = 460, H1 = 330, D = [['피닉스', -76, kw('tx19', '피닉스')], ['로스앤젤레스', -71, kw('tx19', '피닉스', 0.35)], ['샌프란시스코', -35, kw('tx19', '피닉스', 0.6)], ['오스틴', 4, kw('tx19', '오스틴')]];
  A(ap(t, a + 0.3), () => { ctx.fillStyle = C.grey; ctx.fillRect(150, base - 2, 1620, 4); text('사람 운전자 = 0', 1770, base - 100, K7(28), C.grey, 'right'); });
  D.forEach(([n, v, t0], i) => { const x = 260 + i * 400, k = eo(seg(t, t0, t0 + 0.6)); if (t < t0) return; ev('pop', t0); const h = Math.abs(v) / 80 * H1 * k, col = v < 0 ? WM : C.red; ctx.fillStyle = col; if (v < 0) ctx.fillRect(x, base + 2, 220, h); else ctx.fillRect(x, base - 2 - h, 220, h);
    A(k, () => { text(`${v < 0 ? '−' : '+'}${Math.abs(v)}%`, x + 110, v < 0 ? base + h + 64 : base - h - 22, P7(58), col, 'center'); text(n, x + 110, v < 0 ? base - 24 : base + 54, K7(34), C.ink, 'center'); if (i === 3) text('표본 적음', x + 110, base + 98, K5(28), C.grey, 'center'); }); });
  src(t, a, 'IIHS · 2026');
}
// 20 — drivers
function s20(t, a, b) {
  bgFoot(t, a, 'wheel', .12, 'Pixabay / blackmarketmusic');
}
// 21 — trips per hour −3.1%
function s21(t, a, b) {
  ev('whoosh', a); bgFoot(t, a, 'taxi', .62, 'Pixabay / blackmarketmusic'); title(t, a + 0.05, '기사의 시간당 운행 횟수', 'Uber & Lyft trips per hour worked, Q2 2024 → Q2 2026');
  const t0 = kw('tx21', '시간당'), tc = kw('tx21', '삼 점');
  hbar(t, t0, 150, 460, 1050 * 1.63 / 1.7, 90, '#B9B6AC', '2024년 2분기', '1.63회', 64); hbar(t, t0 + 0.4, 150, 650, 1050 * 1.58 / 1.7, 90, C.honey, '2026년 2분기', '1.58회', 64);
  if (t > tc) slam(t, ev('stamp', tc), () => text('−3.1%', 0, 0, P7(110), C.red, 'right'), 1770, 850);
  A(ap(t, tc + 0.3), () => text('로보택시 없는 지역은 −1.2%', 1770, 905, K7(30), C.ink, 'right'));
  A(ap(t, kw('tx21', '미국')), () => text('애틀랜타 · 오스틴 · 로스앤젤레스 · 피닉스 · 샌프란시스코', 150, 850, K7(30), '#CFCCC2')); src(t, a, GW);
}
// 22 — pay went both ways; cause unknown
function s22(t, a, b) {
  bgFoot(t, a, 'money', .8, 'Pixabay / RoyBuri'); title(t, a + 0.05, '기사의 분기 수입, 2년 새', 'Median quarterly gross pay, excluding tips');
  const y0 = 630, bar = (x, v, t0, n, col) => { if (t < t0) return; ev('pop', t0); const k = eo(seg(t, t0, t0 + 0.6)), h = Math.abs(v) * 11 * k; ctx.fillStyle = col; ctx.fillRect(x, v > 0 ? y0 - h : y0, 260, h); A(k, () => { text(`${v > 0 ? '+' : '−'}${Math.abs(v)}%`, x + 130, v > 0 ? y0 - h - 24 : y0 + h + 66, P7(68), col, 'center'); text(n, x + 130, v > 0 ? y0 + 50 : y0 - 22, K7(36), C.ink, 'center'); }); };
  A(ap(t, a + 0.2), () => { ctx.fillStyle = C.grey; ctx.fillRect(150, y0 - 2, 960, 4); }); bar(260, 16.1, kw('tx22', '샌프란시스코는'), '샌프란시스코', C.honey); bar(740, -17.7, kw('tx22', '오스틴은'), '오스틴', C.red);
  const tq = kw('tx22', '로보택시 때문'), t2 = kw('tx22', '이 자료'); A(ap(t, tq), () => { panel(1200, 380, 570, 400, C.honey); text('로보택시 때문?', 1250, 480, K9(54), C.ink); });
  A(ap(t, t2), () => { text('알 수 없음', 1250, 590, K9(76), C.honey); text('조사 회사도 다른 원인과', 1250, 670, K7(32), C.grey); text('구분할 수 없다고 밝혔어요', 1250, 716, K7(32), C.grey); }); src(t, a, GW);
}
// 23 — Sangam, Seoul
function s23(t, a, b) {
  bgFoot(t, a, 'seoul', .28, '서울 야경 · Pixabay / MagicTV', .72); const t1 = kw('tx23', '십이월'), t2 = kw('tx23', '서울'), t3 = kw('tx23', '운전석을');
  A(ap(t, a + 0.05), () => text('한국도 시작', 150, 320, K9(56), C.ink)); slam(t, t1, () => num('12.15', 0, 0, 190, C.honey), 150, 520); A(ap(t, t2), () => text('서울 상암 DMC', 150, 620, K9(64), C.ink));
  A(ap(t, t3 + 0.3), () => text('국내 최초 레벨 4 무인 자율주행택시', 150, 700, K7(34), C.honey));
  if (t > t3) { ev('pop', t3); const q = ap(t, t3, 0.25); A(q, () => { ctx.save(); ctx.translate(80 * (1 - q), 0); ctx.fillStyle = 'rgba(14,14,12,.88)'; rr(1010, 330, 780, 480, 16); ctx.fill(); road(740, 1050, 1750); ctx.save(); ctx.translate(1400, 0); ctx.scale(-1, 1); car(0, 742, 2, T, { sensor: 1 }); ctx.restore();
    ctx.strokeStyle = C.red; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(1324, 546, 54, 0, 7); ctx.stroke(); chip('운전석 비어 있음', 1060, 430, 1, C.red, C.ink, 38); ctx.restore(); }); } src(t, a, SEO);
}
// 24 — tester in the passenger seat; 2028 plan
function s24(t, a, b) {
  ev('whoosh', a); bgFoot(t, a, 'gangnam', .7, '서울 강남 · Pixabay / ginlimone'); const t1 = kw('tx24', '조수석'), t2 = kw('tx24', '서울시는'), t3 = kw('tx24', '강남과');
  // top view of the front seats
  A(ap(t, a + 0.1), () => { ctx.fillStyle = '#2A2924'; rr(150, 270, 640, 520, 70); ctx.fill(); ctx.fillStyle = '#16150F'; rr(190, 330, 560, 400, 40); ctx.fill();
    [[230, '운전석'], [500, '조수석']].forEach(([x, n], i) => { ctx.fillStyle = '#3A3832'; rr(x, 420, 210, 230, 30); ctx.fill(); text(n, x + 105, 710, K7(32), i ? C.ink : C.grey, 'center'); }); text('비어 있음', 335, 545, K9(42), C.red, 'center'); });
  if (t > t1) { ev('pop', t1); person(605, 610, 1.5, C.honey, ap(t, t1)); A(ap(t, t1 + 0.1), () => text('시험운전자', 605, 405, K9(36), C.honey, 'center')); }
  const st = [[950, '2026.12', '상암', a + 0.3], [1290, '2027', '상암 확대', a + 0.5], [1640, '2028', '강남 · 도심', t3]];
  A(ap(t, a + 0.3), () => { ctx.fillStyle = '#8D8B83'; ctx.fillRect(950, 540, 690, 6); text('서울시 계획', 950, 380, K9(48), C.ink); });
  st.forEach(([x, y, n, t0], i) => { const k = ap(t, i === 2 ? t2 : t0); if (k <= 0) return; const on = i < 2 || t > t3; A(k, () => { ctx.fillStyle = i === 2 ? C.honey : C.grey; ctx.beginPath(); ctx.arc(x, 543, i === 2 ? 24 : 16, 0, 7); ctx.fill(); text(y, x, 490, P7(i === 2 ? 60 : 40), i === 2 ? C.honey : C.ink, 'center'); if (on) text(n, x, 620, K9(i === 2 ? 48 : 34), i === 2 ? C.honey : C.ink, 'center'); }); }); if (t > t3) ev('pop', t3); src(t, a, SEO);
}
// 25 — three questions to keep
function s25(t, a, b) {
  ledger(t, ev('whoosh', a)); slam(t, a + 0.1, () => { block('사고 0건', 0, 0, 72, seg(t, a + 0.1, a + 0.35)); }, 168, 300); A(ap(t, kw('tx25', '세 가지')), () => text(' 이라면, 물어볼 것 3가지', 168 + tw('사고 0건', K9(72)) + 34, 300, K9(56), C.ink));
  [['무엇을 셌나', '먼저 부딪친 사고만? 다친 사람 전부?', '무엇을'], ['얼마나 달렸나', '500만 km와 5억 km는 무게가 달라요', '얼마나'], ['누가 셌나', '회사 스스로? 외부 기관?', '누가 셌는지']].forEach(([q, s, key], i) => { const t0 = kw('tx25', key), y = 370 + i * 175; if (t < t0) return; ev('stamp', t0); const k = ap(t, t0); A(k, () => { ctx.save(); ctx.translate(-60 * (1 - k), 0); panel(150, y, 1620, 150, C.honey); text(String(i + 1), 215, y + 104, P7(84), C.honey); text(q, 310, y + 98, K9(62), C.ink); text(s, 1720, y + 94, K7(34), C.grey, 'right'); ctx.restore(); }); });
}
// 26 — would you ride? empty cabin, no steering wheel; end card
function s26(t, a, b) {
  ground(t); photoWin(t, a, b, 'inside_cab', WIN.C, '자료 사진 · 운전대가 없는 테슬라 사이버캡 실내 2026.11', '위키미디어 공용 · CC0', [0.5, 0.5], [1.0, 1.08]);
  const te = Lt('tx26').t1 + 0.9, ke = ap(t, te, 0.5);
  if (ke > 0) A(ke, () => { ctx.fillStyle = 'rgba(14,14,12,.94)'; ctx.fillRect(0, 0, W, H); text('부상자 0명, 어떻게 셌을까', W / 2, 470, K9(84), C.ink, 'center'); text('무엇을 · 얼마나 · 누가', W / 2, 555, K7(40), C.honey, 'center'); text('출처는 설명란에 있어요', W / 2, 660, K7(32), C.grey, 'center'); });
}
// ============================================================
// assembly
// ============================================================
const FN = [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26];
const SHOTS = FN.map((f, i) => ['tx' + String(i + 1).padStart(2, '0'), f]);
const DARK = ['tx08', 'tx13'], FLASH = ['tx03', 'tx09', 'tx14', 'tx20', 'tx23'];
const NOCAP = new URLSearchParams(location.search).has('nocap');
function render(t) {
  const sc = SC.find(s => t >= s.a && t < s.b) || SC[SC.length - 1];
  ctx.save(); ctx.clearRect(0, 0, W, H); sc.f(t, sc.a, sc.b); ctx.restore();
  ctx.save(); if (!DARK.includes(sc.id)) bug(t); ctx.restore();
  ctx.save(); if (!NOCAP) capCard(t); ctx.restore();
  for (const id of FLASH) { ctx.save(); flashAt(t, SC.find(s => s.id === id).a, 0.08); ctx.restore(); }
  ctx.fillStyle = `rgba(0,0,0,${seg(t, DUR - 0.8, DUR - 0.1)})`; ctx.fillRect(0, 0, W, H);
}
window.render = render;
async function init() {
  TL = await (await fetch('timeline.json')).json(); CAPS = await (await fetch('caps.json')).json(); FT = await (await fetch('footage.json')).json(); DUR = TL.dur; window.DUR = DUR;
  SC = SHOTS.map(([id, f], i) => ({ id, f, a: i === 0 ? 0 : Lt(id).t0 - (id === 'tx13' ? 0.4 : 0.15) })); SC.forEach((s, i) => s.b = i + 1 < SC.length ? SC[i + 1].a : DUR + 1);
  await Promise.all(['900 40px KB', '700 40px KM', '500 40px KR', '700 40px PN', '500 40px PM'].map(f => document.fonts.load(f, '가나다abc123'))); await document.fonts.ready;
  await Promise.all([LOGO, ...Object.values(IMG)].map(im => im.decode().catch(e => console.warn('img', im.src))));
  EVS.length = 0; for (let f = 0; f < DUR * FPS; f += 3) render(f / FPS);
  const seen = new Set(), evs = []; for (const e of EVS) { const key = e.type + Math.round(e.t * 100); if (seen.has(key)) continue; seen.add(key); evs.push(e); }
  window.EV = [...evs, ...Object.entries(TL.lines).map(([id, l]) => ({ t: l.t0, type: 'voice', id }))].sort((x, y) => x.t - y.t);
  window.SCN = SC.map(s => [s.id, s.a, s.b]); window.READY = true;
}
init();
