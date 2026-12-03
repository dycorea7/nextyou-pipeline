// 몸을 빨리 망치는 습관 — flat theme
const SRC_ST = '자료: Shen et al., Nature Aging (2024.8) · 스탠퍼드 의대';
const SRC_EK = '자료: Ekelund et al., The Lancet (2016)';
const SRC_UPF = '자료: Lane et al., BMJ (2024) · 우산 리뷰';
const SRC_SLP = '자료: Windred et al., SLEEP (2024) · UK 바이오뱅크';
const SRC_WHO = '자료: WHO 사회적 연결 위원회 보고서 (2025.6.30)';
const SRC_STEP = '자료: Ding et al., Lancet Public Health (2025) · 57개 연구';
const SRC_BJSM = '자료: Momma et al., British Journal of Sports Medicine (2022)';
function wcard(x, y, w, h, o = 1, stroke) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="#FFFFFF" ${stroke ? `stroke="${stroke}" stroke-width="5"` : ''} opacity="${o}"/>`; }
function bigN(x, y, txt, size, col, o = 1) { return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="900" fill="${col || C.coral}" opacity="${o}" letter-spacing="-3">${esc(txt)}</text>`; }
function badge(n, good, o = 1) { const col = good ? C.teal : C.coral; return `<g opacity="${o}"><rect x="660" y="140" width="600" height="84" rx="42" fill="${col}"/>${T(960, 197, (good ? '늦추는 습관 ' : '망치는 습관 ') + n, 44, '#fff', 900)}</g>`; }
function riskBar(x, y, w, p, lab, val, col) { return `${T(x, y - 18, lab, 40, C.text, 800, 'start')}<rect x="${x}" y="${y}" width="${w}" height="56" rx="28" fill="${C.soft}"/><rect x="${x}" y="${y}" width="${Math.max(56, w * p)}" height="56" rx="28" fill="${col}"/>${T(x + w + 30, y + 44, val, 48, col, 900, 'start')}`; }
function clock(cx, cy, r, h, col, o = 1) { const a = (h % 12) / 12 * 2 * Math.PI; return `<g opacity="${o}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${C.ink}" stroke-width="6"/><line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(a) * r * 0.55}" y2="${cy - Math.cos(a) * r * 0.55}" stroke="${col}" stroke-width="8" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r * 0.78}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="8" fill="${C.ink}"/></g>`; }

// ===== 1장: 망치는 습관 =====
M.sit = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.3, d * 0.7));
  return badge(1, false, a) + `<g opacity="${a}">${wcard(300, 290, 620, 560)}<rect x="440" y="560" width="340" height="30" rx="12" fill="${C.road}"/><rect x="470" y="590" width="24" height="180" fill="${C.road}"/><rect x="726" y="590" width="24" height="180" fill="${C.road}"/>${person(610, 700, 1, C.mus, 1)}<rect x="560" y="610" width="140" height="40" rx="14" fill="${C.road}"/>${T(610, 360, '하루 8시간 이상', 46, C.ink, 900)}</g>` +
    `${wcard(1000, 290, 620, 560, out(seg(t, d * 0.25, d * 0.25 + 0.4)))}<g opacity="${clamp(p * 3)}">${T(1310, 400, '거의 안 움직이면', 44, C.text, 800)}${bigN(1310, 600, '위험 최고', 110, C.coral)}${T(1310, 720, '일찍 사망할 위험', 40, C.grey, 800)}${T(1310, 790, '100만 명 이상 분석', 34, C.grey, 700)}</g>` + source(SRC_EK, 1); };
M.upf = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.4, d * 0.75));
  const pack = (x, y, col) => `<g transform="translate(${x},${y})"><rect x="-70" y="-100" width="140" height="200" rx="16" fill="${col}"/><rect x="-50" y="-60" width="100" height="40" rx="8" fill="#fff" opacity=".7"/><path d="M-70 -100 l20 -24 l100 0 l20 24 z" fill="${col}" opacity=".7"/></g>`;
  return badge(2, false, a) + `<g opacity="${a}">${pack(460, 560, C.coral)}${pack(620, 540, C.mus)}${pack(780, 570, C.teal)}${T(620, 760, '초가공식품', 52, C.ink, 900)}</g>` +
    `<g opacity="${clamp(p * 3)}">${T(1340, 420, '심혈관 질환 사망 위험 (약)', 44, C.text, 800)}${bigN(1340, 620, '+' + Math.round(50 * p) + '%', 170)}${T(1340, 790, '약 1,000만 명 자료 종합', 34, C.grey, 700)}</g>` + source(SRC_UPF, 1); };
