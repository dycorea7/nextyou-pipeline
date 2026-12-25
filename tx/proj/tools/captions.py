import json,os,sys,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,R)
from caps_src import CAP
from script import L as S
TL=json.load(open(f'{R}/timeline.json'))['lines'];out=[]
norm=lambda s:re.sub(r"[\s'.,?!]|",'',s)
for s in S:
    i=s['id'];l=TL[i];c=CAP[i]
    a=norm(''.join(x.replace('*','') for x,_ in c));b=norm(s['sub'])
    if a!=b: print('DIFF',i,a,b)
    ts=[]
    for x,k in c:
        j=l['chars'].find(k); assert j>=0,(i,k); ts.append(l['t0']+l['ts'][j])
    ts[0]=min(ts[0],l['t0']+0.05); assert ts==sorted(ts),(i,ts)
    for n,(x,_) in enumerate(c):
        parts=[[p,m%2] for m,p in enumerate(x.split('*')) if p]
        out.append(dict(id=i,t0=round(ts[n]-0.04,3),t1=round((ts[n+1]-0.04) if n+1<len(c) else l['t1']+0.12,3),parts=parts))
json.dump(out,open(f'{R}/caps.json','w'),ensure_ascii=False);print(len(out),'caps', 'shortest',min(round(o['t1']-o['t0'],2) for o in out))
