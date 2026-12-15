# Writes cues.js: sound effects anchored on the spoken phrases (same anchor rule as head.js).
import json
d = json.load(open('phrases.json', encoding='utf-8'))
text, at = '', []
for a, b, t, _ in d['phrases']:
    if text: text += ' '; at.append(a)
    at += [round(a + (b - a) * i / len(t)) for i in range(len(t))]
    text += t
def T(s):
    return at[text.index(s)]
out = []
def add(fn, s, extra=''):
    out.append(f'{fn}({max(0, T(s) - 2)}{extra});')
for s in ['Chương một', 'Chương hai', 'Chương ba', 'Chương bốn', 'Chương năm', 'Chương sáu', 'Chương bảy', 'Xin tự giới thiệu', 'Một nghiên cứu khác', 'Một phân tích gộp', 'Cách làm khá', 'Mười một giờ rưỡi']:
    add('whoosh', s)
for f in range(0, 24, 6): out.append(f'ting({f}, 1760, .35); ting({f + 3}, 1397, .3);')
for s in ['Năm phút sau', 'Rồi ting', 'gọi hoặc tin nhắn', 'tin nhắn vui', 'Đồng hồ kêu']:
    add('ting', s, ', 1568, .5'); out.append(f'ting({T(s) + 7}, 1568, .4);')
for s in ['đập tớ', 'ĐÁNH', 'bị nghi ngờ', 'không thấy hiệu ứng', 'Chuyện đó sai', 'úp tớ xuống', 'úp nó xuống']:
    if s in text: add('thunk', s, ', .9')
for s in ['túi rung', 'Tí giật mình', 'đứng hình', 'Tí thì thầm']:
    add('boing', s)
for s in ['TÌM', 'chưa tới nửa phút', 'tám mươi chín', 'ba đợt', 'Chọn một việc', 'ngủ nhanh hơn', 'một danh sách', 'phần thưởng ngẫu nhiên', 'chảy máu chất xám', 'Đoán trúng']:
    if s in text: add('ting', s, ', 1175, .35')
add('boing', 'con mèo đánh đàn'); add('squeak', 'con vịt') if 'con vịt' in text else add('squeak', 'Con vịt')
add('squeak', 'rón rén'); add('squeak', 'bát nối') if 'bát nối' in text else add('squeak', 'nối ống ngầm')
for i in range(5): out.append(f'crunch({T("Kéo lần") if "Kéo lần" in text else T("Mười hai giờ trưa") + i * 34}, .35);')
add('thunk', 'Tớ còn đang nằm', ', 1.2')
open('cues.js', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(len(out), 'cues')
