"""Two-voice narration for this video. M = Thám tử Mun, V = Vẹt Tám.
Writes voice.mp3, script.txt and work/lines.json [[start_s, end_s, speaker, text]]."""
import json, subprocess, tempfile
import numpy as np
from vieneu import Vieneu
VOICE = {'M': 'Thiện Minh', 'V': 'Ngọc Huyền'}
tts, sr = Vieneu(), 48000
rows = [l.strip().split(': ', 1) for l in open('work/lines.txt', encoding='utf-8') if l.strip()]
parts, at, meta = [np.zeros(int(sr * .1), np.float32)], .1, []
for i, (who, text) in enumerate(rows):
    a = np.asarray(tts.infer(text, voice=VOICE[who]), np.float32)
    loud = np.flatnonzero(np.abs(a) > .01)
    a = a[max(0, loud[0] - int(sr * .05)):loud[-1] + int(sr * .08)]
    rms = np.sqrt(np.mean(a[np.abs(a) > .02] ** 2))
    a = np.clip(a * (.11 / rms), -.98, .98).astype(np.float32)  # both voices equally loud
    gap = .30 if i + 1 < len(rows) and rows[i + 1][0] == who else .42
    if 'Theo bạn, thứ đó' in text: gap = 1.8  # time for the viewer to guess
    meta.append([at, at + len(a) / sr, who, text])
    parts += [a, np.zeros(int(sr * gap), np.float32)]; at += len(a) / sr + gap
    if i % 20 == 0: print(i, '/', len(rows), round(at, 1), 's', flush=True)
wav = tempfile.mktemp(suffix='.wav')
tts.save(np.concatenate(parts), wav)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-ar', '48000', '-b:a', '192k', 'voice.mp3'], check=True)
json.dump(meta, open('work/lines.json', 'w', encoding='utf-8'), ensure_ascii=False)
open('script.txt', 'w', encoding='utf-8').write('\n'.join(t for _, t in rows) + '\n')
print('xong', round(at, 1), 's')
