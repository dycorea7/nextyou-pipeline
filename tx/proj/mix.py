"""Serious documentary score (D minor: low strings, heartbeat, sparse piano) + SFX from ev.json + voice -> out/final.mp4 at -14 LUFS."""
import json,subprocess,numpy as np,os
from scipy.signal import butter,sosfilt,fftconvolve
H=os.path.dirname(os.path.abspath(__file__));SR=48000;T=json.load(open(f'{H}/timeline.json'));L=T['lines'];D=T['dur'];N=int(D*SR);rng=np.random.default_rng(7)
E=json.load(open(f'{H}/out/ev.json'))
flt=lambda x,f,k:sosfilt(butter(2,f,k,fs=SR,output='sos'),x).astype(np.float32)
def add(b,x,t,g=1.):
    i=int(t*SR); 
    if i<0:x=x[-i:];i=0
    n=min(len(x),b.shape[-1]-i)
    if n>0:b[...,i:i+n]+=x[...,:n]*g
midi=lambda m:440*2**((m-69)/12)
music=np.zeros((2,N),np.float32)
def strings(ms,d,bright):   # detuned saws, slow bow, stereo spread
    n=int(d*SR);t=np.arange(n)/SR;o=np.zeros((2,n),np.float32)
    for j,m in enumerate(ms):
        for c in(0,1):
            for dt in(-.06,.05):
                f=midi(m+dt*(1.2 if c else .9));ph=2*np.pi*(f*t+.0025*f/5*np.sin(2*np.pi*(4.6+.3*j)*t+j))+rng.uniform(0,6)
                o[c]+=sum(np.sin(k*ph)/k for k in range(1,9)).astype(np.float32)*(.5 if j else .8)
    a=np.minimum(1,t/1.8)*np.minimum(1,(d-t)/2.2);return np.stack([flt(o[c],bright,'low') for c in(0,1)])*a.astype(np.float32)
def piano(m,g=1.):
    t=np.arange(int(4.5*SR))/SR;f=midi(m);x=sum(np.sin(2*np.pi*f*k*(1+.0004*k*k)*t)*np.exp(-t*(.9+.55*k))/k**1.3 for k in range(1,8));return (x*np.minimum(1,t/.004)*g).astype(np.float32)
CH=[(38,57,62,65),(34,53,58,62),(31,50,55,58),(33,52,57,61)]   # Dm Bb Gm A
bar=6.0;S=lambda i:L[i]['t0']
calm=[(0,S('tx03'),.75),(S('tx08')-.5,S('tx09'),.35),(S('tx13')-.6,S('tx14'),1.15),(S('tx20'),S('tx23'),.85),(S('tx25'),D,1.0)]
lvl=lambda t:next((g for a,b,g in calm if a<=t<b),.9)
i=0;t=0.
while t<D:
    ms=CH[i%4];add(music,strings(ms,bar+2.2,420+260*min(1,t/D)),t-.2,.055*lvl(t+1))
    for k,(b,m) in enumerate([(0,ms[2]+12),(1.5,ms[3]+12),(3.75,ms[1]+12)] if i%2==0 else [(0.75,ms[3]+12),(3,ms[2]+12)]):
        p=piano(m,.10*lvl(t));add(music,np.stack([p*(.9-.25*(k%2)),p*(.65+.25*(k%2))]),t+b)
    i+=1;t+=bar
def hit(f0,f1,d,dec): t=np.arange(int(d*SR))/SR;f=f1+(f0-f1)*np.exp(-t*28);return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*dec)*np.minimum(1,t/.004)).astype(np.float32)
hb=hit(85,44,.5,11);tk=flt(rng.normal(size=2400).astype(np.float32)*np.exp(-np.arange(2400)/260),5200,'high')
quiet=[(S('tx08')-.4,S('tx08')+2.6),(S('tx13')-.9,S('tx13')),(L['tx26']['t1']+.3,D)]
Q=lambda t:any(a<=t<b for a,b in quiet)
t=1.5
while t<D-3:
    if not Q(t):add(music,hb,t,.30);add(music,hb,t+.27,.19)
    t+=1.5
