import json,re
d=json.load(open('work/phrases.json'))
L=' '.join(p[2] for p in d['phrases']).lower()
s=open('work/body.js',encoding='utf-8').read()
seen=set()
for m in re.finditer(r"\b(?:T|V|K|AF)\((?:f, )?'([^']+)'",s):
    a=m.group(1)
    if a in seen: continue
    seen.add(a); n=L.count(a.lower())
    if n!=1: print(n,a)