M.upf2 = (t, d) => { const p = ease(seg(t, d * 0.2, d * 0.7));
  return title('많이 먹을수록 높아진 위험', 1, 280) + riskBar(420, 440, 900, 0.53 * p / 0.53 * 0.9, '불안·흔한 정신 질환', '+48~53%', C.coral) + riskBar(420, 640, 900, 0.12 / 0.53 * 0.9 * p, '2형 당뇨병', '+12%', C.mus) + source(SRC_UPF, 1); };
M.sleep_bad = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const b = out(seg(t, d * 0.55, d * 0.55 + 0.5)); const hs = [11, 2, 12, 3, 10, 1, 4];
  let g = ''; hs.forEach((h, i) => { const q = out(seg(t, 0.4 + i * 0.18, 0.7 + i * 0.18)); g += clock(420 + i * 180, 520 + (i % 2 ? 40 : -40), 70, h, C.coral, q) + T(420 + i * 180, 660 + (i % 2 ? 40 : -40), '월화수목금토일'[i], 32, C.grey, 800, 'middle', q); });
  return badge(3, false, a) + T(960, 300, '들쭉날쭉한 잠드는 시간', 52, C.ink, 900, 'middle', a) + g +
    `<g opacity="${b}">${wcard(460, 800, 1000, 120)}${T(960, 875, '잠의 길이보다 규칙성이 더 강한 신호', 44, C.coral, 900)}</g>` + source(SRC_SLP, 1); };
M.lonely = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.25, d * 0.45)); const q = ease(seg(t, d * 0.5, d * 0.8));
  let ppl = ''; for (let i = 0; i < 6; i++) ppl += person(330 + i * 110, 600, 0.72, i === 0 && p > 0.5 ? C.coral : C.ink, a * (i === 0 ? 1 : 0.35 + 0.65 * (1 - p * 0.4)));
  return badge(4, false, a) + ppl + T(605, 700, '6명 중 1명이 외로움', 44, C.ink, 900, 'middle', clamp(p * 2)) +
    `${wcard(1060, 300, 560, 480, clamp(q * 3))}<g opacity="${clamp(q * 3)}">${T(1340, 390, '관련 사망 · 한 해', 40, C.text, 800)}${bigN(1340, 560, Math.round(87 * q) + '만 명+', 120)}${T(1340, 680, '1시간에 약 100명', 44, C.ink, 900)}</g>` + source(SRC_WHO, 1); };
M.alcohol = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const b = out(seg(t, d * 0.5, d * 0.5 + 0.5));
  const glass = (x, col) => `<g transform="translate(${x},560)"><path d="M-60 -120 L60 -120 L45 80 L-45 80 Z" fill="#fff" stroke="${C.ink}" stroke-width="6"/><path d="M-52 -40 L52 -40 L45 80 L-45 80 Z" fill="${col}"/></g>`;
  return badge(5, false, a) + `<g opacity="${a}">${glass(560, C.mus)}${T(560, 720, '20대', 48, C.grey, 900)}${arrowR(680, 520, 860, C.grey, 1, 8)}${glass(980, C.mus)}${T(980, 720, '40대', 48, C.ink, 900)}${cross(980, 520, 1.2, C.coral, b)}</g>` +
    `<g opacity="${b}">${wcard(1160, 380, 520, 300)}${T(1420, 470, '40대 중반', 44, C.text, 800)}${T(1420, 550, '알코올 대사 분자', 44, C.coral, 900)}${T(1420, 620, '크게 변화', 44, C.coral, 900)}</g>` + T(960, 860, '연구진 조언 · 이 시기엔 술을 줄이세요', 44, C.ink, 900, 'middle', b) + source(SRC_ST, 1); };

