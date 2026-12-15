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
add('whoosh',['Tí ôm cặp','Có mấy nhà','Ngoài hành lang','Vậy họ thử lại','Vì sao lại thế','Lần sau lỡ','Tí buông cặp'])
add('thunk',['Một vết mực','Khoan đã','Các tác giả gọi'],', 1.0')
add('ting',['gần một nửa','một phần tư','gấp sáu lần','Vì vết mực nằm'],', 1175, .4')
add('boing',['Tí đáp ngay','Tí cãi','cái mụn','Na cười','hôm qua cậu có'])
add('squeak',['đau bụng','như người mẫu'])
add('hiss',['Theo bạn'],', 30, .3')
open('cues.js','w',encoding='utf-8').write('\n'.join(out)+'\n')
print(len(out),'cues')
