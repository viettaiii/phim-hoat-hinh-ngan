# Prepends TOTAL and PHR to shots.js and writes cues.js from phrases.json. Run after align.py.
import json,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
d=json.load(open('phrases.json',encoding='utf-8')); P=d['phrases']
s=open('shots.js',encoding='utf-8').read()
s=re.sub(r'^const TOTAL = .*\n','',s)
open('shots.js','w',encoding='utf-8').write('const TOTAL = %d, PHR = %s;\n'%(d['total'],json.dumps([p[:3] for p in P],ensure_ascii=False))+s)
def T(t):
    text=''; at=[]
    for p in P:
        if text: text+=' '; at.append(p[0])
        n=len(p[2]); at+= [round(p[0]+(p[1]-p[0])*i/n) for i in range(n)]; text+=p[2]
    return at[text.index(t)]
cues=[f'whoosh({T(x)-5});' for x in ('Na đang ngồi ngay','Người trong máy','Công an nhiều nơi','Nhưng đừng tin','Bước một','Cả nhà đặt','Tối hôm sau')]
cues+=[f'thunk({T(x)}, 1.0);' for x in ('không phải Na','vẫn có thể là giả','Mẹ cúp máy')]
cues+=[f'ting({T(x)}, 1175, .4);' for x in ('Cuộc gọi ngắn','Mặt đơ','Tiếng nói không','Hình chập chờn','Bước hai','Bước ba','Người thật thì')]
cues+=[f'boing({T(x)});' for x in ('Sao cậu có tận','miếng bánh','thế nhìn kỹ','Tí quên mất')]
cues+=[f'squeak({T("Tí há miệng")});', f'hiss({T("Hình chập chờn")}, 30, .3);']
open('cues.js','w').write('\n'.join(cues)+'\n')