t=S('tx03')
while t<S('tx20')-1:
    if not Q(t):add(music,np.stack([tk*.8,tk*.5]),t,.035)
    t+=.375
ir=rng.normal(size=(2,int(2.6*SR))).astype(np.float32)*np.exp(-np.arange(int(2.6*SR))/(.62*SR)).astype(np.float32);ir=np.stack([flt(flt(c,3800,'low'),180,'high') for c in ir]);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
music+=np.stack([fftconvolve(music[c],ir[c])[:N] for c in(0,1)]).astype(np.float32)*.32
fx=np.zeros((2,N),np.float32)
def whoosh(d=.5): n=int(d*SR);x=rng.normal(size=n).astype(np.float32);e=np.sin(np.pi*np.linspace(0,1,n)**.6)**2;return flt(flt(x,2600,'low'),350,'high')*e.astype(np.float32)
boom=hit(70,30,2.6,1.9);boom[:SR]+=.3*hit(150,48,1,6);stampx=hit(170,58,.45,13)+flt(rng.normal(size=int(.45*SR)).astype(np.float32),2200,'low')*np.exp(-np.arange(int(.45*SR))/900).astype(np.float32)*.5
pop=hit(520,300,.12,42)
last={}
for e in E:
    k,t=e['type'],e['t']
    if k=='voice' or t-last.get(k,-9)<.12:continue
    last[k]=t
    if k=='whoosh':add(fx,np.stack([whoosh()]*2),t-.18,.16)
    elif k=='stamp':add(fx,stampx,t,.30)
    elif k=='pop':add(fx,pop,t,.13)
    elif k=='boom':add(fx,boom,t,.55)
    elif k=='tick':add(fx,tk,t,.25)
    elif k=='roll':
        for j in range(int((e.get('d')or.6)/.045)):add(fx,tk,t+j*.045,.045)
add(fx,boom,L['tx08']['t0']+L['tx08']['ts'][L['tx08']['chars'].index('둘이')],.5)
voice=np.zeros(N,np.float32)
for i in L:
    p=subprocess.run(['ffmpeg','-v','error','-i',f'{H}/voice/{i}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout;x=np.frombuffer(p,np.float32);x=flt(x,75,'high');r=np.sqrt((x[np.abs(x)>.02]**2).mean());add(voice,x*(.13/r),L[i]['t0'])
env=np.convolve(np.abs(voice[::480]),np.ones(30)/30,'same');duck=np.interp(np.arange(N)/480,np.arange(len(env)),1-.5*np.clip(env/.05,0,1)).astype(np.float32)
fade=np.interp(np.arange(N)/SR,[0,.6,D-2.6,D-.1],[0,1,1,0]).astype(np.float32)
mg=.05/np.sqrt((music**2).mean());M=music*mg*duck*fade
vs=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);sp=np.abs(voice)>.02
mix=np.stack([voice]*2)+M+fx*.55*np.interp(np.arange(N)/480,np.arange(len(env)),1-.3*np.clip(env/.05,0,1)).astype(np.float32)
print('voice',vs(voice[sp]),'music under speech',vs(M[:,sp]))
mix=np.tanh(mix*1.1)/1.1;mix.T.astype(np.float32).tofile('/tmp/mix.f32')
base=['ffmpeg','-v','info','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','/tmp/mix.f32']
r=subprocess.run(base+['-af','loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;m=json.loads(r[r.rindex('{'):r.rindex('}')+1])
subprocess.run(base+['-af',f"loudnorm=I=-14:TP=-1.5:LRA=9:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true",'-ar','48000','-c:a','aac','-b:a','256k',f'{H}/out/a.m4a'],capture_output=True,check=True)
if os.path.exists(f'{H}/out/video.mp4'):subprocess.run(['ffmpeg','-v','error','-y','-i',f'{H}/out/video.mp4','-i',f'{H}/out/a.m4a','-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',f'{H}/out/final.mp4'],check=True)
