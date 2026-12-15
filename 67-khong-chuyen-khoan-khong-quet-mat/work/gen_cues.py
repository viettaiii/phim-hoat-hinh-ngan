# Writes work/cues.js with frame numbers taken from work/phrases.json.
import json,os
d=os.path.dirname(os.path.abspath(__file__))
ph=json.load(open(f'{d}/phrases.json'))['phrases']
text='';at=[]
for a,b,t,_ in ph:
    if text: text+=' ';at.append(a)
    at+=[round(a+(b-a)*i/len(t)) for i in range(len(t))];text+=t
T=lambda s:at[text.index(s)]
out=[]
for s in ['Na đập cửa','Được. Công an','Na giơ bốn','Đừng làm theo','Sợ quên, Tí']: out.append(f'whoosh({T(s)-3});')
for s in ['Na đập cửa','Kẻ gian giả']: out.append(f'thunk({T(s)}, 1.0);')
for s in ['hai mươi ba','Một: điện','Hai: không','Ba: ứng','Bốn: hiện','Gọi ngay cho','mật khẩu, không']: out.append(f'ting({T(s)}, 1175, .4);')
for s in ['Vậy mà vẫn','Tí nuốt nước','treo chìa']: out.append(f'boing({T(s)});')
out.append(f"squeak({T('Rồi chụp một')+14});")
out.append(f"hiss({T('Máy của cậu')}, 30, .3);")
open(f'{d}/cues.js','w').write('\n'.join(out)+'\n')