// ===== 2장: 늦추는 습관 =====
M.steps = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.3, d * 0.85)); let fp = '';
  for (let i = 0; i < 10; i++) { const q = clamp(p * 10 - i); fp += `<g transform="translate(${360 + i * 130},${600 + (i % 2 ? 40 : -40)})" opacity="${q}"><ellipse rx="34" ry="52" fill="${C.teal}"/><circle cx="${-14}" cy="-70" r="10" fill="${C.teal}"/><circle cx="8" cy="-74" r="10" fill="${C.teal}"/></g>`; }
  return badge(1, true, a) + fp + bigN(960, 420, fmt(7000 * p) + '보', 150, C.teal) + T(960, 850, '하루', 44, C.grey, 800); };
M.steps2 = (t, d) => { const p = ease(seg(t, d * 0.2, d * 0.6)); const b = out(seg(t, d * 0.75, d * 0.75 + 0.5));
  return T(960, 210, '하루 7,000보 vs 2,000보', 54, C.ink, 900) +
    `${wcard(300, 290, 620, 440)}${T(610, 380, '사망 위험', 46, C.text, 800)}${bigN(610, 580, '-' + Math.round(47 * p) + '%', 170, C.teal)}` +
    `${wcard(1000, 290, 620, 440)}${T(1310, 380, '치매 위험', 46, C.text, 800)}${bigN(1310, 580, '-' + Math.round(38 * p) + '%', 170, C.teal)}` +
    chip(960, 830, '꼭 1만 보까지 안 걸어도 돼요', C.ink, b, 1) + source(SRC_STEP, 1); };
M.strength = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.2, d * 0.5)); const q = ease(seg(t, d * 0.6, d * 0.9));
  const db = `<g transform="translate(960,330)" opacity="${a}"><rect x="-120" y="-14" width="240" height="28" rx="10" fill="${C.ink}"/><rect x="-170" y="-60" width="50" height="120" rx="14" fill="${C.ink}"/><rect x="120" y="-60" width="50" height="120" rx="14" fill="${C.ink}"/></g>`;
  return badge(2, true, a) + db + T(960, 460, '일주일에 30분~1시간 근력 운동', 48, C.ink, 900, 'middle', a) +
    `${wcard(300, 530, 620, 360)}${T(610, 610, '근력 운동만', 40, C.text, 800)}${bigN(610, 760, '-' + Math.round(10 * p) + '~' + Math.round(20 * p) + '%', 120, C.teal)}${T(610, 840, '사망 위험', 34, C.grey, 700)}` +
    `${wcard(1000, 530, 620, 360, clamp(q * 3), C.teal)}<g opacity="${clamp(q * 3)}">${T(1310, 610, '+ 유산소 운동', 40, C.text, 800)}${bigN(1310, 760, '-' + Math.round(40 * q) + '%', 130, C.teal)}${T(1310, 840, '사망 위험', 34, C.grey, 700)}</g>` + source(SRC_BJSM, 1); };
M.offset = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.3, d * 0.75)); const tilt = 12 * (1 - p);
  return badge(3, true, a) + T(960, 320, '오래 앉아 있다면', 48, C.grey, 800, 'middle', a) +
    `<g transform="translate(960,620) rotate(${-tilt})"><rect x="-500" y="-12" width="1000" height="24" rx="12" fill="${C.ink}"/><g transform="translate(-330,-12)"><rect x="-150" y="-140" width="300" height="140" rx="20" fill="${C.coral}"/>${T(0, -55, '앉은 시간', 44, '#fff', 900)}</g><g transform="translate(330,-12)"><rect x="-150" y="-140" width="300" height="140" rx="20" fill="${C.teal}"/>${T(0, -78, '하루 60~75분', 40, '#fff', 900)}${T(0, -30, '중강도 활동', 34, '#fff', 800)}</g></g><path d="M960 640 l-50 90 l100 0 z" fill="${C.road}"/>` +
    chip(960, 860, '위험을 상쇄할 수 있었어요', C.teal, out(seg(t, d * 0.75, d * 0.75 + 0.4)), 1) + source(SRC_EK, 1); };
