"""Local free Vietnamese voice (VieNeu-TTS v3 Turbo, on this Mac, no quota). Reads script-vieneu.txt if present (clean text + the 3 cues [cười] [thở dài] [hắng giọng]; other tags are dropped), else script.txt. Keep script.txt tag-free for align.py.
Usage: tts_local.py <video folder> [--voice "Thiện Minh"] [--pause 0.35]    -> <folder>/voice.mp3 (48 kHz)
       tts_local.py --samples <video folder> "Voice A" "Voice B" ...        -> <folder>/mau-giong/<voice>.mp3 (first 3 lines each)
       tts_local.py --list
Notes: audio carries VieNeu's built-in watermark (apply_watermark default). Write numbers/years as words in script.txt.
The spoken pause lines ("im lặng năm giây") are read as speech; then run add_silence.py as usual."""
import os, subprocess, sys, tempfile

ROOT = '/Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/voice/VieNeu-TTS'
PY = f'{ROOT}/.venv/bin/python'
if os.path.realpath(sys.executable) != os.path.realpath(PY) and os.path.exists(PY) and '--inner' not in sys.argv:
    sys.exit(subprocess.run([PY, __file__, '--inner'] + sys.argv[1:]).returncode)
sys.argv = [a for a in sys.argv if a != '--inner']
import numpy as np
from vieneu import Vieneu

import re
CUES = ('cười', 'thở dài', 'hắng giọng')
def clean_cues(line):
    """Keep only VieNeu's 3 supported cues; drop any other [tag] (ElevenLabs style)."""
    return re.sub(r'\[([^\]]+)\]', lambda m: m.group(0) if m.group(1) in CUES else '', line).strip()

def arg(name, default):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default

def render(tts, lines, voice, pause, out):
    parts, sr = [], 48000
    gap = np.zeros(int(sr * pause), dtype=np.float32)
    for ln in lines:
        a = np.asarray(tts.infer(ln, voice=voice), dtype=np.float32)
        parts += [a, gap]
    wav = tempfile.mktemp(suffix='.wav')
    tts.save(np.concatenate(parts), wav)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-ar', '48000', '-b:a', '192k', out], check=True)
    os.remove(wav)

args = [a for a in sys.argv[1:] if not a.startswith('--')]
tts = Vieneu()
if '--list' in sys.argv:
    for label, vid in tts.list_preset_voices(): print(label)
    sys.exit()
if '--samples' in sys.argv:
    folder, voices = args[0].rstrip('/'), args[1:]
    lines = [l.strip() for l in open(f'{folder}/script.txt', encoding='utf-8') if l.strip()][:3]
    for v in voices:
        render(tts, lines, v, .35, f'{folder}/mau-giong/{v}.mp3'); print('mẫu:', v)
    sys.exit()
folder = args[0].rstrip('/')
voice = arg('--voice', 'Thiện Minh')
src = f'{folder}/script-vieneu.txt' if os.path.exists(f'{folder}/script-vieneu.txt') else f'{folder}/script.txt'
lines = [clean_cues(l) for l in open(src, encoding='utf-8') if l.strip()]
out = f'{folder}/voice.mp3'
# keep exactly one backup of the previous voice (voice-cu.mp3); an older backup is replaced, so they never pile up
if os.path.exists(out): os.replace(out, f'{folder}/voice-cu.mp3')
render(tts, lines, voice, float(arg('--pause', .35)), out)
d = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout.strip()
print(f'Đã tạo {out} ({float(d):.1f}s) bằng giọng "{voice}"')
