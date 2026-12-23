"""Insert spoken-pause silences (e.g. "Mình im lặng 5 giây") into the voice and shift the timing.
Usage: python3 add_silence.py <project folder> "<text inside the phrase to pause AFTER>" <seconds> ["<text>" <seconds> ...]
Works from the original voice (voice-goc.mp3 + work/phrases-goc.json). The first run copies voice.mp3 -> voice-goc.mp3 and
aligns it. Writes voice.mp3 and work/phrases.json (original is never modified). Re-run any time with the full list of pauses.
Afterwards the picture must show the count for exactly those seconds; check with voice_check.py / ffprobe."""
import json, os, shutil, subprocess, sys

KIT = os.path.dirname(os.path.abspath(__file__))
d = sys.argv[1].rstrip('/')
args = sys.argv[2:]
if len(args) < 2 or len(args) % 2: sys.exit(__doc__)
pauses = [(args[i], float(args[i + 1])) for i in range(0, len(args), 2)]
goc, pg = f'{d}/voice-goc.mp3', f'{d}/work/phrases-goc.json'
if not os.path.exists(goc): shutil.copy(f'{d}/voice.mp3', goc)
if not os.path.exists(pg):
    subprocess.run([sys.executable, f'{KIT}/align.py', goc, f'{d}/script.txt', pg], check=True)
data = json.load(open(pg, encoding='utf-8'))
ph = data['phrases']
ins = []  # (frame, seconds)
for text, sec in pauses:
    hit = [i for i, p in enumerate(ph) if text.lower() in p[2].lower()]
    if len(hit) != 1: sys.exit(f'"{text}": khớp {len(hit)} cụm, cần đúng 1. Dùng đoạn văn dài hơn/duy nhất.')
    i = hit[0]
    nxt = ph[i + 1][0] if i + 1 < len(ph) else data['total']
    ins.append(((ph[i][1] + nxt) // 2 if nxt > ph[i][1] else ph[i][1], sec, i))
ins.sort()
sr = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate', '-of', 'csv=p=0', goc], capture_output=True, text=True).stdout.strip()
parts, labels, prev = [], [], 0.0
fc = []
for k, (fr, sec, _) in enumerate(ins):
    t = fr / 30
    fc.append(f'[0:a]atrim={prev:.3f}:{t:.3f},asetpts=PTS-STARTPTS[a{k}]')
    fc.append(f'anullsrc=r={sr}:cl=mono,atrim=0:{sec},asetpts=PTS-STARTPTS[s{k}]')
    labels += [f'[a{k}]', f'[s{k}]']
    prev = t
fc.append(f'[0:a]atrim={prev:.3f},asetpts=PTS-STARTPTS[z]')
labels.append('[z]')
fc.append(f'{"".join(labels)}concat=n={len(labels)}:v=0:a=1[out]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', goc, '-filter_complex', ';'.join(fc), '-map', '[out]', '-ar', sr, '-b:a', '192k', f'{d}/voice.mp3'], check=True)
new = []
for j, p in enumerate(ph):
    shift = sum(round(sec * 30) for fr, sec, i in ins if i < j)
    new.append([p[0] + shift, p[1] + shift, p[2], p[3]])
total = data['total'] + sum(round(s * 30) for _, s, _ in ins)
json.dump({'total': total, 'phrases': new}, open(f'{d}/work/phrases.json', 'w', encoding='utf-8'), ensure_ascii=False)
dur = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{d}/voice.mp3'], capture_output=True, text=True).stdout.strip()
print(f'Đã chèn {len(ins)} khoảng lặng; voice.mp3 dài {float(dur):.1f}s, tổng {total} khung ({total/30:.1f}s).')
for fr, sec, i in ins: print(f'  sau "{ph[i][2]}" ở khung {fr} (+{sec:g}s)')
