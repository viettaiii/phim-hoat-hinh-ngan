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
add('whoosh',['Đồng hồ điểm','Vì sao năm phút','Chuyện này người lớn','Năm một nghìn chín trăm','Theo bạn, lần này','Trong một thí nghiệm khác','Chuyện thú vị nữa','Nhưng có vài cách','Còn bạn, việc gì'])
add('thunk',['Khoan đã','Đáp án là B','biến mất','Năm phút nữa... tớ'],', 1.0')
add('ting',['chín giờ','ba mươi tư','Một: trước khi hứa','Hai: chia việc','Ba: hỏi một người','đáng thử'],', 1175, .4')
add('boing',['Tí còn kịp','Tí đáp','Tí ôm đầu','lần này khác','Na cười','tớ sẽ bắt đầu'])
add('meow',['con mèo'])
add('hiss',['Nếu mọi thứ'.replace('Nếu','nếu')],', 30, .25')
open('cues.js','w',encoding='utf-8').write('\n'.join(out)+'\n')
print(len(out),'cues')
