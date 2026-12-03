// 목돈이 없어도, 이 순서 — bank theme
const SRC_CL = '자료: 여신금융협회 공시 · SBS Biz (2026.10.26)';
const SRC_YF = '자료: 금융위원회 · 서민금융진흥원 청년미래적금 안내 (2026)';
const SRC_PEN = '자료: 국세청 연금계좌 세액공제 안내';
const SRC_ISA = '자료: 금융투자협회 ISA 안내 · 기획재정부 2026 세법개정안';
const BLUE = '#3182F6', RED = '#F04452', GREEN = '#00B386', INK = '#191F28', G6 = '#4E5968';
function wcard(x, y, w, h, o = 1, stroke) { return `<g opacity="${o}"><rect x="${x}" y="${y + 6}" width="${w}" height="${h}" rx="32" fill="#000" opacity=".05"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="32" fill="#FFFFFF" ${stroke ? `stroke="${stroke}" stroke-width="5"` : ''}/></g>`; }
function bigN(x, y, txt, size, col, o = 1, anchor = 'middle') { return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="900" fill="${col || BLUE}" opacity="${o}" letter-spacing="-3">${esc(txt)}</text>`; }
function step(n, label, o = 1) { const w = (n + '단계 · ' + label).length * 38 + 80; return `<g opacity="${o}"><rect x="${960 - w / 2}" y="150" width="${w}" height="76" rx="38" fill="${BLUE}"/>${T(960, 202, n + '단계 · ' + label, 40, '#fff', 900)}</g>`; }
function row(x, y, w, lab, val, col, o = 1, sz = 42) { return `<g opacity="${o}">${T(x, y, lab, sz, G6, 700, 'start')}${T(x + w, y, val, sz, col || INK, 900, 'end')}</g>`; }
function phone(x, y, o = 1, inner = '') { return `<g opacity="${o}" transform="translate(${x},${y})"><rect x="-200" y="-380" width="400" height="760" rx="56" fill="${INK}"/><rect x="-184" y="-364" width="368" height="728" rx="44" fill="#F2F4F6"/><rect x="-60" y="-352" width="120" height="22" rx="11" fill="${INK}"/>${inner}</g>`; }
const won = n => Math.round(n).toLocaleString('ko-KR');

// ===== 1단계 =====
M.leak = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.35, d * 0.8));
  const fixedW = 640 * 0.55 * p, varW = 640 * 0.45 * p;
  return step(1, '새는 돈 막기', a) + T(960, 320, '한 달 지출, 둘로 나눠 보세요', 54, INK, 900, 'middle', a) +
    wcard(460, 400, 1000, 420, a) + `<g opacity="${a}"><rect x="640" y="480" width="640" height="80" rx="40" fill="#E5E8EB"/><rect x="640" y="480" width="${fixedW}" height="80" rx="40" fill="${BLUE}"/><rect x="${640 + fixedW}" y="480" width="${varW}" height="80" rx="0" fill="#90C2FF"/></g>` +
    `<g opacity="${clamp(p * 2)}"><circle cx="680" cy="660" r="18" fill="${BLUE}"/>${T(720, 675, '고정비', 44, INK, 900, 'start')}${T(720, 740, '매달 같은 돈', 32, G6, 700, 'start')}<circle cx="1060" cy="660" r="18" fill="#90C2FF"/>${T(1100, 675, '변동비', 44, INK, 900, 'start')}${T(1100, 740, '쓸 때마다 다른 돈', 32, G6, 700, 'start')}</g>`; };
M.fixed = (t, d) => { const items = [['구독 서비스', '매달 자동결제'], ['통신비', '요금제 점검'], ['보험료', '중복 보장 확인']];
  let g = phone(560, 560, out(seg(t, 0.1, 0.5)), `${T(0, -280, '이번 달 고정비', 30, G6, 800)}` + items.map(([s, n], i) => { const q = out(seg(t, 0.5 + i * 0.4, 0.9 + i * 0.4)); const c = seg(t, d * 0.55 + i * 0.3, d * 0.55 + i * 0.3 + 0.3);
    return `<g opacity="${q}"><rect x="-160" y="${-220 + i * 150}" width="320" height="120" rx="24" fill="#fff"/>${T(-130, -172 + i * 150, s, 32, INK, 900, 'start')}${T(-130, -128 + i * 150, n, 24, G6, 700, 'start')}<line x1="-150" y1="${-160 + i * 150}" x2="${-150 + 300 * c}" y2="${-160 + i * 150}" stroke="${RED}" stroke-width="6" stroke-linecap="round"/></g>`; }).join(''));
  const b = out(seg(t, d * 0.6, d * 0.6 + 0.5));
  return g + `<g opacity="${b}">${wcard(900, 380, 720, 360)}${T(1260, 480, '한 번만 줄이면', 46, G6, 800)}${bigN(1260, 600, '매달 자동으로', 64, BLUE)}${T(1260, 680, '돈이 모여요', 46, INK, 900)}</g>`; };

// ===== 2단계 =====
M.cardloan = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.4, d * 0.8));
  return step(2, '고금리 빚부터', a) + wcard(560, 300, 800, 560, out(seg(t, 0.3, 0.8))) +
    `<g opacity="${out(seg(t, 0.4, 0.9))}">${T(960, 400, '카드론 평균 금리', 48, G6, 800)}${T(960, 460, '카드사 8곳 · 2026년 9월', 32, '#8B95A1', 700)}${bigN(960, 660, (13.55 * p).toFixed(2) + '%', 180, RED)}${T(960, 780, '연', 40, '#8B95A1', 700)}</g>` + source(SRC_CL, 1); };
M.payoff = (t, d) => { const a = out(seg(t, 0.2, 0.7)), b = out(seg(t, d * 0.45, d * 0.45 + 0.6));
  return `${wcard(300, 300, 620, 460, a)}<g opacity="${a}">${T(610, 400, '투자 수익', 46, G6, 800)}${bigN(610, 560, '연 13%+?', 100, '#8B95A1')}${T(610, 660, '꾸준히 내기 어려워요', 36, G6, 700)}</g>` +
    `${wcard(1000, 300, 620, 460, b, BLUE)}<g opacity="${b}">${T(1310, 400, '고금리 빚 상환', 46, INK, 900)}${check(1310, 540, 1.5, GREEN, 1)}${T(1310, 660, '확실한 수익과 같아요', 38, BLUE, 900)}</g>` + T(960, 880, '갚는 이자 = 아끼는 돈', 48, INK, 900, 'middle', b); };
M.revolving = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.3, d * 0.9)); let bars = '';
  for (let i = 0; i < 6; i++) { const h = 120 * Math.pow(1.22, i) * clamp(p * 6 - i); bars += `<rect x="${560 + i * 140}" y="${820 - h}" width="96" height="${h}" rx="14" fill="${i ? RED : '#FFB3B9'}"/>${T(608 + i * 140, 870, (i + 1) + '달', 30, G6, 700)}`; }
  return T(960, 220, '리볼빙', 72, INK, 900, 'middle', a) + T(960, 300, '이번 달은 일부만 내고, 남은 금액은 다음 달로', 40, G6, 700, 'middle', a) + bars + chip(960, 960, '남은 금액에 높은 이자가 계속 붙어요', RED, out(seg(t, d * 0.6, d * 0.6 + 0.4)), 1); };

// ===== 3단계 =====
M.emergency = (t, d) => { const a = out(seg(t, 0.2, 0.7)); let g = '';
  for (let i = 0; i < 6; i++) { const q = back(seg(t, d * 0.3 + i * 0.25, d * 0.3 + i * 0.25 + 0.4)); const first = i === 0;
    g += `<g transform="translate(${510 + i * 180},560) scale(${clamp(q)})"><rect x="-70" y="-110" width="140" height="220" rx="24" fill="${first ? BLUE : (i < 3 ? '#90C2FF' : '#D6E6FF')}"/>${T(0, 16, (i + 1) + '개월', 34, first ? '#fff' : INK, 900)}</g>`; }
  return step(3, '비상금 만들기', a) + T(960, 330, '생활비의 3~6개월 치', 56, INK, 900, 'middle', a) + g + chip(960, 800, '처음엔 1개월 치부터', BLUE, out(seg(t, d * 0.7, d * 0.7 + 0.4)), 1); };
M.parking = (t, d) => { const a = out(seg(t, 0.2, 0.7)), b = out(seg(t, d * 0.35, d * 0.35 + 0.5));
  const acct = (x, name, sub, col, o) => `${wcard(x - 300, 330, 600, 420, o)}<g opacity="${o}"><circle cx="${x}" cy="450" r="56" fill="${col}"/>${T(x, 470, '₩', 56, '#fff', 900)}${T(x, 600, name, 50, INK, 900)}${T(x, 670, sub, 34, G6, 700)}</g>`;
  return acct(610, '비상금 통장', '바로 꺼낼 수 있게', BLUE, a) + acct(1310, '투자 계좌', '오래 두는 돈', GREEN, b) + `<g opacity="${b}"><rect x="900" y="520" width="120" height="16" rx="8" fill="${RED}"/><rect x="952" y="468" width="16" height="120" rx="8" fill="${RED}" transform="rotate(45 960 528)"/></g>` +
    T(960, 860, '따로 두어야 투자금을 깨지 않아요', 44, INK, 900, 'middle', out(seg(t, d * 0.6, d * 0.6 + 0.4))); };

// ===== 4단계 =====
M.youth = (t, d) => { const a = out(seg(t, 0.2, 0.7)), b = back(seg(t, d * 0.5, d * 0.5 + 0.6));
  return step(4, '세금 혜택부터', a) + T(960, 330, '정부가 얹어 주는 돈 · 세금 혜택', 52, INK, 900, 'middle', a) +
    `<g transform="translate(960,600) scale(${clamp(b)})">${wcard(-420, -170, 840, 340)}${T(0, -60, '청년미래적금', 76, BLUE, 900)}${T(0, 40, '만 19~34세', 54, INK, 900)}${T(0, 110, '소득 등 가입 조건은 공지 확인', 32, G6, 700)}</g>` + source(SRC_YF, 1); };
M.youth2 = (t, d) => { const a = out(seg(t, 0.1, 0.5));
  const rows = [['월 납입', '최대 50만 원', INK], ['기간', '3년', INK], ['정부 기여금 (일반형)', '납입액의 6%', BLUE], ['정부 기여금 (우대형)', '납입액의 12%', BLUE], ['이자', '비과세', GREEN]];
  let g = wcard(460, 230, 1000, 660, a) + T(960, 320, '청년미래적금 한눈에', 44, INK, 900, 'middle', a);
  rows.forEach(([l, v, c], i) => { const q = out(seg(t, 0.4 + i * d * 0.1, 0.8 + i * d * 0.1)); g += row(540, 420 + i * 92, 840, l, v, c, q) + (i < rows.length - 1 ? `<rect x="540" y="${446 + i * 92}" width="840" height="2" fill="#E5E8EB" opacity="${q}"/>` : ''); });
  return g + chip(960, 960, '모집 기간이 따로 있어요 · 공지 꼭 확인', RED, out(seg(t, d * 0.75, d * 0.75 + 0.4)), 1) + source(SRC_YF, 1); };
M.pension = (t, d) => { const a = out(seg(t, 0.1, 0.5)); const p = ease(seg(t, d * 0.55, d * 0.85));
  const rows = [['연금저축 + IRP 공제 한도', '연 900만 원', INK], ['총급여 5,500만 원 이하', '16.5%', BLUE], ['그보다 많으면', '13.2%', G6]];
  let g = wcard(300, 250, 820, 560, a) + T(710, 340, '직장인 세액공제', 44, INK, 900, 'middle', a);
  rows.forEach(([l, v, c], i) => { const q = out(seg(t, 0.4 + i * d * 0.12, 0.8 + i * d * 0.12)); g += row(370, 450 + i * 110, 680, l, v, c, q, 38); });
  return g + `${wcard(1180, 250, 440, 560, clamp(p * 3), BLUE)}<g opacity="${clamp(p * 3)}">${T(1400, 360, '최대 돌려받는 세금', 34, G6, 800)}${bigN(1400, 520, won(Math.round(1485 * p) * 1000), 66, BLUE)}${T(1400, 590, '원 / 년', 36, INK, 800)}${T(1400, 700, '900만 × 16.5%', 32, '#8B95A1', 700)}</g>` + source(SRC_PEN, 1); };
M.pension_warn = (t, d) => { const a = out(seg(t, 0.2, 0.7)), b = out(seg(t, d * 0.45, d * 0.45 + 0.5));
  return `${wcard(460, 280, 1000, 400, a, RED)}<g opacity="${a}"><circle cx="960" cy="380" r="46" fill="${RED}"/>${T(960, 400, '!', 60, '#fff', 900)}${T(960, 520, '연금 계좌는 노후를 위한 돈', 50, INK, 900)}${T(960, 600, '중간에 빼면 받은 혜택을 다시 낼 수 있어요', 38, G6, 700)}</g>` +
    chip(960, 800, '비상금과 꼭 나눠 두세요', BLUE, b, 1.1) + source(SRC_PEN, 1); };
M.isa = (t, d) => { const a = out(seg(t, 0.1, 0.5));
  const rows = [['한 해 납입 한도', '2,000만 원', INK], ['비과세 수익 (일반형)', '200만 원까지', BLUE], ['비과세 수익 (서민형)', '400만 원까지', BLUE], ['한도 넘는 수익', '9.9% 분리과세', G6]];
  let g = wcard(460, 230, 1000, 580, a) + T(960, 320, 'ISA 계좌 · 현재 기준', 44, INK, 900, 'middle', a);
  rows.forEach(([l, v, c], i) => { const q = out(seg(t, 0.4 + i * d * 0.1, 0.8 + i * d * 0.1)); g += row(540, 430 + i * 100, 840, l, v, c, q, 38); });
  return g + chip(960, 900, '제도 개편 추진 중 · 가입 전 최신 기준 확인', RED, out(seg(t, d * 0.7, d * 0.7 + 0.4)), 1) + source(SRC_ISA, 1); };

// ===== 5단계 =====
M.dca = (t, d) => { const a = out(seg(t, 0.2, 0.7)); let g = '';
  for (let i = 0; i < 12; i++) { const q = back(seg(t, d * 0.3 + i * 0.12, d * 0.3 + i * 0.12 + 0.35)); g += `<g transform="translate(${420 + (i % 6) * 216},${470 + Math.floor(i / 6) * 220}) scale(${clamp(q)})"><rect x="-86" y="-80" width="172" height="160" rx="24" fill="#fff"/>${T(0, -26, (i + 1) + '월', 32, G6, 800)}<circle cx="0" cy="34" r="34" fill="${BLUE}"/>${T(0, 48, '₩', 36, '#fff', 900)}</g>`; }
  return step(5, '작게, 꾸준히, 넓게', a) + T(960, 330, '매달 같은 날, 같은 금액', 54, INK, 900, 'middle', a) + g + T(960, 960, '한 번에 크게보다 적립식', 44, BLUE, 900, 'middle', out(seg(t, d * 0.75, d * 0.75 + 0.4))); };
M.fees = (t, d) => { const a = out(seg(t, 0.2, 0.7)), b = out(seg(t, d * 0.45, d * 0.45 + 0.6));
  let pie = ''; const cols = [BLUE, '#90C2FF', GREEN, '#FFB800', '#B388FF', '#F7A1A8'];
  for (let i = 0; i < 6; i++) { const a0 = i / 6 * 2 * Math.PI, a1 = (i + 1) / 6 * 2 * Math.PI; pie += `<path d="M0 0 L${170 * Math.sin(a0)} ${-170 * Math.cos(a0)} A170 170 0 0 1 ${170 * Math.sin(a1)} ${-170 * Math.cos(a1)} Z" fill="${cols[i]}" stroke="#fff" stroke-width="6"/>`; }
  return `${wcard(300, 260, 620, 560, a)}<g opacity="${a}"><g transform="translate(610,500)">${pie}</g>${T(610, 750, '시장 전체를 담는 지수형처럼', 34, INK, 900)}${T(610, 330, '넓게 나누기', 44, BLUE, 900)}</g>` +
    `${wcard(1000, 260, 620, 560, b)}<g opacity="${b}">${T(1310, 330, '수수료 확인', 44, BLUE, 900)}${T(1310, 470, '작은 수수료도', 44, INK, 800)}${bigN(1310, 600, '20년이면', 80, RED)}${T(1310, 690, '크게 쌓여요', 44, INK, 800)}</g>` + T(960, 920, '※ 특정 상품 추천이 아니에요', 32, '#8B95A1', 700); };
M.compound = (t, d) => { const p = ease(seg(t, d * 0.15, d * 0.7)); const r = 0.05 / 12; const W = 1100, H = 440, x0 = 420, y0 = 820, maxV = 1.25e8;
  let paid = [], fv = []; for (let m = 0; m <= 240; m += 6) { const v = 300000 * (Math.pow(1 + r, m) - 1) / r; paid.push([x0 + W * m / 240, y0 - H * (300000 * m) / maxV]); fv.push([x0 + W * m / 240, y0 - H * v / maxV]); }
  const n = Math.max(2, Math.ceil(paid.length * p)); const pl = (L, col, w) => `<polyline points="${L.slice(0, n).map(q => q.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const e = clamp(p * 1.2 - 0.2);
  return T(960, 190, '월 30만 원 · 연 5% · 20년 (예시 계산)', 46, INK, 900) + `<line x1="${x0}" y1="${y0}" x2="${x0 + W}" y2="${y0}" stroke="#D1D6DB" stroke-width="4"/>` + pl(paid, '#B0B8C1', 8) + pl(fv, BLUE, 10) +
    T(x0 + W + 20, y0 - H * 7.2e7 / maxV + 12, '넣은 돈 7,200만 원', 34, G6, 800, 'start', e) + T(x0 + W + 20, y0 - H * 1.233e8 / maxV + 12, '약 1억 2,300만 원', 40, BLUE, 900, 'start', e) +
    T(x0, y0 + 50, '0년', 30, G6, 700) + T(x0 + W, y0 + 50, '20년', 30, G6, 700) + T(960, 960, '수익을 보장하지 않아요 · 실제 수익률은 달라질 수 있어요', 32, '#8B95A1', 700); };

