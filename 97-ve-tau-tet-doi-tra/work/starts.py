import json,re
d=json.load(open('work/phrases.json'))['phrases']
txt='';at=[]
for p in d:
    if txt: txt+=' '; at.append(p[0])
    n=len(p[2])
    for i in range(n): at.append(round(p[0]+(p[1]-p[0])*i/n))
    txt+=p[2]
s=open('work/body.js',encoding='utf-8').read()
out=[]
for m in re.finditer(r"^V\((null|'([^']+)')",s,re.M):
    a=0 if m.group(1)=='null' else at[txt.lower().index(m.group(2).lower())]-3
    out.append(a)
import sys
off=int(sys.argv[1]) if len(sys.argv)>1 else 40
print(','.join(str(a+off) for a in out))
