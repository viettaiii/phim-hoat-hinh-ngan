import json
d = json.load(open('phrases.json', encoding='utf-8'))
text, at = '', []
for a, b, t, _ in d['phrases']:
    if text: text += ' '; at.append(a)
    at += [round(a + (b - a) * i / len(t)) for i in range(len(t))]
    text += t
def T(s): return max(0, at[text.index(s)] - 2)
out = []
def add(fn, names, extra=''):
    for s in names: out.append(f'{fn}({T(s)}{extra});')
add('whoosh', ['Cho đến khi', 'Vì sao thấy người', 'Bẫy thứ nhất', 'Bẫy thứ hai', 'Tí chạy mất'])
add('thunk', ['Tới lượt', 'Trên đó chẳng'], ', .9')
add('ting', ['Một: nếu không', 'Hai: chữ', 'Ba: mai nghĩ'], ', 1175, .4')
add('boing', ['Người đó đáp', 'Tí gật đầu', 'Ở đó, có'])
open('cues.js', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(len(out), 'cues')
