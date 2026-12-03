// AI 시대, 10년 뒤 몸값 — channel theme
const SRC_WEF = '자료: 세계경제포럼 「미래 일자리 보고서 2025」';
const SRC_PWC = '자료: PwC 「2026 글로벌 AI 일자리 바로미터」 (2026.6)';
const SRC_AC = '자료: 대런 아세모글루 인터뷰 · Calcalist (2026.4.26)';
function panel(x, y, w, h, o = 1, stroke) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="#141C2E" stroke="${stroke || '#24304A'}" stroke-width="2" opacity="${o}"/>`; }
function bigN(x, y, txt, size, col, o = 1) { return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="900" fill="${col || C.mus}" opacity="${o}" letter-spacing="-3">${esc(txt)}</text>`; }
function sub(y, txt, o = 1, col) { return T(960, y, txt, 44, col || C.grey, 700, 'middle', o); }
function rowList(items, y0, gap, t, d, start = 0.3, step = 0.35, num = true) {
  let g = '';
  items.forEach(([s, c], i) => { const a = out(seg(t, start + i * step, start + 0.5 + i * step)); const y = y0 + i * gap;
    g += `<g opacity="${a}" transform="translate(${(1 - a) * 60},0)">${panel(380, y, 1160, gap - 26)}<rect x="380" y="${y}" width="12" height="${gap - 26}" rx="6" fill="${c}"/>` +
      (num ? T(450, y + (gap - 26) / 2 + 20, String(i + 1), 54, c, 900) : '') + T(520, y + (gap - 26) / 2 + 18, s, 48, C.text, 800, 'start') + `</g>`; });
  return g;
}

// ===== 1장 =====
M.wef_top5 = (t, d) => { const I = [['빅데이터 전문가', C.mus], ['핀테크 엔지니어', C.teal], ['AI·머신러닝 전문가', C.teal], ['소프트웨어·앱 개발자', C.teal], ['보안 관리 전문가', C.teal]];
  return title('2030년까지 가장 빠르게 늘어날 직업', 1, 190) + rowList(I, 250, 136, t, d, 0.4, d * 0.13) + source(SRC_WEF, 1); };
M.wef_down = (t, d) => { const I = [['계산원·매표원', C.coral], ['행정 비서', C.coral], ['인쇄 노동자', C.coral], ['회계사·감사인', C.coral]];
  return title('빠르게 줄어드는 직업', 1, 200) + rowList(I, 270, 150, t, d, 0.3, d * 0.16) + source(SRC_WEF, 1); };
M.two_track = (t, d) => { const a = out(seg(t, 0.2, 0.7)), p = ease(seg(t, d * 0.45, d * 0.8));
  return T(960, 190, 'AI를 써서 판단하는 전문가형 일자리', 52, C.text, 900, 'middle', a) + T(960, 250, '예) 영상의학 전문의 · 채용 담당자', 36, C.grey, 700, 'middle', a) +
    `${panel(300, 320, 620, 500, out(seg(t, d * 0.3, d * 0.3 + 0.4)))}${T(610, 420, '일자리 증가 속도', 44, C.grey, 800)}${bigN(610, 640, Math.max(1, (1 + p)).toFixed(0) + '배', 200, C.mus, clamp(p * 3))}${T(610, 760, '더 빠르게', 40, C.text, 800, 'middle', clamp(p * 3))}` +
    `${panel(1000, 320, 620, 500, out(seg(t, d * 0.4, d * 0.4 + 0.4)))}${T(1310, 420, '연봉 상승 속도', 44, C.grey, 800)}${bigN(1310, 640, '+' + Math.round(42 * p) + '%', 180, C.mus, clamp(p * 3))}${T(1310, 760, '더 빠르게', 40, C.text, 800, 'middle', clamp(p * 3))}` + source(SRC_PWC, 1); };
M.democratized = (t, d) => { const a = out(seg(t, 0.2, 0.8)); const b = out(seg(t, d * 0.4, d * 0.4 + 0.6));
  let ppl = ''; for (let i = 0; i < 7; i++) ppl += person(480 + i * 160, 720, 0.9, i === 3 ? C.mus : '#3A4660', a);
  return `<g opacity="${a}">${robot(960, 430, 0.7, 1, C.sky)}</g>` + ppl + T(960, 860, 'AI 덕분에 누구나 할 수 있게 된 일', 48, C.text, 900, 'middle', a) + chip(960, 950, '몸값이 오르기 어려워요', C.coral, b, 1) + source(SRC_PWC, 1); };

