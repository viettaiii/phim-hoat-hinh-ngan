# video.json + cues.js from the aligned phrases
import json
d = json.load(open('work/phrases.json', encoding='utf-8'))
P = d['phrases']
text, at = '', []
for a, b, t, _ in P:
    if text: text += ' '; at.append(a)
    n = len(t); at += [round(a + (b - a) * i / n) for i in range(n)]; text += t
def T(s, nth=0):
    i = -1
    for _ in range(nth + 1):
        i = text.index(s, i + 1)
    return at[i]
cues = [f'whoosh({T(s) - 4});' for s in ('Tí thò tay', 'Nếu bạn cũng', 'Năm hai nghìn', 'Vài năm sau', 'Theo bạn, khi', 'Vậy vì sao', 'Còn nếu bạn thấy', 'Tí quyết tâm')]
cues += [f'thunk({T(s) - 2}, 1.0);' for s in ('Trong túi không', 'Tức là sáu mươi', 'Đáp án', 'Na lắc đầu', 'Mẹ cậu gọi')]
cues += [f'ting({T(s) - 2}, 1175, .35);' for s in ('Người mang máy', 'để chế độ rung', 'bác sĩ nội trú', 'tiếng gì')]
cues += [f'boing({T(s) - 2});' for s in ('Người ta gọi', 'Cậu móc' if 'Cậu móc' in text else 'cậu móc', 'Tí gật gù')]
for s, n in (('Rè, rè!', 0), ('Rè, rè!', 1), ('Rè, rè!', 2), ('Na chỉ xuống', 0)):
    f = max(0, T(s, n))
    cues += [f'rumble({f}, 12, .8);', f'rumble({f + 18}, 12, .8);']
open('work/cues.js', 'w').write('\n'.join(cues) + '\n')
nums = {"Năm hai nghìn không trăm mười": "Năm 2010", "Một trăm sáu mươi chín người": "169 người", "một trăm mười lăm người": "115 người",
        "sáu mươi tám phần trăm": "68%", "bảy mươi tư": "74", "bảy mươi tám phần trăm": "78%", "gần chín mươi sáu phần trăm": "gần 96%",
        "hơn tám mươi giờ": "hơn 80 giờ", "năm mươi phần trăm": "50%", "mười bảy cuộc": "17 cuộc"}
json.dump({"stop": T('Mẹ cậu gọi') - 2, "key": 1.1, "slug": "rung-ma", "numbers": nums}, open('video.json', 'w', encoding='utf-8'), ensure_ascii=False)
left = [k for k in nums if not any(k in t for _, _, t, _ in P)]
print('total', d['total'], 'numbers not matching a phrase:', left)
rows = [[a, b, t] for a, b, t, _ in P]
open('work/shots.js', 'w', encoding='utf-8').write(f"const TOTAL = {d['total']}, PHR = {json.dumps(rows, ensure_ascii=False)};\n" + open('work/shots.src.js', encoding='utf-8').read())
