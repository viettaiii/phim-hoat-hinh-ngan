import json
b=open('work/body.js',encoding='utf-8').read()
d=json.load(open('work/phrases.json',encoding='utf-8'))
head="const TOTAL = %d, PHR = %s;\n"%(d['total'],json.dumps([[p[0],p[1],p[2]] for p in d['phrases']],ensure_ascii=False))
head+='''let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const L = DTEXT.toLowerCase(), q = s.toLowerCase(), i = L.indexOf(q); if (i < 0) throw new Error('no anchor: ' + s); if (L.indexOf(q, i + 1) >= 0) throw new Error('dup anchor: ' + s); return DAT[i]; };
const SC = [];
const V = (anchor, fn) => SC.push({ a: anchor === null ? 0 : T(anchor) - 3, fn });
'''
open('work/shots.js','w',encoding='utf-8').write(head+b)
