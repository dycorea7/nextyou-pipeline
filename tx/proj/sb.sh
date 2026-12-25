cd /home/claude/taxi; bash build.sh; node --check film.js; T=$(python3 -c "
import json;L=json.load(open('timeline.json'))['lines']
print(' '.join(str(round(v['t0']+0.93*(v['t1']-v['t0']),2)) for v in L.values()))"); rm -rf stills/* sbf; mkdir sbf; python3 tools/still.py stills $T
python3 -c "
import glob,os;from compose import frame
for f in sorted(glob.glob('stills/*.jpg')): frame(float(os.path.basename(f)[:-4]),f,'sbf/'+os.path.basename(f))"
python3 tools/sheet.py storyboard.jpg 3 640 sbf/*.jpg; python3 tools/sheet.py /tmp/A.jpg 3 640 $(ls sbf/*.jpg | head -12); python3 tools/sheet.py /tmp/B.jpg 3 640 $(ls sbf/*.jpg | tail -14)
