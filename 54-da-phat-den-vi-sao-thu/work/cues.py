import json
d = json.load(open('phrases.json', encoding='utf-8'))
text, at = '', []
for a, b, t, *_ in d['phrases']:
    if text: text += ' '; at.append(a)
    at += [round(a + (b - a) * i / len(t)) for i in range(len(t))]
    text += t
T = lambda s: max(0, at[text.index(s)] - 2)
out = []
def add(fn, names, extra=''):
    for s in names: out.append(f'{fn}({T(s)}{extra});')
add('whoosh', ['Bay trái hay', 'hay bay phải', 'Vì sao thủ môn', 'Năm hai nghìn không trăm linh bảy', 'Họ hỏi ba', 'Tin nhắn chưa', 'Hàng bên kia', 'Na chạy đà', 'Khi bay sang trái', 'Khi bay sang phải'])
add('thunk', ['sút thẳng', 'Nhưng khoan', 'góc trái'], ', 1.0')
add('boing', ['Tí đang nằm', 'Tí cãi', 'Tí đứng nghiêm', 'Na cười'])
add('ting', ['gần chín mươi tư', 'mười bốn', 'mười ba', 'ba mươi ba', 'hành động'], ', 1175, .35')
open('cues.js', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(len(out), 'cues')
