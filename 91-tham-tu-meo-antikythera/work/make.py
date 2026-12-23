import json
lt = json.load(open('work/lines_f.json'))
texts = [t for _,_,_,t in json.load(open('work/lines.json', encoding='utf-8'))]
js = open('work/lib.js', encoding='utf-8').read().replace('@@LINES@@', json.dumps(lt)) + f'const LINES = {json.dumps(texts, ensure_ascii=False)};\n' + open('work/scenes.js', encoding='utf-8').read()
open('work/shots.js', 'w', encoding='utf-8').write(js)
