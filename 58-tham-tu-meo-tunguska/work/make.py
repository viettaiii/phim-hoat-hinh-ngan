import json
lt = json.load(open('work/lines_f.json'))
texts = [t for _,_,_,t in json.load(open('work/lines.json', encoding='utf-8'))]
js = open('work/lib.js', encoding='utf-8').read().replace('@@LINES@@', json.dumps(lt)) + f'const LINES = {json.dumps(texts, ensure_ascii=False)};\n' + open('work/scenes.js', encoding='utf-8').read()
open('work/shots.js', 'w', encoding='utf-8').write(js)
ph = json.load(open('work/phrases.json', encoding='utf-8'))['phrases']
F = lambda i: lt[i][0]
cues = [f'whoosh({F(i)-4});' for i in (7, 11, 26, 37, 43, 62, 72, 87, 105)]
cues += [f'thunk({F(i)+10}, 1.0);' for i in (42, 49, 64, 66, 68, 106, 108, 110, 117)]
cues += [f'ting({F(i)}, 1175, .35);' for i in (44, 47, 54, 56, 58, 63, 65, 67, 69)]
cues += [f'boing({F(i)});' for i in (3, 5, 9, 35, 41, 50, 81, 94, 100)]
cues += [f'rumble({F(2)+40}, 60, .7);', f'rumble({F(20)+20}, 60, .4);', f'rumble({F(73)+20}, 50, .5);', f'hiss({F(36)}, 60, .25);', f'hiss({F(82)}, 60, .3);']
open('work/cues.js', 'w').write('\n'.join(cues) + '\n')
nums = {"một nghìn chín trăm linh tám": "1908", "một nghìn chín trăm hai mươi mốt": "1921", "một nghìn chín trăm hai mươi bảy": "1927", "một nghìn chín trăm ba mươi tám": "1938", "một nghìn chín trăm ba mươi tư": "1934", "hai nghìn không trăm mười ba": "2013", "hai nghìn không trăm hai mươi": "2020", "Một nghìn năm trăm tấm phim": "1.500 tấm phim", "hơn bảy trăm lời kể": "hơn 700 lời kể", "hơn hai nghìn cây số vuông": "hơn 2.000 km²", "bảy mươi cây số": "70 cây số", "sáu mươi cây số": "60 cây số", "năm mươi đến sáu mươi mét": "50 đến 60 mét", "ba mươi độ": "30 độ"}
json.dump({"layout": "ngang", "stop": lt[117][0], "key": 0.92, "slug": "tunguska", "numbers": nums}, open('video.json', 'w', encoding='utf-8'), ensure_ascii=False)
