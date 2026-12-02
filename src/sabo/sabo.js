// AI 사보타주 — keynote theme
const SRC_W = '자료: WRITER·Workplace Intelligence 조사 (2026.4, 직원 1,200명·임원 1,200명)';
const SRC_G = '자료: 가트너 보고서 · 지디넷코리아 (2026.11.29)';
const SRC_HK = '자료: 한국경제 (2026.11.30)';
function big(x, y, txt, size, o = 1, col) { return `<defs><linearGradient id="kg" x1="0" x2="1"><stop offset="0" stop-color="#FFD60A"/><stop offset="1" stop-color="#FF9F0A"/></linearGradient></defs><text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="900" fill="${col || 'url(#kg)'}" opacity="${o}" letter-spacing="-4">${txt}</text>`; }
function kpanel(x, y, w, h, o = 1) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="#1C1C1E" stroke="#2C2C2E" stroke-width="2" opacity="${o}"/>`; }
function dots(n, on, x0, y0, cols, gap, r, colOn, o = 1) { let g = ''; for (let i = 0; i < n; i++) { const c = i % cols, rr = Math.floor(i / cols); g += `<circle cx="${x0 + c * gap}" cy="${y0 + rr * gap}" r="${r}" fill="${i < on ? colOn : '#3A3A3C'}" opacity="${o}"/>`; } return g; }
function people(n, on, x0, y, gap, s, colOn, o = 1) { let g = ''; for (let i = 0; i < n; i++) g += person(x0 + i * gap, y, s, i < on ? colOn : '#3A3A3C', o); return g; }
function pctRing(cx, cy, r, p, col, o = 1, w = 34) { const L = 2 * Math.PI * r; return `<g opacity="${o}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2C2C2E" stroke-width="${w}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${L * p} ${L}" transform="rotate(-90 ${cx} ${cy})"/></g>`; }
function sub(y, txt, o = 1, col) { return T(960, y, txt, 44, col || C.grey, 700, 'middle', o); }

// ===== 1장 =====
M.gartner = (t, d) => { const a = out(seg(t, 0.2, 0.8)), b = back(seg(t, d * 0.45, d * 0.45 + 0.6));
  return T(960, 280, 'Gartner', 64, C.grey, 800, 'middle', a) + `<g transform="translate(960,520) scale(${clamp(b)})">${big(0, 60, 'AI 사보타주', 170, 1)}</g>` + sub(700, '직원이 회사의 AI 도입을 일부러 방해하는 것', out(seg(t, d * 0.6, d * 0.6 + 0.5)), C.text) + chip(960, 820, '새로운 기업 위험', C.coral, out(seg(t, d * 0.75, d * 0.75 + 0.4)), 1) + source(SRC_G, 1); };
M.survey = (t, d) => { const p = ease(seg(t, d * 0.35, d * 0.75)); const on = Math.round(29 * p);
  return T(960, 210, '직원 100명 중', 46, C.grey, 800) + dots(100, on, 560, 300, 20, 42, 14, C.coral) + big(960, 860, Math.round(29 * p) + '%', 150) + sub(940, '회사의 AI 전략을 방해한 적 있다', 1, C.text) + source(SRC_W, 1); };
M.genz = (t, d) => { const p = ease(seg(t, 0.3, d * 0.7));
  return `<g transform="translate(560,540)">${pctRing(0, 0, 200, 0.29 * p, C.grey)}${T(0, 30, '29%', 90, C.text, 900)}${T(0, 290, '전체 직원', 44, C.grey, 800)}</g>` +
    `<g transform="translate(1360,540)">${pctRing(0, 0, 200, 0.44 * p, C.coral)}${T(0, 30, Math.round(44 * p) + '%', 100, C.coral, 900)}${T(0, 290, 'Z세대', 50, C.text, 900)}</g>` + source(SRC_W, 1); };
M.forms = (t, d) => { const I = [['겉으로는 찬성, 일은 예전 방식대로', C.mus], ['허락 안 된 AI를 몰래 쓰기', C.sky], ['일부러 엉터리 결과 내기', C.coral]]; let g = '';
  I.forEach(([s, c], i) => { const a = out(seg(t, 0.3 + i * d * 0.25, 0.8 + i * d * 0.25)); g += `<g opacity="${a}" transform="translate(${(1 - a) * 60},0)">${kpanel(360, 300 + i * 170, 1200, 130)}<rect x="360" y="${300 + i * 170}" width="12" height="130" rx="6" fill="${c}"/>${T(440, 382 + i * 170, (i + 1) + '', 56, c, 900, 'start')}${T(520, 382 + i * 170, s, 50, C.text, 800, 'start')}</g>`; });
  return title('AI 사보타주의 모습', 1, 220) + g + source(SRC_G, 1); };
M.half = (t, d) => { const p = ease(seg(t, 0.4, d * 0.6));
  return T(960, 260, '2028년까지', 56, C.grey, 800) + `<g transform="translate(960,560)"><circle r="230" fill="#2C2C2E"/><path d="M0 0 L0 -230 A230 230 0 ${p > 0.5 ? 1 : 0} 1 ${230 * Math.sin(2 * Math.PI * 0.5 * p)} ${-230 * Math.cos(2 * Math.PI * 0.5 * p)} Z" fill="${C.coral}"/></g>` +
    T(1420, 540, '50%', 120, C.coral, 900, 'middle', clamp(p * 2)) + T(1420, 620, 'AI 투자 회수 실패', 40, C.text, 800, 'middle', clamp(p * 2)) + sub(900, '가트너 전망 · 직원 방해 때문', 1) + source(SRC_G, 1); };

// ===== 2장 =====
M.fear = (t, d) => { const p = ease(seg(t, d * 0.3, d * 0.6));
  return T(960, 230, '방해한 직원 10명 중', 50, C.grey, 800) + people(10, Math.round(3 * p), 330, 660, 140, 1.2, C.coral) + big(960, 860, '3명', 110) + sub(940, '"AI가 내 일자리를 가져갈까 봐"', 1, C.text) + source('자료: Fortune · WRITER 조사 (2026.4)', 1); };
M.info28 = (t, d) => { const p = ease(seg(t, 0.3, d * 0.55)); const q = out(seg(t, d * 0.6, d * 0.6 + 0.5));
  return `<g transform="translate(700,540)">${pctRing(0, 0, 220, 0.28 * p, C.sky)}${T(0, 34, Math.round(28 * p) + '%', 110, C.text, 900)}</g>` +
    T(1220, 470, 'AI를 이해할 만큼', 50, C.text, 800, 'start') + T(1220, 540, '충분히 설명을 들었다', 50, C.text, 800, 'start') + `<g opacity="${q}">${T(1220, 650, '→ 모르니까 더 불안', 46, C.coral, 900, 'start')}</g>` + source(SRC_G, 1); };
M.callcenter = (t, d) => { const a = out(seg(t, 0.2, 0.7)), b = out(seg(t, d * 0.4, d * 0.4 + 0.6)); const k = ease(seg(t, d * 0.6, d * 0.6 + 1));
  const doc = (x, lines, col) => `<g transform="translate(${x},520)">${kpanel(-200, -230, 400, 460)}${lines.map((w, i) => `<rect x="-150" y="${-170 + i * 60}" width="${w}" height="22" rx="11" fill="${col[i] || '#48484A'}"/>`).join('')}</g>`;
  return `<g opacity="${a}">${doc(560, [300, 260, 280, 200, 240, 160], [])}${T(560, 820, 'AI 요약', 44, C.text, 800)}</g>` +
    `<g opacity="${b}">${doc(560, [300, 260, 280, 200, 240, 160], [0, '#FF453A', 0, 0, '#FF453A', 0].map(x => x || null))}${T(560, 330, '하지도 않은 대화', 34, C.coral, 900)}</g>` +
    `<g opacity="${b}">${arrowR(800, 520, 1040, C.grey, 1, 8)}<g transform="translate(1340,520)">${kpanel(-220, -200, 440, 400)}${T(0, -60, '확인·수정', 52, C.text, 900)}${big(0, 110, '×' + (1 + k).toFixed(0), 140)}</g>${T(1340, 820, '일이 두 배로', 44, C.coral, 900)}</g>` + source(SRC_HK, 1); };
M.worry = (t, d) => { const p = ease(seg(t, 0.3, d * 0.6));
  return T(960, 240, '국내 공공기관 고객센터 직원 조사', 46, C.grey, 800) + `<rect x="360" y="480" width="1200" height="80" rx="40" fill="#2C2C2E"/><rect x="360" y="480" width="${1200 * 0.888 * p}" height="80" rx="40" fill="${C.coral}"/>` +
    big(960, 420, (88.8 * p).toFixed(1) + '%', 140) + sub(680, 'AI에 일자리를 뺏길까 걱정', 1, C.text) + source('자료: 사회공공연구원 보고서 · 한국경제 (2026.11.30)', 1); };

// ===== 3장 =====
M.exec69 = (t, d) => { const p = ease(seg(t, d * 0.3, d * 0.65));
  return T(960, 210, '임원 100명 중', 46, C.grey, 800) + dots(100, Math.round(69 * p), 560, 300, 20, 42, 14, C.mus) + big(960, 860, Math.round(69 * p) + '%', 150) + sub(940, 'AI 때문에 인원을 줄이는 중', 1, C.text) + source(SRC_W, 1); };
M.exec6077 = (t, d) => { const a = ease(seg(t, 0.3, 1.3)), b = ease(seg(t, d * 0.45, d * 0.45 + 1));
  return `${kpanel(240, 280, 680, 520, out(seg(t, 0.1, 0.5)))}<g transform="translate(580,540)">${pctRing(0, -20, 150, 0.6 * a, C.coral, 1, 28)}${T(0, 10, Math.round(60 * a) + '%', 80, C.text, 900)}${T(0, 220, '안 쓰는 직원 내보낼 계획', 38, C.text, 800)}</g>` +
    `${kpanel(1000, 280, 680, 520, out(seg(t, d * 0.4, d * 0.4 + 0.4)))}<g transform="translate(1340,540)" opacity="${clamp(b * 3)}">${pctRing(0, -20, 150, 0.77 * b, C.mus, 1, 28)}${T(0, 10, Math.round(77 * b) + '%', 80, C.text, 900)}${T(0, 220, '승진 대상에서 제외', 38, C.text, 800)}</g>` + source(SRC_W, 1); };
M.super = (t, d) => { const a = ease(seg(t, d * 0.3, d * 0.3 + 1.2)); const base = 800;
  return title('지난 1년, 승진과 연봉 인상을 함께 받을 확률', 1, 210) + `<rect x="${640 - 110}" y="${base - 140}" width="220" height="140" rx="16" fill="#48484A"/>${T(640, base + 60, 'AI 못 쓰는 직원', 38, C.grey, 800)}${T(640, base - 170, '1', 60, C.grey, 900)}` +
    `<rect x="${1280 - 110}" y="${base - 140 - 280 * a}" width="220" height="${140 + 280 * a}" rx="16" fill="${C.mus}"/>${T(1280, base + 60, 'AI 슈퍼 유저', 40, C.text, 900)}${big(1280, base - 170 - 280 * a, '약 ' + (1 + 2 * a).toFixed(0) + '배', 90, clamp(a * 2))}` + source('자료: Fortune · Workplace Intelligence (2026.4)', 1); };
M.hours = (t, d) => { const a = ease(seg(t, 0.4, d * 0.55)); const bar = (y, w, col, lab, v) => `<rect x="560" y="${y}" width="${w}" height="110" rx="20" fill="${col}"/>${T(530, y + 72, lab, 42, C.text, 800, 'end')}${T(580 + w, y + 74, v, 56, col, 900, 'start')}`;
  return title('일주일에 아끼는 시간', 1, 230) + bar(380, 900 * a, C.mus, '잘 쓰는 사람', '약 ' + Math.round(9 * a) + '시간') + bar(580, 200 * a, '#636366', '못 쓰는 사람', Math.round(2 * a) + '시간') + sub(860, '4.5배 차이', out(seg(t, d * 0.6, d * 0.6 + 0.4)), C.coral) + source(SRC_W, 1); };
M.split = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const g = 120 * ease(seg(t, d * 0.3, d * 0.3 + 1));
  return `<g opacity="${a}"><g transform="translate(${-g},0)"><path d="M960 300 L760 300 Q700 300 700 360 L700 720 Q700 780 760 780 L960 780 L920 640 L990 540 L930 420 Z" fill="#2C2C2E"/>${T(830, 560, '직원', 56, C.text, 900)}</g><g transform="translate(${g},0)"><path d="M960 300 L1160 300 Q1220 300 1220 360 L1220 720 Q1220 780 1160 780 L960 780 L920 640 L990 540 L930 420 Z" fill="#3A3A3C"/>${T(1090, 560, '회사', 56, C.text, 900)}</g></g>` +
    big(960, 940, '54%', 90, out(seg(t, d * 0.5, d * 0.5 + 0.4))) + T(1180, 930, '"AI가 회사를 갈라놓는다"', 36, C.grey, 800, 'start', out(seg(t, d * 0.55, d * 0.55 + 0.4))) + source(SRC_W, 1); };

// ===== 4장 =====
M.gap = (t, d) => { const p = ease(seg(t, 0.3, d * 0.8));
  const lineA = [[360, 780], [700, 650], [1040, 480], [1380, 300], [1560, 220]], lineB = [[360, 780], [700, 760], [1040, 730], [1380, 700], [1560, 690]];
  const pl = (L, col) => { const n = Math.max(2, Math.ceil(L.length * p)); return `<polyline points="${L.slice(0, n).map(q => q.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`; };
  return pl(lineA, C.mus) + pl(lineB, '#636366') + T(1590, 230, 'AI를 잘 쓰는 동료', 38, C.mus, 900, 'start', clamp(p * 2 - 1)) + T(1590, 700, '방해하는 나', 38, C.grey, 900, 'start', clamp(p * 2 - 1)) +
    `<g opacity="${clamp(p * 2 - 1)}"><line x1="1500" y1="250" x2="1500" y2="690" stroke="${C.coral}" stroke-width="5" stroke-dasharray="12 10"/>${chip(1260, 470, '벌어지는 격차', C.coral, 1, 1)}</g>` + T(960, 900, '방해해도 AI는 멈추지 않아요 · 늦어질 뿐', 40, C.text, 800, 'middle', out(seg(t, 0.4, 0.9))); };
