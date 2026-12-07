#!/usr/bin/env python3
# Join the five chapter videos and subtitles into out/ without re-encoding the picture.
import os, re, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
os.makedirs('out', exist_ok=True)
vids = [f'chuong-{n}/out/cuoc-chien-ky-quac-chuong-{n}-sub.mp4' for n in range(1, 6)]
open('out/list.txt', 'w').write(''.join(f"file '../{v}'\n" for v in vids))
out = 'out/cuoc-chien-ky-quac-sub.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'out/list.txt', '-c:v', 'copy', '-af', 'volume=-0.3dB', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
def sec(t):
    h, m, s = t.replace(',', '.').split(':'); return int(h) * 3600 + int(m) * 60 + float(s)
def stamp(x):
    ms = round(x * 1000); return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
off, i, blocks = 0.0, 1, []
for n, v in enumerate(vids, 1):
    for b in open(f'chuong-{n}/out/cuoc-chien-ky-quac-chuong-{n}.srt', encoding='utf-8').read().strip().split('\n\n'):
        lines = b.split('\n'); a, z = lines[1].split(' --> ')
        blocks.append(f'{i}\n{stamp(sec(a)+off)} --> {stamp(sec(z)+off)}\n' + '\n'.join(lines[2:])); i += 1
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=duration', '-of', 'csv=p=0', v]))
    print(f'chương {n} bắt đầu {int(off//60)}:{int(off%60):02}'); off += d
open('out/cuoc-chien-ky-quac.srt', 'w', encoding='utf-8').write('\n\n'.join(blocks) + '\n')
os.remove('out/list.txt')
print(out)
