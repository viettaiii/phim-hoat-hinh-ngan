#!/usr/bin/env python3
# Subtitles + project files from work/phrases.json, shots.js and cues.js.
import json, os, subprocess
d = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(d)
data = json.load(open(f'{d}/work/phrases.json'))
NUMBERS = {'hai tiếng bốn mươi phút': '2 tiếng 40 phút', 'sáu mươi lăm': '65', 'ba mươi': '30', 'không độ': '0 độ'}
rows = []
for a, b, t, end in data['phrases']:
    for k, v in NUMBERS.items(): t = t.replace(k, v)
    p = rows[-1] if rows else None
    if p and not p[3] and len(p[2].split()) + len(t.split()) <= 11:
        p[1], p[2], p[3] = b, p[2] + ' ' + t, end
    else:
        rows.append([a, b, t, end])
spec = {'folder': os.path.basename(d), 'total': data['total'], 'stop': 1038, 'key': 1.0,
        'subs': [r[:3] for r in rows], 'cues': open(f'{d}/work/cues.js').read()}
json.dump(spec, open(f'{d}/work/spec.json', 'w'), ensure_ascii=False)
subprocess.run(['python3', os.path.expanduser('~/.claude/skills/phim-hoat-hinh-ngan/kit2d/mk.py'), f'{d}/work/spec.json', root], check=True)
shared = open(f'{root}/14-cuoc-chien-ky-quac/chung.js').read()
open(f'{d}/web/film.js', 'w').write(shared + open(f'{d}/work/shots.js').read())
p = f'{d}/finish.sh'; s = open(p).read(); open(p, 'w').write(s.replace('limit=0.76', 'limit=0.71'))
print(len(rows), 'dòng phụ đề')
