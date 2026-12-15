import json
d = json.load(open('phrases.json', encoding='utf-8'))
text, at = '', []
for a, b, t, *_ in d['phrases']:
    if text: text += ' '; at.append(a)
    at += [round(a + (b - a) * i / len(t)) for i in range(len(t))]; text += t
T = lambda s: max(0, at[text.index(s)] - 2)
out = []
def add(fn, names, extra=''):
    out.extend(f'{fn}({T(s)}{extra});' for s in names)
add('whoosh', ['Kiểu máy trò', 'Tí thắc mắc', 'Vậy dùng sao', 'Một: hỏi nguồn', 'Hai: mở cuộc', 'Ba: đưa cho', 'Bốn: chuyện sức'])
add('thunk', ['Sai hoàn toàn', 'Câu trơn tru', 'Nhưng khá hơn'], ', .9')
add('ting', ['ảo giác', 'kim.', 'đoán rất trúng', 'thưởng cho việc đoán'], ', 1175, .35')
add('boing', ['Na đứng sau', 'khoanh hết', 'tôi không bao giờ', 'Na thở dài'])
open('cues.js', 'w', encoding='utf-8').write('\n'.join(out) + '\n'); print(len(out), 'cues')
