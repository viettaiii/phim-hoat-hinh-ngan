# Writes video.json and work/cues.js, prepends TOTAL/PHR to shots.js. Run after align.py, then build.py.
import json,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
d=json.load(open('phrases.json',encoding='utf-8'))
P=[]
for a,b,t,e in d['phrases']:
    w=t.split()
    if len(w)>11:
        k=len(w)//2; m=a+round((b-a)*k/len(w))
        P+=[[a,m,' '.join(w[:k]),False],[m,b,' '.join(w[k:]),e]]
    else: P.append([a,b,t,e])
d['phrases']=P
json.dump(d,open('phrases.json','w',encoding='utf-8'),ensure_ascii=False)
def Q(s,after=0): return next(p[0] for p in P if p[0]>=after and s in p[2])
s=open('shots.js',encoding='utf-8').read()
s=re.sub(r'^const TOTAL = .*\n','',s)
open('shots.js','w',encoding='utf-8').write('const TOTAL = %d, PHR = %s;\n'%(d['total'],json.dumps([p[:3] for p in P],ensure_ascii=False))+s)
c=['whoosh(%d);'%Q(k) for k in ('Tớ vào đây','Tí quay ra','Tí chỉ tay','Khoan đã','Đến lượt bạn','Vậy cái cửa','Còn bạn','Tí không nghe')]
c+=['thunk(%d, 1.0);'%Q(k) for k in ('lại quên','thủ phạm','Chưa đâu','chưa chắc','tháo sạch')]
c+=['ting(%d, 1175, .4);'%Q(k) for k in ('cái kéo','chìa khóa','Là cái kéo','tự hiện')]
c+=['ting(%d, 880, .35);'%Q(k) for k in ('Một,','hai,','ba.')]
c+=['boing(%d);'%Q(k) for k in ('Na bật cười','tớ vô tội')]
c+=['boing(%d);'%Q('đứng đơ',Q('Tí nhìn cái')-1)]
open('cues.js','w').write('\n'.join(c)+'\n')
json.dump({"stop":Q('Tí nhìn cái'),"key":1.2,"slug":"buoc-qua-cua","numbers":{"Năm hai nghìn không trăm mười một":"Năm 2011","Năm hai nghìn không trăm hai mươi mốt":"Năm 2021"}},open('../video.json','w'),ensure_ascii=False)