M.notice = (t, d) => { const a = back(seg(t, 0.3, 0.9)); const b = out(seg(t, d * 0.5, d * 0.5 + 0.5));
  return `<g transform="translate(960,500) scale(${clamp(a)})">${kpanel(-440, -220, 880, 440)}${T(0, -120, '알림', 40, C.grey, 800)}${T(0, -20, 'AI 도입에 따라', 54, C.text, 800)}${T(0, 70, '12월까지만 근무', 76, C.coral, 900)}<rect x="-380" y="120" width="760" height="2" fill="#3A3A3C"/>${T(0, 180, 'IT 회사 개발자 사례', 36, C.grey, 700)}</g>` +
    sub(880, '이미 AI를 이유로 감원 통보를 받는 사람들', b, C.text) + source('자료: 오마이뉴스 (2026.12.1)', 1); };

// ===== 5장 =====
M.three = (t, d) => { const I = [['드러내 놓고 쓰기', C.sky], ['맡길 일과 판단할 일 나누기', C.mus], ['내 역할 변화 물어보기', '#30D158']]; let g = '';
  I.forEach(([s, c], i) => { const a = out(seg(t, 0.3 + i * 0.4, 0.8 + i * 0.4)); g += `<g opacity="${a}">${kpanel(360, 300 + i * 170, 1200, 130)}<circle cx="450" cy="${365 + i * 170}" r="40" fill="${c}"/>${T(450, 382 + i * 170, i + 1, 48, '#000', 900)}${T(530, 384 + i * 170, s, 52, C.text, 800, 'start')}</g>`; });
  return title('내 자리를 지키는 3가지', 1, 220) + g; };
