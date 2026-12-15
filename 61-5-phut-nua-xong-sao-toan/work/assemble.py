# Prepends TOTAL and PHR (from phrases.json) to shots.js. Run after align.py.
import json,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
d=json.load(open('phrases.json',encoding='utf-8'))
s=open('shots.js',encoding='utf-8').read()
s=re.sub(r'^const TOTAL = .*\n','',s)
open('shots.js','w',encoding='utf-8').write('const TOTAL = %d, PHR = %s;\n'%(d['total'],json.dumps([p[:3] for p in d['phrases']],ensure_ascii=False))+s)