// ===== 2장 =====
M.skills39 = (t, d) => { const p = ease(seg(t, d * 0.35, d * 0.8)); const L = 2 * Math.PI * 220;
  return T(960, 190, '2030년까지 직장인 핵심 기술', 52, C.text, 900) +
    `<g transform="translate(960,560)"><circle r="220" fill="none" stroke="#24304A" stroke-width="46"/><circle r="220" fill="none" stroke="${C.mus}" stroke-width="46" stroke-linecap="round" stroke-dasharray="${L * 0.39 * p} ${L}" transform="rotate(-90)"/>${bigN(0, 40, Math.round(39 * p) + '%', 140)}</g>` +
    sub(880, '가 바뀔 전망', 1, C.text) + source(SRC_WEF, 1); };
M.skills_tech = (t, d) => { const I = [['AI와 빅데이터', C.mus], ['네트워크·사이버 보안', C.teal], ['기술 활용 능력', C.teal]];
  return title('가장 빠르게 중요해지는 기술', 1, 210) + rowList(I, 300, 170, t, d, 0.3, d * 0.2) + source(SRC_WEF, 1); };
M.skills_human = (t, d) => { const I = [['창의적 사고', C.mus], ['회복력·유연성', C.teal], ['호기심·평생 학습', '#B388FF']];
  return title('함께 오르는 사람의 역량', 1, 210) + rowList(I, 300, 170, t, d, 0.3, d * 0.2) + source(SRC_WEF, 1); };
M.seven = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const p = ease(seg(t, d * 0.4, d * 0.75));
  const bar = (x, h, col, lab) => `<rect x="${x - 110}" y="${780 - h}" width="220" height="${h}" rx="16" fill="${col}"/>${T(x, 840, lab, 38, C.text, 800)}`;
  return T(960, 190, '고급 인간 역량(리더십·창의성 등)을 요구할 가능성', 46, C.text, 900, 'middle', a) + bar(700, 60, '#3A4660', 'AI 노출 낮은 신입 일자리') + bar(1220, 60 + 360 * p, C.mus, 'AI 노출 높은 신입 일자리') +
    bigN(1220, 680 - 360 * p, Math.max(1, Math.round(7 * p)) + '배', 110, C.mus, clamp(p * 3)) + source(SRC_PWC, 1); };

// ===== 3장 =====
M.acemoglu = (t, d) => { const a = out(seg(t, 0.2, 0.7)); const I = ['불평등을 키우고', '의미 있는 일자리를 줄인다'];
  let g = ''; I.forEach((s, i) => { const b = out(seg(t, d * 0.4 + i * 0.6, d * 0.4 + i * 0.6 + 0.5)); g += `<g opacity="${b}">${T(960, 600 + i * 110, s, 64, i ? C.coral : C.text, 900)}</g>`; });
  return `<g opacity="${a}">${chip(960, 230, '2024 노벨 경제학상', '#3D6FD8', 1, 1)}${T(960, 360, '대런 아세모글루', 72, C.text, 900)}${T(960, 440, 'MIT 경제학 교수', 38, C.grey, 700)}</g>` +
    T(960, 530, '"지금 방향의 AI는"', 44, C.grey, 800, 'middle', out(seg(t, d * 0.3, d * 0.3 + 0.4))) + g + source(SRC_AC + ' · 요약 번역', 1); };
M.quality = (t, d) => { const a = out(seg(t, 0.2, 0.7)), b = out(seg(t, d * 0.45, d * 0.45 + 0.6));
  return `<g opacity="${a}">${panel(300, 300, 620, 420)}${T(610, 400, '대량 실업', 56, C.text, 900)}${cross(610, 560, 1.4, C.grey, 1)}${T(610, 680, '가까운 미래엔 아니다', 36, C.grey, 700)}</g>` +
    `<g opacity="${b}">${panel(1000, 300, 620, 420, 1, C.coral)}${T(1310, 400, '진짜 문제', 56, C.coral, 900)}${T(1310, 540, '일의 질', 64, C.text, 900)}${T(1310, 630, '그리고 격차', 64, C.text, 900)}</g>` + source(SRC_AC, 1); };
M.gap163 = (t, d) => { const p = ease(seg(t, d * 0.3, d * 0.75));
  return T(960, 200, 'AI 활용도 상위 20% 기업 · 2018년 대비 생산성', 46, C.text, 900) +
    `<rect x="360" y="470" width="1200" height="90" rx="45" fill="#1A2338"/><rect x="360" y="470" width="${1200 * p}" height="90" rx="45" fill="${C.mus}"/>` +
    bigN(960, 420, '+' + Math.round(163 * p) + '%', 150) + chip(960, 720, '잘 쓰는 쪽으로 성과가 몰린다', C.coral, out(seg(t, d * 0.7, d * 0.7 + 0.4)), 1) + source(SRC_PWC, 1); };