// ===== 마무리 =====
M.summary = (t, d) => { const I = ['새는 돈 막기', '고금리 빚 갚기', '비상금', '세금 혜택', '작게 꾸준히 투자']; let g = '';
  I.forEach((s, i) => { const q = out(seg(t, 0.4 + i * 0.5, 0.8 + i * 0.5)); g += `<g opacity="${q}" transform="translate(0,${(1 - q) * 30})">${wcard(380 + i * 0, 250 + i * 128, 1160, 104)}<circle cx="450" cy="${302 + i * 128}" r="34" fill="${BLUE}"/>${T(450, 316 + i * 128, i + 1, 38, '#fff', 900)}${T(510, 318 + i * 128, s, 44, INK, 900, 'start')}</g>`; });
  return title('이 순서만 지켜도', 1, 190) + g + T(960, 960, '같은 돈이 다르게 자라요', 46, BLUE, 900, 'middle', out(seg(t, d * 0.8, d * 0.8 + 0.4))); };
M.end = (t, d) => { const a = out(seg(t, 0, 0.6)), e = back(seg(t, d - 4.6, d - 4.1));
  return `<g opacity="${a * (1 - seg(t, d - 4.8, d - 4.4))}">${T(960, 420, '이 영상은 투자 권유가 아니에요', 64, INK, 900)}${T(960, 520, '투자 판단과 책임은 본인에게 있어요', 44, G6, 800)}</g>` +
    `<g opacity="${clamp(e)}">${T(960, 250, '함께 보기 · AI 버블의 한 주', 48, BLUE, 900)}<g transform="translate(960,500) scale(${clamp(e)})"><image href="related.jpg" x="-320" y="-180" width="640" height="360" preserveAspectRatio="xMidYMid slice"/><rect x="-320" y="-180" width="640" height="360" rx="8" fill="none" stroke="${INK}" stroke-width="4"/></g>` +
    `<g transform="translate(960,800) scale(${clamp(e)})">${card(-180, -50, 360, 100, RED, 1, 50)}${T(0, 16, '구독하기', 46, '#fff', 900)}</g></g>`; };

