# work/shots.js = TOTAL + phrase timings + work/scenes.js
import json
d = json.load(open('work/phrases.json'))
head = f"const TOTAL = {d['total']}, PHR = {json.dumps([p[:3] for p in d['phrases']], ensure_ascii=False)};\n"
open('work/shots.js', 'w').write(head + open('work/scenes.js').read())