M.ladder = (t, d) => { const a = out(seg(t, 0.2, 0.7)); let g = '';
  for (let i = 0; i < 6; i++) { const gone = i < 3 ? ease(seg(t, d * 0.35 + i * 0.4, d * 0.35 + i * 0.4 + 0.5)) : 0; g += `<rect x="760" y="${800 - i * 100}" width="400" height="18" rx="9" fill="${i < 3 ? C.coral : C.sky}" opacity="${a * (1 - gone * 0.85)}" transform="translate(0,${gone * 40})"/>`; }
  return `<g opacity="${a}"><rect x="740" y="250" width="22" height="600" rx="11" fill="#3A4660"/><rect x="1158" y="250" width="22" height="600" rx="11" fill="#3A4660"/></g>` + g +
    T(1260, 780, '신입이 배우던 반복 업무', 38, C.coral, 800, 'start', out(seg(t, d * 0.4, d * 0.4 + 0.4))) + T(660, 360, '경력', 40, C.grey, 800, 'end', a) + T(660, 800, '신입', 40, C.grey, 800, 'end', a) +
    T(960, 960, '"AI가 예전에 도제 수업 역할을 하던 반복 업무를 없애고 있다"', 34, C.text, 700, 'middle', out(seg(t, d * 0.6, d * 0.6 + 0.5))) + source(SRC_PWC + ' · 피트 브라운', 1); };
M.jobs69 = (t, d) => { const p = ease(seg(t, d * 0.25, d * 0.6)); const base = 820;
  const bar = (x, h, col, lab, v) => `<rect x="${x - 130}" y="${base - h}" width="260" height="${h}" rx="18" fill="${col}"/>${T(x, base + 60, lab, 40, C.text, 800)}${bigN(x, base - h - 30, v, 90, col)}`;
  return title('일자리 증가율', 1, 200) + bar(700, 400 * p, C.mus, 'AI 기술 요구 일자리', '+' + Math.round(69 * p) + '%') + bar(1220, 400 * 0.09 / 0.69 * p, '#3A4660', '전체 일자리', '+' + Math.round(9 * p) + '%') +
    chip(960, 970, '기회가 한쪽으로 쏠린다', C.coral, out(seg(t, d * 0.7, d * 0.7 + 0.4)), 1) + source(SRC_PWC, 1); };

// ===== 4장 =====
M.prep3 = (t, d) => { const I = [['내 분야의 AI 최고 사용자', C.mus], ['판단 · 설득 · 책임', C.teal], ['배우는 속도 지키기', '#B388FF']];
  return title('10년 뒤 몸값을 올리는 3가지', 1, 210) + rowList(I, 300, 170, t, d, 0.4, 0.45); };
M.p1 = (t, d) => { const a = out(seg(t, 0.2, 0.7)), b = out(seg(t, d * 0.45, d * 0.45 + 0.5));
  return chip(960, 190, '1 · 내 분야의 AI 최고 사용자', C.mus, 1, 1.05) + `<g opacity="${a}">${panel(300, 300, 620, 480)}${T(610, 400, 'AI 전문가', 52, C.grey, 900)}${cross(610, 560, 1.3, C.coral, 1)}${T(610, 720, '될 필요 없어요', 38, C.grey, 700)}</g>` +
    `<g opacity="${b}">${panel(1000, 300, 620, 480, 1, C.mus)}${T(1310, 400, '내 일 + AI', 56, C.mus, 900)}${check(1310, 560, 1.6, C.teal, 1)}${T(1310, 720, '붙이는 사람', 38, C.text, 800)}</g>`; };
M.p2 = (t, d) => { const I = [['판단', '무엇이 맞는지 고르기'], ['설득', '사람을 움직이기'], ['책임', '결과를 지기']]; let g = '';
  I.forEach(([k, s], i) => { const a = back(seg(t, 0.3 + i * 0.45, 0.8 + i * 0.45)); g += `<g transform="translate(${520 + i * 440},560) scale(${clamp(a)})"><circle r="150" fill="#141C2E" stroke="${C.teal}" stroke-width="6"/>${T(0, 20, k, 72, C.text, 900)}${T(0, 230, s, 36, C.grey, 700)}</g>`; });
  return chip(960, 190, '2 · AI가 대신하기 어려운 역량', C.teal, 1, 1.05) + g + T(960, 960, '신입에게도 리더급 역량을 요구하는 시대', 38, C.mus, 800, 'middle', out(seg(t, d * 0.65, d * 0.65 + 0.4))) + source(SRC_PWC, 1); };
