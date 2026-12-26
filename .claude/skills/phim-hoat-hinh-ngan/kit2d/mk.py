"""Scaffold one 2D video project from kit2d.
Usage: python3 mk.py <spec.json> [videos_root]
spec: {folder, total, stop, key, subs: [[start, end, text]], cues: "<js SFX calls>", style: "d" (default) | "c" | "cu"}
The project folder must already hold voice.mp3. Write web/film.js (and web/thumb.js) afterwards."""
import json, os, shutil, sys

KIT = os.path.dirname(os.path.abspath(__file__))
ROOT = sys.argv[2] if len(sys.argv) > 2 else '/Users/reo/Desktop/workspace/phim-hoat-hinh-ngan'
spec = json.load(open(sys.argv[1], encoding='utf-8'))
P = os.path.join(ROOT, spec['folder'])
parts = spec['folder'].strip('/').split('/')
slug = spec.get('slug') or '-'.join([parts[0][3:]] + parts[1:])  # chapters: <topic>-chuong-1
assert os.path.exists(f'{P}/voice.mp3') or spec.get('silent'), 'missing voice.mp3'
for d in ('web', 'work', 'out', 'stills'):
    os.makedirs(os.path.join(P, d), exist_ok=True)

def fill(src, dst, **values):
    s = open(f'{KIT}/{src}', encoding='utf-8').read()
    for k, v in values.items():
        assert f'__{k}__' in s, (src, k)
        s = s.replace(f'__{k}__', str(v))
    open(f'{P}/{dst}', 'w', encoding='utf-8').write(s)

for n in ('web/art.js', 'web/rats.js', 'web/cats.js', 'web/common.js', 'render.mjs', 'sheet.sh', 'check.mjs'):
    shutil.copy(f'{KIT}/{n}', f'{P}/{n}')
STYLE = spec.get('style', 'd')   # d: adult proportions, deadpan face, muted palette (default since 26/12/2026); c: near-black minimalist set; cu: the old chibi look
assert STYLE in ('d', 'c', 'cu'), 'style must be d, c or cu'
STYLE_D = STYLE == 'd'
if STYLE_D:
    shutil.copy(f'{KIT}/web/art-d.js', f'{P}/web/art.js')
    shutil.copy(f'{KIT}/web/palette-d.js', f'{P}/web/palette-d.js')
LIB = ('props', 'scenes') if spec.get('lib') else ()  # older projects bring their own helpers
LIB += ('drama', 'rail') if spec.get('drama') else ()
for n in LIB:
    shutil.copy(f'{KIT}/web/{n}.js', f'{P}/web/{n}.js')
if STYLE == 'c':
    shutil.copy(f'{KIT}/web/c.js', f'{P}/web/c.js')
    cm = open(f'{P}/web/common.js', encoding='utf-8').read()
    assert "'rgba(40,10,40,.32)'" in cm
    open(f'{P}/web/common.js', 'w', encoding='utf-8').write(cm.replace("'rgba(40,10,40,.32)'", "'rgba(0,0,0,0)'"))   # no purple vignette on the flat look
    if not os.path.exists(f'{P}/web/film.js'): shutil.copy(f'{KIT}/web/c-film-mau.js', f'{P}/web/film.js')

LAND = spec.get('landscape', False)
CW, CH = (1920, 1080) if LAND else (1080, 1920)
SIZE = f'<script>window.VW={CW};window.VH={CH}</script>\n' if LAND else ''
for page, last in (('index', 'subs'), ('thumb', 'thumb')):
    tags = ''.join(f'<script src="{n}.js"></script>\n' for n in (*(('palette-d',) if STYLE_D else ()), 'art', 'rats', 'cats', 'common', *LIB, *(('c',) if STYLE == 'c' else ()), 'film', last))
    open(f'{P}/web/{page}.html', 'w', encoding='utf-8').write(
        '<!DOCTYPE html>\n<meta charset="utf-8">\n<style>body{margin:0;background:#000}canvas{height:100vh}</style>\n'
        f'<canvas id="c" width="{CW}" height="{CH}"></canvas>\n' + SIZE + tags)

rows = spec['subs']
fill('web/subs.js', 'web/subs.js', SUBS=json.dumps(rows, ensure_ascii=False), KARAOKE=json.dumps(spec.get('karaoke', False)))
if STYLE == 'c':   # plain cream subtitles with no outline, accent colour for the word being read
    sb = open(f'{P}/web/subs.js', encoding='utf-8').read()
    for a_, b_ in (("ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);", ""), ("'#ffe45e'", "CC.ACC"), ("'#ffffff'", "CC.CREAM")):
        assert a_ in sb, a_
        sb = sb.replace(a_, b_)
    open(f'{P}/web/subs.js', 'w', encoding='utf-8').write(sb)
def tc(f):
    ms = round(f * 1000 / 30)
    return f'{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}'
open(f'{P}/out/{slug}.srt', 'w', encoding='utf-8').write(
    ''.join(f'{i}\n{tc(a)} --> {tc(b)}\n{t}\n\n' for i, (a, b, t) in enumerate(rows, 1)))
shutil.copytree(f'{KIT}/sfx', f'{P}/sfx-lib', dirs_exist_ok=True)  # real SFX that sound.mjs mixes in
fill('sound.mjs', 'sound.mjs', TOTAL=spec['total'], STOP=spec['stop'], KEY=spec.get('key', 1), CUES=spec['cues'])
fill('finish.sh', 'finish.sh', SLUG=slug)
print('ok', spec['folder'])