M.t1 = (t, d) => { const a = out(seg(t, 0.2, 0.7)), b = out(seg(t, d * 0.5, d * 0.5 + 0.6));
  return chip(960, 200, '1 · 드러내 놓고 쓰기', C.sky, 1, 1.1) + `<g opacity="${a}">${kpanel(300, 320, 620, 460)}${T(610, 420, '회사가 허락한 AI', 46, C.text, 900)}${check(610, 580, 2, '#30D158', 1)}</g>` +
    `<g opacity="${b}">${kpanel(1000, 320, 620, 460)}${T(1310, 420, '몰래 쓰는 개인 AI', 46, C.text, 900)}<g transform="translate(1310,580)"><rect x="-90" y="-60" width="180" height="120" rx="14" fill="#3A3A3C"/>${T(0, 14, '회사 정보', 34, C.coral, 900)}</g>${cross(1440, 520, 1, C.coral, 1)}${T(1310, 730, '방해보다 더 위험할 수도', 34, C.coral, 800)}</g>` + source(SRC_G, 1); };
M.t2 = (t, d) => { const a = out(seg(t, 0.2, 0.7)), b = out(seg(t, d * 0.35, d * 0.35 + 0.6));
  return chip(960, 200, '2 · 맡길 일과 판단할 일 나누기', C.mus, 1, 1.1) + `<g opacity="${a}">${kpanel(300, 320, 620, 460)}${robot(610, 640, 0.9, 1, '#8E8E93')}${T(610, 720, 'AI: 초안 · 요약 · 반복', 40, C.text, 800)}</g>` +
    `<g opacity="${b}">${kpanel(1000, 320, 620, 460)}${person(1310, 640, 1, C.mus, 1)}${T(1310, 720, '나: 확인 · 판단 · 책임', 40, C.text, 800)}</g>` + arrowR(940, 550, 980, C.grey, b, 8); };
