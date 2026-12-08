#!/usr/bin/env python3
# build.py N : subtitles + project files for chapter N (needs work/phrases.json, shots.js, cues.js).
import json, subprocess, shutil, sys, os
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
n = sys.argv[1]; d = f'{here}/chuong-{n}'
data = json.load(open(f'{d}/work/phrases.json'))
YEARS = {'một nghìn tám trăm ba mươi tám': '1838', 'một nghìn tám trăm ba mươi chín': '1839',
         'một nghìn tám trăm năm mươi chín': '1859', 'một nghìn tám trăm bảy mươi hai': '1872',
         'một nghìn chín trăm ba mươi hai': '1932', 'một nghìn sáu trăm năm mươi mốt': '1651',
         'một nghìn chín trăm tám mươi sáu': '1986'}
def years(t):
    for k, v in YEARS.items(): t = t.replace(k, v)
    return t
rows = []
for a, b, t, end in data['phrases']:
    t = years(t); w = t.split()
    p = rows[-1] if rows else None
    if p and not p[3] and len(p[2].split()) + len(w) <= 11:
        p[1], p[2], p[3] = b, p[2] + ' ' + t, end
        continue
    if len(w) > 11:
        cut = (len(w) + 1) // 2; m = a + round((b - a) * cut / len(w))
        rows += [[a, m - 1, ' '.join(w[:cut]), 0], [m, b, ' '.join(w[cut:]), end]]
    else:
        rows.append([a, b, t, end])
total = data['total']
spec = {'folder': f'14-cuoc-chien-ky-quac/chuong-{n}', 'total': total, 'stop': total, 'key': 1.0,
        'subs': [r[:3] for r in rows], 'cues': open(f'{d}/work/cues.js').read()}
json.dump(spec, open(f'{d}/work/spec.json', 'w'), ensure_ascii=False)
subprocess.run(['python3', os.path.expanduser('~/.claude/skills/phim-hoat-hinh-ngan/kit2d/mk.py'), f'{d}/work/spec.json', root], check=True)
open(f'{d}/web/film.js', 'w').write(open(f'{here}/chung.js').read() + open(f'{d}/work/shots.js').read())
print(len(rows), 'dòng phụ đề')
p = f'{d}/finish.sh'; s = open(p).read(); open(p, 'w').write(s.replace('limit=0.76', 'limit=0.71'))
