"""Fill the black footage windows (WIN in head.js) -> out/video_ft.mp4; frame(t, jpg, out) does the same for a still."""
import json, os, subprocess, sys
H=os.path.dirname(os.path.abspath(__file__)); L=json.load(open(f'{H}/timeline.json'))['lines']; A=lambda i:L[i]['t0']-0.15
OV=[dict(src='nhtsa.ogv',ss=0.3,t0=A('tx18')+.3,t1=A('tx19'),r=[960,200,840,472],crop='1040:584:0:40'),
    dict(src='dusk.webm',ss=2,t0=A('tx20')+.3,t1=A('tx21'),r=[360,150,1200,675],crop='1600:900:0:180')]
def vf(o): x,y,w,h=o['r']; return f"crop={o['crop']},scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h}"
def frame(t,src,dst):
    o=next((o for o in OV if o['t0']<=t<o['t1']),None)
    if not o: subprocess.run(['cp',src,dst]); return
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ss',str(o['ss']+t-o['t0']),'-i',f"{H}/clips/{o['src']}",'-filter_complex',f"[1:v]{vf(o)},setpts=PTS-STARTPTS[f];[0:v][f]overlay={o['r'][0]}:{o['r'][1]}",'-frames:v','1','-q:v','2',dst],check=True)
if __name__=='__main__':
    cmd=['ffmpeg','-v','error','-y','-i',f'{H}/out/video.mp4'];fc=[];last='0:v'
    for i,o in enumerate(OV,1):
        cmd+=['-ss',str(o['ss']),'-t',str(o['t1']-o['t0']+.3),'-i',f"{H}/clips/{o['src']}"]
        fc.append(f"[{i}:v]{vf(o)},setpts=PTS-STARTPTS+{o['t0']:.3f}/TB,fps=30[f{i}]"); fc.append(f"[{last}][f{i}]overlay={o['r'][0]}:{o['r'][1]}:enable='between(t,{o['t0']:.3f},{o['t1']:.3f})':eof_action=pass[v{i}]"); last=f'v{i}'
    subprocess.run(cmd+['-filter_complex',';'.join(fc),'-map',f'[{last}]','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',f'{H}/out/video_ft.mp4'],check=True)
