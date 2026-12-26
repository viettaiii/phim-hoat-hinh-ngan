python3 - <<'PY'
import json
d=json.load(open('work/phrases.json'))
ph=[[a,b,t] for a,b,t,_ in d['phrases']]
open('work/shots.js','w').write('const TOTAL = %d, PHR = %s;\n'%(d['total'],json.dumps(ph,ensure_ascii=False))+open('work/body.js').read())
PY
python3 ~/.claude/skills/phim-hoat-hinh-ngan/kit2d/build.py . | tail -3
