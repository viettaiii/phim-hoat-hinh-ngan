# Writes video.json and work/cues.js from the aligned phrases.
import json
P = json.load(open('work/phrases.json'))['phrases']
text, at = '', []
for a, b, t in (p[:3] for p in P):
    if text: text += ' '; at.append(a)
    at += [round(a + (b - a) * i / len(t)) for i in range(len(t))]; text += t
T = lambda s: at[text.index(s)]
cues = [f'whoosh({T(s)-3});' for s in ('Vì sao lại lệch', 'Thử một trò', 'Năm một nghìn chín trăm bảy', 'Gần đây có', 'Khoan.', 'Vậy dùng nó', 'Tí hít một')]
cues += [f'thunk({T(s)-2}, 1.0);' for s in ('đánh rơi', 'đè nặng', 'đĩa mất lại', 'một giây.')]
cues += [f'ting({T(s)-2}, 1175, .4);' for s in ('A, một trăm mốt', 'B, hai trăm', 'tùy người', 'tùy tiền', 'tùy hoàn cảnh', 'vẫn hiện ra')]
cues += [f'boing({T(s)-2});' for s in ('Tí gào lên', 'Tí đắc ý', 'miếng bánh cuối')]
open('work/cues.js', 'w').write('\n'.join(cues) + '\n')
json.dump({"stop": T('một giây.') - 2, "key": 1.15, "slug": "mat-mot-trieu", "numbers": {
    "một trăm nghìn": "100.000 đồng", "một trăm mốt": "110 nghìn", "một nghìn chín trăm bảy mươi chín": "1979",
    "Hơn bốn nghìn": "Hơn 4.000", "mười chín nước": "19 nước", "sáu trăm lẻ bảy": "607", "hai nghìn không trăm mười tám": "2018"}},
    open('video.json', 'w'), ensure_ascii=False)
