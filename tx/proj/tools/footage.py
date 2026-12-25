"""Cut each clip to numbered JPEG frames for the canvas: ft/<name>/00001.jpg + footage.json {name:{t0,t1,n}}."""
import json,os,subprocess,sys,shutil
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));T=json.load(open(f'{H}/timeline.json'));L=T['lines'];ids=list(L)
A=lambda i:0 if i=='tx01' else L[i]['t0']-(0.4 if i=='tx13' else 0.15)
def kw(i,s): return L[i]['t0']+L[i]['ts'][L[i]['chars'].index(s)]
nx=lambda i:A(ids[ids.index(i)+1])
P=kw('tx09','도로에')-0.15
# name, scene, clip, ss, t0, t1, size, crop
F=[('count','tx02','px139809.mp4',2),('desk','tx07','px273934.mp4',1),('street','tx09','px34989.mp4',6.5,None,P,(840,472)),('pothole','tx09','px119198.mp4',0.4,P,None,(840,472)),
 ('nurse','tx10','px143376.mp4',1),('docs','tx12','px251222.mp4',4),('dusk','tx13','dusk.webm',2,None,None,(1920,1080),'1600:900:0:180'),('la','tx15','px137951.mp4',0.5),
 ('freeway','tx17','px53125.mp4',1),('crash','tx18','nhtsa.ogv',0.05,None,None,(840,472),'1040:584:0:40'),('wheel','tx20','px133698.mp4',5,None,None,(1920,1080)),('taxi','tx21','px133712.mp4',1),
 ('money','tx22','px20857.mp4',2.5),('seoul','tx23','px218015.mp4',0.5,None,None,(1920,1080)),('gangnam','tx24','px134951.mp4',1,None,None,None,'1740:979:0:230')]
only=sys.argv[1:];J={}
for f in F:
    n,i,c,ss,a,b,sz,crop=(list(f)+[None]*4)[:8];a=A(i) if a is None else a;b=nx(i) if b is None else b;w,h=sz or (1600,900);k=int((b-a)*30)+3;J[n]=dict(t0=a,t1=b,n=k)
    if only and n not in only: continue
    shutil.rmtree(f'{H}/ft/{n}',ignore_errors=True);os.makedirs(f'{H}/ft/{n}')
    vf=(f'crop={crop},' if crop else '')+f'fps=30,scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h}'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(ss),'-i',f'{H}/clips/{c}','-vf',vf,'-frames:v',str(k),'-q:v','3',f'{H}/ft/{n}/%05d.jpg'])
    g=len(os.listdir(f'{H}/ft/{n}'));J[n]['n']=min(k,g);print(n,round(b-a,2),k,g,'SHORT' if g<k else '')
json.dump(J,open(f'{H}/footage.json','w'))
