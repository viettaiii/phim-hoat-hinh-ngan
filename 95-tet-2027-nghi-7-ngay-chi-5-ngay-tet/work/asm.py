import json
d=json.load(open('work/phrases.json'))
line='const TOTAL = %d, PHR = %s;\n'%(d['total'],json.dumps([[p[0],p[1],p[2]] for p in d['phrases']],ensure_ascii=False))
body=open('work/head.js',encoding='utf-8').read()+open('work/part.js',encoding='utf-8').read()
open('work/body.js','w',encoding='utf-8').write(body)
open('work/shots.js','w',encoding='utf-8').write(line+body)
