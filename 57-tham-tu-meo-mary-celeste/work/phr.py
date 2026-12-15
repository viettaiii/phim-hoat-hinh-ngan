# phrases.json from the exact line timings: align.py runs inside each line.
import json, subprocess, os, re
lines = json.load(open('work/lines.json', encoding='utf-8'))
dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','voice.mp3']))
out = []
for a, b, who, text in lines:
    log = subprocess.run(['ffmpeg','-hide_banner','-ss',str(a),'-to',str(b),'-i','voice.mp3','-af','silencedetect=noise=-35dB:d=0.12','-f','null','-'], capture_output=True, text=True).stderr
    sil = [(a+float(x), a+float(y)) for x, y in zip(re.findall(r'silence_start: ([\d.]+)', log), re.findall(r'silence_end: ([\d.]+)', log)) if float(x) > .1 and float(y) < b-a-.1]
    ph = [p.strip() for p in re.findall(r'.+?(?:\.\.\.|[.!?:,]|$)(?=\s|$)', text) if p.strip()]
    n = [len(p.split()) for p in ph]
    marks = [a]
    for k in range(1, len(ph)):
        want = a + (b-a) * sum(n[:k]) / sum(n)
        near = [(abs((x+y)/2-want), y) for x, y in sil if abs((x+y)/2-want) < .9 and y > marks[-1] + .3]
        marks.append(min(near)[1] if near else want)
    marks.append(b)
    for p, x, y in zip(ph, marks, marks[1:]):
        out.append([round(x*30), round(y*30), p, p[-1] in '.!?' and not p.endswith('...')])
    out[-1][3] = True
total = round(dur*30) + 60
json.dump({'total': total, 'phrases': out}, open('work/phrases.json','w',encoding='utf-8'), ensure_ascii=False)
json.dump([[round(a*30), round(b*30), w] for a,b,w,_ in lines], open('work/lines_f.json','w'))
print(len(out), total)
