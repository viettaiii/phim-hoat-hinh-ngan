import json
lt = json.load(open('work/lines_f.json'))
texts = [t for _,_,_,t in json.load(open('work/lines.json', encoding='utf-8'))]
js = open('work/lib.js', encoding='utf-8').read().replace('@@LINES@@', json.dumps(lt)) + f'const LINES = {json.dumps(texts, ensure_ascii=False)};\n' + open('work/scenes.js', encoding='utf-8').read()
open('work/shots.js', 'w', encoding='utf-8').write(js)
ph = json.load(open('work/phrases.json', encoding='utf-8'))['phrases']
F = lambda i: lt[i][0]
cues = [f'whoosh({F(i)-4});' for i in (10, 24, 30, 39, 53, 68, 81, 90, 99, 106)]
cues += [f'thunk({F(i)+10}, 1.0);' for i in (3, 49, 55, 57, 62, 64, 107, 109, 116)]
cues += [f'ting({F(i)}, 1175, .35);' for i in (31, 32, 33, 34, 35, 54, 56, 61, 63, 65)]
cues += [f'boing({F(i)});' for i in (4, 12, 19, 48, 59, 84, 100, 105)]
cues += [f'rumble({F(78)+40}, 45, .6);', f'rumble({F(94)}, 60, .35);', f'rumble({F(104)+90}, 40, .4);', f'hiss({F(26)}, 60, .25);', f'hiss({F(72)}, 60, .3);']
open('work/cues.js', 'w').write('\n'.join(cues) + '\n')
nums = {"một nghìn bảy trăm linh một thùng": "1.701 thùng", "một nghìn tám trăm bảy mươi hai": "1872", "một nghìn tám trăm tám mươi tư": "1884", "một nghìn tám trăm tám mươi lăm": "1885", "hai nghìn không trăm linh sáu": "2006", "bảy trăm cây số": "700 cây số", "ba mươi bảy tuổi": "37 tuổi", "Bảy trăm cây số": "700 cây số"}
json.dump({"layout": "ngang", "stop": lt[116][0], "key": 0.86, "slug": "mary-celeste", "numbers": nums}, open('video.json', 'w', encoding='utf-8'), ensure_ascii=False)
