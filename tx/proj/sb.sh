cd /home/claude/taxi; bash build.sh; node --check film.js; T=$(python3 -c "
import json;L=json.load(open('timeline.json'))['lines']
print(' '.join(str(round(v['t0']+0.93*(v['t1']-v['t0']),2)) for v in L.values()))"); rm -rf stills/*; python3 tools/still.py stills $T
python3 tools/sheet.py storyboard.jpg 3 640 stills/*.jpg; python3 tools/sheet.py /tmp/A.jpg 3 640 $(ls stills/*.jpg | head -12); python3 tools/sheet.py /tmp/B.jpg 3 640 $(ls stills/*.jpg | tail -14)
