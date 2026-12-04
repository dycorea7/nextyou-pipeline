"""Split each narration line into caption-bar chunks (<= 24 chars) timed across the line -> caps.json"""
import json, re, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
TL = json.load(open(os.path.join(ROOT, 'timeline.json')))
KW = ['12단계', '술', '도박', '챗GPT', '클로드', '중독', 'ITAA', '100번', '30번', '10개', '80개국', 'AI의 새 물결', '8시간', '몇 시간씩', '마약상', '절친', '지치지 않고', '내 편', '바로', '슬롯머신', '4,000만', '1,000명', '4주', '외로움', '의존', '문제적 사용', '0.15%', '120만 명', '공식 진단명', '게임 이용 장애', '가장 중요한 것', '신호', '몇 시간', '한도', '몰아서', '불안', '죄책감', '멈춰', '선을 그어요', '안 할 것', '조심할 것', '대신 할 것', '침대', '사람에게 먼저', '산책', '16개월', '좋은 도구', '친구의 자리', '진짜 사람', '잘 자', '정서적 애착']
def chunks(s, n=26):
    s = s.strip()
    if len(s) <= n: return [s]
    mid = len(s) / 2
    pts = [(m.start() + 1, s[m.start() - 1] in ',.?!') for m in re.finditer(r'\s', s)]
    k = min(pts, key=lambda p: abs(p[0] - mid) - (8 if s[p[0] - 2] in '.?!' else 4 if p[1] else 0))[0]
    return chunks(s[:k], n) + chunks(s[k:], n)
def split_kw(c):
    segs = [[c, 0]]
    for k in sorted(KW, key=len, reverse=True):
        new = []
        for s, h in segs:
            if h or k not in s: new.append([s, h]); continue
            a, b = s.split(k, 1); 
            if a: new.append([a, 0])
            new.append([k, 1])
            if b: new.append([b, 0])
        segs = new
    return segs
caps = []
for id_, l in TL['lines'].items():
    cs = chunks(l['sub'].replace('"', '').replace("'", ''))
    tot = sum(len(c) for c in cs); t = l['t0']; d = l['t1'] - l['t0']
    for i, c in enumerate(cs):
        dt = d * len(c) / tot
        caps.append({'id': id_, 't0': round(t, 3), 't1': round(t + dt, 3), 'parts': split_kw(c)})
        t += dt
# hold each caption until the next one (or +0.6 s), at least 1.8 s on screen
for i, c in enumerate(caps):
    nxt = caps[i + 1]['t0'] if i + 1 < len(caps) else c['t1'] + 1.0
    c['t1'] = round(min(max(c['t1'] + 0.6, c['t0'] + 1.8), nxt - 0.05) if nxt - c['t0'] > 1.0 else nxt - 0.05, 3)
json.dump(caps, open(os.path.join(ROOT, 'caps.json'), 'w'), ensure_ascii=False)
print(len(caps)); [print(c['t0'], c['t1'], ''.join(p[0] for p in c['parts'])) for c in caps[:8]]
