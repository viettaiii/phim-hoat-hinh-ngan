# Writes cues.js: sound effects anchored on the spoken phrases (same anchor rule as head.js).
import json
d = json.load(open('phrases.json', encoding='utf-8'))
text, at = '', []
for a, b, t, _ in d['phrases']:
    if text: text += ' '; at.append(a)
    at += [round(a + (b - a) * i / len(t)) for i in range(len(t))]
    text += t
def T(s):
    return max(0, at[text.index(s)] - 2)
out = []
def add(fn, names, extra=''):
    for s in names:
        out.append(f'{fn}({T(s)}{extra});')
add('whoosh', ['Chương một', 'Chương hai', 'Chương ba', 'Chương bốn', 'Chương năm', 'Chương sáu', 'Chương bảy', 'Sáng hôm sau', 'Bước một', 'Bước hai', 'Bước ba', 'Bước bốn'])
add('thunk', ['Nhưng khoan', 'Tí ngừng gật', 'Đúng cái cảm giác', 'Ai thắng', 'Thay vì nói'], ', .8')
add('thunk', ['Càng đang cần', 'Ai hay ngồi mơ'], ', 1.0')
add('ting', ['Hơn một phần ba số', 'Nhóm đầu tiên', 'Nhóm thứ hai', 'Nhóm thứ ba', 'Nhóm thứ tư', 'Thí nghiệm một', 'Thí nghiệm hai', 'Thí nghiệm ba', 'Thí nghiệm bốn', 'Trí nhớ của ta'], ', 1175, .35')
add('ting', ['Hãy nói: nếu', 'Kế hoạch: nếu', 'Nếu nằm xuống'], ', 1568, .55')
add('boing', ['Na hỏi: mai', 'Tí đáp', 'Na quay sang', 'Tí cãi', 'Tí thở dài', 'Cái điện thoại đứng', 'Tí ghé nhìn'])
add('squeak', ['Viết một lần', 'Sáng viết' if 'Sáng viết' in text else 'Có người còn'])
add('rumble', ['Họ cũng dễ bị hút'], ', 45, .5')
add('hiss', ['Một tuần sau'], ', 30, .3')
open('cues.js', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(len(out), 'cues')
