# Writes cues.js: sound effects anchored on the spoken phrases.
import json,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
d=json.load(open('phrases.json',encoding='utf-8'))
text,at='',[]
for a,b,t,*_ in d['phrases']:
    if text: text+=' '; at.append(a)
    at+=[round(a+(b-a)*i/len(t)) for i in range(len(t))]; text+=t
T=lambda s:max(0,at[text.index(s)]-2)
out=[]
def add(fn,names,extra=''):
    for s in names: out.append(f'{fn}({T(s)}{extra});')
add('whoosh',['Vậy ai đúng','Trước hết','Năm một chín sáu tám','Nhưng năm hai nghìn','Còn trong phòng','Mùa lạnh còn','Rửa tay bằng','Tí nghe lời'])
add('thunk',['Khoan đã','Vậy câu trả lời','Còn nếu khó thở'],', 1.0')
add('ting',['Cảm lạnh là do','Tí thắng','Rửa tay bằng','Đừng đưa tay','Đừng dùng chung','Hắt hơi thì'],', 1175, .4')
add('boing',['Tí cãi','Nghe tới đây','một cái hắt hơi','uống chung ly'])
add('squeak',['cởi phăng','hắt xì'])
add('hiss',['Rồi cho một số','Gặp lạnh, lưới'],', 30, .3')
open('cues.js','w',encoding='utf-8').write('\n'.join(out)+'\n')
print(len(out),'cues')
