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
add('rumble', ['Và ở góc phòng', 'Vị khách thứ nhất'], ', 45, .5')
add('thunk', ['Người Việt mình', 'Tất cả những người bị', 'Đó chính là bóng đè', 'Cách này nghe', 'Nếu bạn đã tỉnh hẳn'], ', .8')
add('thunk', ['Ngực nặng', 'Vị khách thứ hai'], ', 1.0')
add('ting', ['Khoảng tám phần trăm', 'Với sinh viên', 'Và trong số đó', 'Bình thường, khi bạn tỉnh', 'Ngủ đủ, người lớn', 'Giữ giờ ngủ', 'thử nằm nghiêng', 'Kể cho mình'], ', 1175, .35')
add('boing', ['Na không cười', 'Tí gãi đầu', 'Na thở dài', 'Sáng ra, Na hỏi', 'Na nói: vậy thứ'])
add('squeak', ['Tí chỉ lên', 'nhúc nhích một ngón chân'])
add('hiss', ['Khi vào REM'], ', 30, .4')
add('ting', ['Đang ngủ, họ bị'], ', 1568, .6')
out.append(f'ting({T("Đang ngủ, họ bị") + 8}, 1568, .5);')
open('cues.js', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(len(out), 'cues')
