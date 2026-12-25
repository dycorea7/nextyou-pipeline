cd /home/claude/taxi; cat head.js shots.js > film.js
python3 - <<'P'
t=open('film.js').read()+open('caps.json').read()+open('script.py').read()+'세는 법이 달랐다 팩트체크'
open('/tmp/ch.txt','w').write(''.join(sorted(set(t)|set(map(chr,range(32,127)))|set('−→·–“”'))))
P
for a in "Black kb" "Bold km" "Medium kr"; do set -- $a; pyftsubset fonts/full_$1.otf --text-file=/tmp/ch.txt --output-file=fonts/$2.otf; done