M.sleep_good = (t, d) => { const a = out(seg(t, 0.2, 0.7)); let g = '';
  for (let i = 0; i < 7; i++) { const q = out(seg(t, 0.4 + i * 0.15, 0.7 + i * 0.15)); g += clock(420 + i * 180, 520, 70, 11, C.teal, q) + T(420 + i * 180, 640, '월화수목금토일'[i], 32, C.grey, 800, 'middle', q); }
  return badge(4, true, a) + T(960, 320, '매일 비슷한 시간에 자고 일어나기', 52, C.ink, 900, 'middle', a) + g + chip(960, 800, '주말에도 리듬을 크게 흔들지 않기', C.teal, out(seg(t, d * 0.6, d * 0.6 + 0.4)), 1) + source(SRC_SLP, 1); };
M.connect = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.3, d * 0.6));
  let g = ''; const pos = [[700, 640], [960, 600], [1220, 640]]; pos.forEach(([x, y], i) => g += person(x, y, 0.9, [C.teal, C.mus, C.coral][i], a));
  return badge(5, true, a) + `<path d="M700 420 Q830 ${380 - 60 * p} 960 380 Q1090 ${380 - 60 * p} 1220 420" fill="none" stroke="${C.teal}" stroke-width="8" stroke-dasharray="${900 * p} 900"/>` + g +
    T(960, 780, '사람 만나기', 56, C.ink, 900, 'middle', a) + T(960, 860, '사회적 연결은 건강을 지키고 이른 사망 위험을 낮춰요', 38, C.grey, 800, 'middle', out(seg(t, d * 0.5, d * 0.5 + 0.4))) + source(SRC_WHO, 1); };

// ===== 3장: 나이대별 =====
M.snyder = (t, d) => { const a = out(seg(t, 0.2, 0.7)), b = out(seg(t, d * 0.4, d * 0.4 + 0.6));
  return `<g opacity="${a}">${chip(960, 250, '스탠퍼드 의대 유전학', C.ink, 1, 1)}${T(960, 390, '마이클 스나이더 교수', 72, C.ink, 900)}</g>` +
    `<g opacity="${b}">${wcard(360, 480, 1200, 260)}${T(960, 590, '"아직 건강할 때', 64, C.ink, 900)}${T(960, 680, '생활 습관을 바꿔야 한다"', 64, C.coral, 900)}</g>` + source(SRC_ST + ' · 요약 번역', 1); };
function ageScene(t, d, age, items, tip, col) { const a = back(seg(t, 0.2, 0.8)); let g = '';
  items.forEach((s, i) => { const q = out(seg(t, d * 0.15 + i * 0.35, d * 0.15 + i * 0.35 + 0.4)); g += `<g opacity="${q}">${wcard(860, 250 + i * 110, 760, 90)}<circle cx="910" cy="${295 + i * 110}" r="14" fill="${col}"/>${T(950, 310 + i * 110, s, 40, C.ink, 800, 'start')}</g>`; });
  return `<g transform="translate(500,500) scale(${clamp(a)})"><circle r="230" fill="${col}"/>${T(0, 40, age, age.length > 3 ? 96 : 130, '#fff', 900)}${T(0, 130, '무렵', 40, '#fff', 800)}</g>` + g +
    chip(960, 930, tip, C.ink, out(seg(t, d * 0.7, d * 0.7 + 0.4)), 1) + source(SRC_ST, 1); }
M.age44 = (t, d) => ageScene(t, d, '40대 중반', ['지방·카페인 대사', '알코올 대사', '심혈관', '피부·근육'], '술 줄이기 + 근력 운동 시작', C.mus);
M.age60 = (t, d) => ageScene(t, d, '60대', ['탄수화물 대사', '면역 조절', '신장 기능', '심혈관 · 피부 · 근육'], '운동으로 심장과 근육 지키기', C.coral);

// ===== 마무리 =====
M.summary = (t, d) => { const bad = ['오래 앉기', '초가공식품', '들쭉날쭉한 잠', '고립', '술'], good = ['걷기', '근력 운동', '규칙적인 잠', '사람', '술 줄이기']; let g = '';
  bad.forEach((s, i) => { const a = out(seg(t, 0.3 + i * 0.25, 0.6 + i * 0.25)), b = out(seg(t, d * 0.5 + i * 0.2, d * 0.5 + i * 0.2 + 0.4));
    g += `<g opacity="${a}">${wcard(300, 250 + i * 130, 560, 100)}${T(580, 318 + i * 130, s, 42, C.coral, 900)}</g>${arrowR(890, 300 + i * 130, 1030, C.grey, b, 6)}<g opacity="${b}">${wcard(1060, 250 + i * 130, 560, 100, 1, C.teal)}${T(1340, 318 + i * 130, good[i], 42, C.teal, 900)}</g>`; });
  return title('이렇게 바꿔 보세요', 1, 190) + g; };
