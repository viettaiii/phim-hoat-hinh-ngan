import json
P = json.load(open('work/phrases.json'))['phrases']
text, at = '', []
for a, b, t in (p[:3] for p in P):
    if text: text += ' '; at.append(a)
    at += [round(a + (b - a) * i / len(t)) for i in range(len(t))]; text += t
T = lambda s: at[text.index(s)]
cues = [f'whoosh({T(s)-3});' for s in ('Chuyện thứ nhất', 'Mặt Trăng quay quanh', 'Tí cãi', 'Giờ làm một trò', 'Vậy tóm lại', 'Tí rút điện thoại')]
cues += [f'thunk({T(s)-2}, 1.0);' for s in ('Na bảo: khoan', 'Họ còn nói', 'Trăng lại to đùng.', 'cái đầu tớ không')]
cues += [f'ting({T(s)-2}, 1175, .4);' for s in ('Siêu trăng: to hơn thật', 'Trăng sát chân trời to đùng:', 'che gọn cả', 'vừa y như')]
cues += [f'boing({T(s)-2});' for s in ('Tí cãi', 'Tí xìu xuống', 'Tí thở dài')]
open('work/cues.js', 'w').write('\n'.join(cues) + '\n')
json.dump({"stop": T('cái đầu tớ không') - 2, "key": 0.95, "slug": "sieu-trang-ao-giac", "numbers": {
    "ba trăm năm mươi sáu nghìn bảy trăm bốn mươi": "356.740", "hai nghìn không trăm mười tám": "2018",
    "tám giờ hai mươi tám": "8 giờ 28", "mười bốn phần trăm": "14%", "ba mươi phần trăm": "30%",
    "hai mươi bốn tháng": "24 tháng", "tối hai mươi ba": "tối 23", "tối hai mươi bốn": "tối 24", "ngày hai mươi bốn": "ngày 24", "Mười Hai": "12"}},
    open('video.json', 'w'), ensure_ascii=False)
