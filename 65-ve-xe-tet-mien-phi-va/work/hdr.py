import json,re
d=json.load(open('work/phrases.json',encoding='utf-8'))
h='const TOTAL = %d, PHR = %s;\n'%(d['total'],json.dumps([p[:3] for p in d['phrases']],ensure_ascii=False))
s=open('work/shots.js',encoding='utf-8').read()
if s.startswith('const TOTAL'): s=s.split('\n',1)[1]
open('work/shots.js','w',encoding='utf-8').write(h+s)
