# Writes video.json and work/cues.js from the aligned phrases.
import json
P = json.load(open('work/phrases.json'))
P = P if isinstance(P, list) else P['phrases']
items = [(p[0], p[1], p[2]) if isinstance(p, list) else (p['start'], p['end'], p['text']) for p in P]
text, at = '', []
for a, b, t in items:
    if text: text += ' '; at.append(a)
    at += [round(a + (b - a) * i / len(t)) for i in range(len(t))]; text += t
T = lambda s: at[text.index(s)]
cues = [f'whoosh({T(s)-3});' for s in ('Vì sao mục tiêu', 'Một nhóm nhà', 'Hết một năm', 'Nhưng đừng vội', 'Nghiên cứu còn', 'Vậy thử thế', 'Tí xé tờ')]
cues += [f'thunk({T(s)-2}, 1.0);' for s in ('Khoan đã.', 'B thắng.', 'Tí hút một')]
cues += [f'ting({T(s)-2}, 1175, .4);' for s in ('A, tránh đi.', 'B, hướng tới.', 'Một: viết', 'Hai: rủ', 'Ba: lỡ', 'làm được', 'đánh dấu được')]
cues += [f'boing({T(s)-2});' for s in ('Tay phải vẫn', 'Đến mùng ba', 'Tí nuốt')]
open('work/cues.js', 'w').write('\n'.join(cues) + '\n')
json.dump({"stop": T('Tí hút một') + 24, "key": 0.85, "slug": "muc-tieu-nam-moi", "numbers": {
    "mười hai giờ": "12 giờ", "mùng ba": "mùng 3", "hơn một nghìn người": "hơn 1.000 người",
    "gần năm mươi chín phần trăm": "gần 59%", "bốn mươi bảy phần trăm": "47%"}}, open('video.json', 'w'), ensure_ascii=False)
