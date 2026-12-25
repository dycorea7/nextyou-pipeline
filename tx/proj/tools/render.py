"""render.py [scene ids...]: film the canvas to out/seg/NN_id.mp4 (one file per scene, two workers), then join to out/video.mp4"""
import sys,os,subprocess,base64,json,multiprocessing as mp
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from still import serve
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));S=f'{R}/out/seg';os.makedirs(S,exist_ok=True)
def page(p):
    b=p.chromium.launch();g=b.new_page(viewport=dict(width=1920,height=1080));g.on('pageerror',lambda e:print('ERR',e,flush=True))
    g.goto(f'http://127.0.0.1:{serve()}/index.html');g.wait_for_function('window.READY===true',timeout=60000);return g
def work(q):
    with sync_playwright() as p:
        g=page(p)
        while True:
            j=q.get()
            if j is None:break
            n,i,a,b=j;out=f'{S}/{n:02d}_{i}.mp4';tmp=out[:-4]+'.tmp.mp4'
            f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-preset','fast','-crf','18','-g','60','-threads','1','-color_range','tv','-video_track_timescale','15360',tmp],stdin=subprocess.PIPE)
            for k in range(a,b): f.stdin.write(base64.b64decode(g.evaluate("async t=>{await prep(t);render(t);return document.getElementById('out').toDataURL('image/jpeg',.93).slice(23)}",k/30)))
            f.stdin.close();assert f.wait()==0;os.replace(tmp,out);print(i,b-a,flush=True)
if __name__=='__main__':
    with sync_playwright() as p:
        g=page(p);D=g.evaluate('DUR');SC=g.evaluate('SCN');json.dump(g.evaluate('EV'),open(f'{R}/out/ev.json','w'))
    N=round(D*30);c=lambda x:-int(-(x*30-1e-6)//1);J=[(n,s[0],c(s[1]),c(SC[n+1][1]) if n+1<len(SC) else N) for n,s in enumerate(SC)]
    only=sys.argv[1:];q=mp.Queue();[q.put(j) for j in sorted(J,key=lambda j:j[2]-j[3]) if not only or j[1] in only];[q.put(None) for _ in 'ab']
    W=[mp.Process(target=work,args=(q,)) for _ in 'ab'];[w.start() for w in W];[w.join() for w in W];assert all(w.exitcode==0 for w in W)
    open(f'{S}/l.txt','w').write(''.join(f"file '{n:02d}_{i}.mp4'\n" for n,i,_,_ in J));subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{S}/l.txt','-c','copy',f'{R}/out/video.mp4'],check=True);print('joined',N)
