import json
d=json.load(open('work/phrases.json',encoding='utf-8'))
open('work/shots.js','w',encoding='utf-8').write('const TOTAL = %d, PHR = %s;\n'%(d['total'],json.dumps([p[:3] for p in d['phrases']],ensure_ascii=False))+open('work/shots.head.js',encoding='utf-8').read())
