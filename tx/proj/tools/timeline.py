import json,os,subprocess,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,R)
from script import L
EX={'tx01':.5,'tx02':.6,'tx04':.3,'tx05':.3,'tx08':1.0,'tx10':.3,'tx11':.2,'tx12':.6,'tx13':.5,'tx15':.3,'tx16':.5,'tx19':.5,'tx20':.4,'tx22':.6,'tx24':.6,'tx25':.8}
t=0.15;o={}
for l in L:
    i=l['id'];al=json.load(open(f'{R}/tts/{i}.json'))
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{R}/voice/{i}.mp3']))
    e=max(e for c,e in zip(al['characters'],al['character_end_times_seconds']) if c.strip())
    e=min(d,e+0.12)
    o[i]=dict(t0=round(t,3),t1=round(t+e,3),chars=''.join(al['characters']),ts=[round(x,3) for x in al['character_start_times_seconds']],vd=d)
    t+=e+0.22+EX.get(i,0)
json.dump(dict(dur=round(t+4.0,1),lines=o,clips=[]),open(f'{R}/timeline.json','w'),ensure_ascii=False);print('dur',round(t+4,1))
for k,v in o.items():
    assert len(v['chars'])==len(v['ts']),k