M.t3 = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.5, d * 0.85));
  return chip(960, 200, '3 · 내 역할 변화 물어보기', '#30D158', 1, 1.1, '#000') + `<g opacity="${a}">${kpanel(300, 320, 620, 460)}${T(610, 520, '"제 역할은', 54, C.text, 800)}${T(610, 600, '어떻게 바뀌나요?"', 54, C.text, 800)}</g>` +
    `${kpanel(1000, 320, 620, 460, out(seg(t, d * 0.45, d * 0.45 + 0.4)))}<g opacity="${clamp(p * 3)}">${T(1310, 420, 'AI 사용', 44, C.grey, 800)}${big(1310, 580, '최대 +' + Math.round(24 * p) + '%', 110)}${T(1310, 680, '역할 변화를 이해할 때', 36, C.text, 700)}</g>` + source(SRC_HK + ' · 가트너', 1); };
M.metal = (t, d) => { const a = out(seg(t, 0.2, 0.8)); const b = back(seg(t, d * 0.4, d * 0.4 + 0.6));
  return `<g opacity="${a}">${kpanel(460, 280, 1000, 420)}${T(960, 360, '11월 27일 · 금속 산업 노사 합의', 44, C.grey, 800)}<g transform="translate(960,520)"><rect x="-300" y="-60" width="240" height="120" rx="20" fill="#2C2C2E"/>${T(-180, 14, 'AI 도입 전', 36, C.text, 800)}${arrowR(-50, 0, 50, C.mus, 1, 8)}<rect x="60" y="-60" width="240" height="120" rx="20" fill="#2C2C2E"/>${T(180, 14, '알리고 협의', 36, C.mus, 900)}</g></g>` +
    `<g transform="translate(960,830) scale(${clamp(b)})">${chip(0, 0, '묻고 협의하는 게 새로운 기본', '#0A84FF', 1, 1.1)}</g>` + source(SRC_HK, 1); };