// ===== AI illustration + hook =====
function imgScene(name, t, d) {
  const z = 1.04 + 0.08 * clamp(t / d), dx = (name.charCodeAt(name.length - 1) % 2 ? -1 : 1) * 28 * clamp(t / d);
  return `<g transform="translate(${960 + dx},540) scale(${z}) translate(-960,-540)"><image href="ai/${name}.jpg" x="0" y="0" width="1920" height="1080" preserveAspectRatio="xMidYMid slice"/></g>
   <defs><linearGradient id="av" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient></defs>
   <rect width="1920" height="1080" fill="url(#av)"/>`;
}
const _drawKey = window.drawKey;
window.drawKey = (key, t, d, lead, kicker, text) => {
  if (key.startsWith('img:')) { if (lead > 0 && t < lead) return _drawKey('__none', t, d, lead, kicker, text); document.getElementById('s').innerHTML = imgScene(key.slice(4), t - lead, d - lead) + TAG(); return; }
  _drawKey(key, t, d, lead, kicker, text);
};
if (THEME === 'ai') {
  const glass = (x, y, w, h, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="rgba(255,255,255,0.92)" opacity="${o}"/>`;
  window.AIO = (i, t, d) => {
    let g = imgScene('h' + i, t, d); const a = out(seg(t, 0.4, 1.0));
    if (i === 1) { const c = back(seg(t, d * 0.35, d * 0.35 + 0.5)); g += glass(1220, 150, 600, 300, a) + T(1520, 230, '내 통장 잔액', 36, G6, 800, 'middle', a) + `<text x="1520" y="370" text-anchor="middle" font-size="96" font-weight="900" fill="${INK}" opacity="${clamp(c)}">1,000만 원 ↓</text>`; }
    if (i === 2) { const c = back(seg(t, d * 0.35, d * 0.35 + 0.5)); g += chip(960, 190, '돈이 적을수록, 순서가 먼저', BLUE, clamp(c), clamp(c) * 1.15); }
    if (i === 3) { const c = back(seg(t, d * 0.4, d * 0.4 + 0.5)); g += chip(960, 190, '같은 100만 원, 다른 결과', BLUE, clamp(c), clamp(c) * 1.15); }
    if (i === 4) { const items = ['새는 돈 막기', '고금리 빚', '비상금', '세금 혜택', '작게 꾸준히']; g += glass(460, 180, 1000, 720, out(seg(t, d * 0.1, d * 0.1 + 0.5)));
      items.forEach((s, k) => { const q = back(seg(t, d * 0.15 + k * 0.35, d * 0.15 + k * 0.35 + 0.4)); g += `<g transform="translate(${560 + (1 - q) * -60},${290 + k * 125})" opacity="${clamp(q)}"><circle r="42" fill="${BLUE}"/><text y="16" text-anchor="middle" font-size="44" font-weight="900" fill="#fff">${k + 1}</text><text x="80" y="18" font-size="52" font-weight="800" fill="${INK}">${s}</text></g>`; }); }
    if (i === 5) { const c = back(seg(t, d * 0.3, d * 0.3 + 0.5)); g += chip(960, 190, '투자 권유 아님 · 판단을 돕는 정보', '#4E5968', clamp(c), clamp(c) * 1.1); }
    return g;
  };
}