M.end = (t, d) => { const a = out(seg(t, 0, 0.6)), e = back(seg(t, d - 4.6, d - 4.1));
  return `<g opacity="${a * (1 - seg(t, d - 4.8, d - 4.4))}">${T(960, 420, '노화의 속도는', 72, C.ink, 900)}${bigN(960, 560, '오늘의 습관이 정해요', 100, C.teal, out(seg(t, 0.8, 1.4)))}${T(960, 700, '※ 연구 결과 소개용 정보예요 · 개인 건강은 의사와 상담하세요', 34, C.grey, 700)}</g>` +
    `<g opacity="${clamp(e)}"><g transform="translate(960,520) scale(${clamp(e)})">${card(-220, -60, 440, 120, C.coral, 1, 60)}${T(0, 20, '구독하기', 56, '#fff', 900)}</g>${T(960, 700, '건강하게 오래 일하는 법, 다음 영상에서도 정리해 드릴게요', 40, C.ink, 800)}</g>`; };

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
  const glass = (x, y, w, h, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="rgba(10,14,28,0.62)" stroke="rgba(255,255,255,0.18)" stroke-width="2" opacity="${o}"/>`;
  window.AIO = (i, t, d) => {
    let g = imgScene('h' + i, t, d); const a = out(seg(t, 0.4, 1.0));
    if (i === 1) { const c1 = back(seg(t, d * 0.45, d * 0.45 + 0.5)), c2 = back(seg(t, d * 0.62, d * 0.62 + 0.5));
      g += glass(1180, 150, 640, 330, a) + T(1500, 230, '노화가 급격해지는 나이', 36, '#fff', 800, 'middle', a) +
        `<g transform="translate(1390,380) scale(${clamp(c1)})"><circle r="78" fill="#FF5A5A"/>${T(0, 26, '44', 76, '#fff', 900)}</g><g transform="translate(1610,380) scale(${clamp(c2)})"><circle r="78" fill="#FFC23D"/>${T(0, 26, '60', 76, '#1F2A44', 900)}</g>` + source(SRC_ST, a); }
    if (i === 2) { const c = back(seg(t, d * 0.35, d * 0.35 + 0.5)); g += glass(1180, 150, 640, 330, a) + T(1500, 240, '108명 · 수년간 추적', 40, '#fff', 800, 'middle', a) + T(1500, 380, '13만 5천 가지', 76, '#4FC3F7', 900, 'middle', clamp(c)) + T(1500, 440, '분자·미생물 변화', 34, '#fff', 700, 'middle', clamp(c)); }
    if (i === 3) { const c = back(seg(t, d * 0.4, d * 0.4 + 0.5)); g += chip(960, 190, '매일 반복하는 작은 습관', '#E8604C', clamp(c), clamp(c) * 1.15); }
    if (i === 4) { const c1 = back(seg(t, d * 0.15, d * 0.15 + 0.5)), c2 = back(seg(t, d * 0.55, d * 0.55 + 0.5));
      g += `<g transform="translate(640,230) scale(${clamp(c1)})">${glass(-300, -80, 600, 160)}${T(0, -8, '몸을 망치는 습관', 46, '#FF5A5A', 900)}${T(0, 50, '5가지', 40, '#fff', 800)}</g><g transform="translate(1280,230) scale(${clamp(c2)})">${glass(-300, -80, 600, 160)}${T(0, -8, '노화를 늦추는 습관', 46, '#4FD1A5', 900)}${T(0, 50, '5가지', 40, '#fff', 800)}</g>`; }
    if (i === 5) { const c = back(seg(t, d * 0.3, d * 0.3 + 0.5)); g += chip(960, 190, '연구로 확인된 숫자만', '#2A9D8F', clamp(c), clamp(c) * 1.15); }
    return g;
  };
}
