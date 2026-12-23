import json,re,sys,os
d=os.path.dirname(os.path.abspath(__file__))
ph=json.load(open(d+'/phrases.json',encoding='utf-8'))
total=ph['total']; P=[[a,b,t] for a,b,t,e in ph['phrases']]
head=f"""const TOTAL = {total}, PHR = {json.dumps(P,ensure_ascii=False)};
let DTEXT = '', DAT = [];
for (const p of PHR) {{ if (DTEXT) {{ DTEXT += ' '; DAT.push(p[0]); }} const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }}
const T = s => {{ const L = DTEXT.toLowerCase(), q = s.toLowerCase(), i = L.indexOf(q); if (i < 0) throw new Error('no anchor: ' + s); if (L.indexOf(q, i + 1) >= 0) throw new Error('dup anchor: ' + s); return DAT[i]; }};
const AF = (f, s) => f >= T(s) - 2;
const K = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const SC = [];
const V = (anchor, fn) => SC.push({{ a: anchor === null ? 0 : T(anchor) - 3, fn }});
const G = (x, y, s, t, col = '#fff6e6', size = 58) => {{ if (s > 0) at(x, y, s, () => {{ ctx.font = `900 ${{size}}px Arial`; const w = Math.min(1700, ctx.measureText(t).width + 70); box(-w / 2, -size * .95, w, size * 1.9, 26, col, 9); words(t, 0, 4, size, INK); }}); }};
"""
foot="""
const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.04, 960, 540); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, SC.filter((s, i) => i > 0 && FLASH.has(i)).map(s => s.a));
"""
body=open(d+'/lib90.js',encoding='utf-8').read()+'\nconst FLASH = new Set([]);\n'+open(d+'/body1.js',encoding='utf-8').read()+open(d+'/body2.js',encoding='utf-8').read()
txt=' '.join(p[2] for p in P).lower()
bad=[]
for m in re.finditer(r"\b(?:T|AF)\('([^']+)'|\bK\(f, '([^']+)'|\bV\('([^']+)'",body):
    s=next(g for g in m.groups() if g).lower()
    c=txt.count(s)
    if c!=1: bad.append((s,c))
for s,c in sorted(set(bad)): print('LỖI neo',c,s)
open(d+'/shots.js','w',encoding='utf-8').write(head+body+foot)
# cues
starts=[]
for m in re.finditer(r"^V\((null|'([^']+)')",body,re.M):
    if m.group(2) is None: starts.append(0)
    else:
        i=txt.find(m.group(2).lower())
        if i<0: continue
        # frame
        DAT=[];dt='';
        for a,b,t in P:
            if dt: dt+=' '; DAT.append(a)
            n=len(t)
            for k in range(n): DAT.append(round(a+(b-a)*k/n))
            dt+=t
        starts.append(DAT[i]-3)
cues=[]
for i,s in enumerate(starts):
    if i>0: cues.append(f"whoosh({s-2}, .4, .5);")
EX=[('Nhưng có một điều lạ','boing({f})'),('Vì sao? Câu trả lời','boing({f})'),('Hãy nhớ câu này','ting({f}, 1568, .45)'),('Bây giờ mới đến phần lạ lùng.','boing({f})'),('Đã sang ngày mới.','thunk({f}, 1)'),('Lần này đồng hồ chưa kịp qua nửa đêm.','thunk({f}, .9)'),('Mà ta chỉ cách điều đó hơn một giờ.','boing({f})'),('Nên theo phép tính này,','ting({f}, 1318, .4)'),('Chênh nhau một tiếng của múi giờ,','thunk({f}, .9)'),('Còn bạn thì sao:','ting({f}, 988, .4)'),('Hai tháng dài bằng nhau.','ting({f}, 1568, .4)'),('Nếu nó muộn hơn một giờ bốn phút,','ting({f}, 880, .35)')]
DAT=[];dt=''
for a,b,t in P:
    if dt: dt+=' '; DAT.append(a)
    n=len(t)
    for k in range(n): DAT.append(round(a+(b-a)*k/n))
    dt+=t
for an,c in EX:
    i=dt.lower().find(an.lower())
    if i>=0: cues.append(c.format(f=DAT[i]+2))
    else: print('thiếu cue',an)
open(d+'/cues.js','w',encoding='utf-8').write('\n'.join(cues)+'\n')
# thumb
th=open(d+'/thumbbody.js',encoding='utf-8').read()
open(d+'/thumb.js','w',encoding='utf-8').write(th)
print(len(starts),'cảnh')