// ===== 마무리 =====
M.summary = (t, d) => { const a = out(seg(t, 0.2, 0.8)), b = out(seg(t, d * 0.45, d * 0.45 + 0.6));
  return `<g opacity="${a * (1 - b * 0.6)}">${T(960, 420, 'AI를 피하는 사람', 80, C.grey, 900)}</g>` + `<g opacity="${b}">${T(960, 560, '보다', 50, C.grey, 700)}${big(960, 720, 'AI를 부리는 사람', 120)}</g>`; };
M.end = (t, d) => { const a = out(seg(t, 0, 0.6)), e = back(seg(t, d - 4.6, d - 4.1));
  return `<g opacity="${a * (1 - seg(t, d - 4.8, d - 4.4))}">${T(960, 440, '방해 대신,', 72, C.text, 900)}${big(960, 580, '묻고 배우는 쪽으로', 100, out(seg(t, 0.8, 1.4)))}</g>` +
    `<g opacity="${clamp(e)}">${T(960, 250, '함께 보기 · AI 시대, 멸종하는 직업', 48, C.mus, 900)}<g transform="translate(960,500) scale(${clamp(e)})"><image href="related.jpg" x="-320" y="-180" width="640" height="360" preserveAspectRatio="xMidYMid slice"/><rect x="-320" y="-180" width="640" height="360" rx="8" fill="none" stroke="#fff" stroke-width="4"/></g>` +
    `<g transform="translate(960,800) scale(${clamp(e)})">${card(-180, -50, 360, 100, C.coral, 1, 50)}${T(0, 16, '구독하기', 46, '#fff', 900)}</g></g>`; };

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
  const bg = (x, y, txt, col, o, size = 150) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="900" fill="${col}" opacity="${o}">${txt}</text>`;
  window.AIO = (i, t, d) => {
    let g = imgScene('h' + i, t, d); const a = out(seg(t, 0.4, 1.0));
    if (i === 1) { const c = back(seg(t, d * 0.5, d * 0.5 + 0.5)); g += glass(1220, 150, 600, 330, a) + T(1520, 230, '회사 AI를 몰래 방해한 직원', 34, '#fff', 800, 'middle', a) + bg(1520, 400, '29%', '#FF5A5A', clamp(c)) + source(SRC_W, a); }
    if (i === 2) { const c = back(seg(t, d * 0.35, d * 0.35 + 0.5)); g += glass(1220, 150, 600, 330, a) + T(1520, 230, 'Z세대', 40, '#fff', 800, 'middle', a) + bg(1520, 400, '44%', '#FF5A5A', clamp(c)); }
    if (i === 3) { const c = back(seg(t, d * 0.5, d * 0.5 + 0.5)); g += glass(1220, 150, 600, 330, a) + T(1520, 230, '"AI 안 쓰면 내보낸다"는 임원', 34, '#fff', 800, 'middle', a) + bg(1520, 400, '60%', '#FFC23D', clamp(c)); }
    if (i === 4) { const c = back(seg(t, d * 0.4, d * 0.4 + 0.5)); g += chip(960, 190, 'AI를 거부하면, 내 자리는?', '#FF5A5A', clamp(c), clamp(c) * 1.15); }
    if (i === 5) { const items = [['AI 사보타주, 숫자로 보기', '#FF5A5A'], ['회사는 어떻게 보고 있나', '#4FC3F7'], ['내 자리를 지키는 3가지', '#FFC23D']]; g += glass(360, 250, 1200, 560, out(seg(t, d * 0.2, d * 0.2 + 0.5)));
      items.forEach(([s, c], k) => { const q = back(seg(t, d * 0.2 + k * 0.5, d * 0.2 + k * 0.5 + 0.45)); g += `<g transform="translate(${460 + (1 - q) * -60},${380 + k * 160})" opacity="${clamp(q)}"><circle r="50" fill="${c}"/><text y="20" text-anchor="middle" font-size="54" font-weight="900" fill="#fff">${k + 1}</text><text x="90" y="22" font-size="60" font-weight="800" fill="#fff">${s}</text></g>`; }); }
    return g;
  };
}