M.p3 = (t, d) => { const p = ease(seg(t, d * 0.3, d * 0.7)); const L = 2 * Math.PI * 180;
  return chip(960, 190, '3 · 배우는 속도 지키기', '#7C4DFF', 1, 1.05) +
    `<g transform="translate(700,580)"><circle r="180" fill="none" stroke="#24304A" stroke-width="40"/><circle r="180" fill="none" stroke="#B388FF" stroke-width="40" stroke-linecap="round" stroke-dasharray="${L * 0.39 * p} ${L}" transform="rotate(-90)"/>${bigN(0, 40, '39%', 110, '#B388FF')}</g>` +
    T(1000, 520, '5년 안에 바뀌는', 52, C.text, 800, 'start') + T(1000, 600, '핵심 기술', 52, C.text, 800, 'start') + T(1000, 700, '→ 한 번 배운 걸로는 부족', 42, C.coral, 900, 'start', out(seg(t, d * 0.6, d * 0.6 + 0.4))) + source(SRC_WEF, 1); };

// ===== 마무리 =====
M.summary = (t, d) => { const a = out(seg(t, 0.2, 0.8)), b = out(seg(t, d * 0.45, d * 0.45 + 0.6));
  return `<g opacity="${a * (1 - b * 0.6)}">${T(960, 420, 'AI를 피하는 사람', 80, C.grey, 900)}</g>` + `<g opacity="${b}">${T(960, 560, '보다', 50, C.grey, 700)}${bigN(960, 720, 'AI를 부리는 사람', 120)}</g>`; };
M.end = (t, d) => { const a = out(seg(t, 0, 0.6)), e = back(seg(t, d - 4.6, d - 4.1));
  return `<g opacity="${a * (1 - seg(t, d - 4.8, d - 4.4))}">${T(960, 440, '10년 뒤 몸값은', 72, C.text, 900)}${bigN(960, 580, '지금 쓰는 방식이 정해요', 96, C.mus, out(seg(t, 0.8, 1.4)))}</g>` +
    `<g opacity="${clamp(e)}">${T(960, 250, '함께 보기 · AI 안 쓰고 버티면 내 자리는 안전할까?', 46, C.mus, 900)}<g transform="translate(960,500) scale(${clamp(e)})"><image href="related.jpg" x="-320" y="-180" width="640" height="360" preserveAspectRatio="xMidYMid slice"/><rect x="-320" y="-180" width="640" height="360" rx="8" fill="none" stroke="#fff" stroke-width="4"/></g>` +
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
    if (i === 1) { const c = back(seg(t, d * 0.5, d * 0.5 + 0.5)); g += glass(1220, 150, 600, 330, a) + T(1520, 230, 'AI 기술 요구 직무의 연봉', 36, '#fff', 800, 'middle', a) + bg(1520, 400, '+62%', '#FFC23D', clamp(c)) + source(SRC_PWC, a); }
    if (i === 2) { const c = back(seg(t, d * 0.3, d * 0.3 + 0.5)); g += chip(960, 190, '1년 새 격차가 더 커졌어요', '#FF5A5A', clamp(c), clamp(c) * 1.15); }
    if (i === 3) { const c = back(seg(t, d * 0.45, d * 0.45 + 0.5)); g += glass(1220, 150, 600, 330, a) + T(1520, 240, '노벨 경제학상 수상자', 38, '#fff', 800, 'middle', a) + T(1520, 340, '진짜 위험은', 52, '#fff', 900, 'middle', clamp(c)) + T(1520, 420, '실업이 아니다?', 52, '#FF5A5A', 900, 'middle', clamp(c)); }
    if (i === 4) { const c = back(seg(t, d * 0.3, d * 0.3 + 0.5)); g += chip(960, 190, '10년 뒤, 어느 쪽에 설까?', '#3D6FD8', clamp(c), clamp(c) * 1.15); }
    if (i === 5) { const items = [['귀해지는 직업', '#FFC23D'], ['오르는 역량', '#4FC3F7'], ['AI가 가져올 위험', '#FF5A5A'], ['10년 뒤를 위한 준비', '#B388FF']]; g += glass(360, 220, 1200, 640, out(seg(t, d * 0.15, d * 0.15 + 0.5)));
      items.forEach(([s, c], k) => { const q = back(seg(t, d * 0.15 + k * 0.4, d * 0.15 + k * 0.4 + 0.45)); g += `<g transform="translate(${460 + (1 - q) * -60},${330 + k * 140})" opacity="${clamp(q)}"><circle r="46" fill="${c}"/><text y="18" text-anchor="middle" font-size="50" font-weight="900" fill="#fff">${k + 1}</text><text x="86" y="20" font-size="56" font-weight="800" fill="#fff">${s}</text></g>`; }); }
    return g;
  };
}
