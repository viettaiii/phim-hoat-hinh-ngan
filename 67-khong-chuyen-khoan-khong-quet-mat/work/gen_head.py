# Sets line 1 of work/shots.js (TOTAL, PHR) from work/phrases.json.
import json,os,re
d=os.path.dirname(os.path.abspath(__file__))
j=json.load(open(f'{d}/phrases.json'))
line='const TOTAL = %d, PHR = %s;'%(j['total'],json.dumps([[a,b,t] for a,b,t,_ in j['phrases']],ensure_ascii=False))
s=open(f'{d}/shots.js').read()
if s.startswith('const TOTAL'): s=s.split('\n',1)[1]
open(f'{d}/shots.js','w').write(line+'\n'+s)
