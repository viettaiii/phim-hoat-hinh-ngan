import json
d=json.load(open('work/phrases.json',encoding='utf-8'))
text,at='',[]
for a,b,t,*_ in d['phrases']:
    if text: text+=' '; at.append(a)
    at+=[round(a+(b-a)*i/len(t)) for i in range(len(t))]; text+=t
T=lambda s: max(0,at[text.index(s)]-2)
out=[]
def add(fn,names,extra=''):
    for s in names: out.append(f'{fn}({T(s)}{extra});')
add('crunch',['rơi bịch'],', .9')
add('boing',['Tí đáp','Tí há hốc','Na gật gù'])
add('whoosh',['Năm một nghìn chín trăm chín mươi ba','Các bác sĩ','Quà cũng vậy','Nhưng đừng vội','Dùng nó thế nào','Còn bạn'])
add('thunk',['Phần đông chọn','Nhiều hơn mà','cái rầm'],', .9')
add('ting',['Lần một','Lần hai','Học bài xong','Đi chơi với bạn','Cãi nhau xong','tàu lượn','bắn bong bóng','xem xiếc','Na đưa cho'],', 1175, .35')
open('work/cues.js','w',encoding='utf-8').write('\n'.join(out)+'\n'); print(len(out),'cues')
