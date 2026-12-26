import json
b=open('work/body.js',encoding='utf-8').read()
b=b.replace("arrowTo(","ZARROW(").replace(" ring(f,"," ZRING(f,").replace("bar(540, 1010","ZBAR(540, 1010").replace("  ZRINGS(540, 560, .0);\n","").replace(" ZSHIELD(700, 760 + 0, 0, '#000', false);","")
b=b.replace("ring(f, a, a + 60, 0, 0, 40)","ZRING(f, a, a + 60, 0, 0, 40)")
extra='''const ZARROW = (x1, y1, x2, y2, col = '#e8484c', w = 22) => { limb([[x1, y1], [x2, y2]], col, w); const a = Math.atan2(y2 - y1, x2 - x1), L = 70; poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6); };
const ZRING = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 22; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const ZBAR = (x, y, w, h, p, col = '#3cb26a') => { box(x - w / 2, y - h / 2, w, h, h / 2, '#fff6e6', 8); if (p > .02) box(x - w / 2 + 4, y - h / 2 + 4, (w - 8) * Math.min(1, p), h - 8, (h - 8) / 2, col, 0); };
const ZCLOUD = (x, y, s, col = '#fff6e6') => at(x, y, s, () => { for (const [dx, dy, r] of [[-130, 20, 80], [-50, -40, 100], [60, -30, 90], [140, 20, 70], [0, 40, 100]]) ell(dx, dy, r, r * .8, col, 9); for (const [dx, dy, r] of [[-130, 20, 80], [-50, -40, 100], [60, -30, 90], [140, 20, 70], [0, 40, 100]]) ell(dx, dy, r - 8, r * .8 - 8, col, 0); });
'''
b=b.replace("// ---------- cảnh ----------", extra+"// ---------- cảnh ----------",1)
d=json.load(open('work/phrases.json',encoding='utf-8'))
head="const TOTAL = %d, PHR = %s;\n"%(d['total'],json.dumps([[p[0],p[1],p[2]] for p in d['phrases']],ensure_ascii=False))
head+='''let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const L = DTEXT.toLowerCase(), q = s.toLowerCase(), i = L.indexOf(q); if (i < 0) throw new Error('no anchor: ' + s); if (L.indexOf(q, i + 1) >= 0) throw new Error('dup anchor: ' + s); return DAT[i]; };
const AF = (f, s) => f >= T(s) - 2;
const K = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const SC = [];
const V = (anchor, fn) => SC.push({ a: anchor === null ? 0 : T(anchor) - 3, fn });
'''
open('work/shots.js','w',encoding='utf-8').write(head+b)
