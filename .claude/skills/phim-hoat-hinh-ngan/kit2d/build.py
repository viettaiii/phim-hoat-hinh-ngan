"""Build one video project that uses the shared library.
Usage: python3 build.py <project folder>
The folder needs: voice.mp3, video.json, work/phrases.json, work/shots.js, work/cues.js; optional work/thumb.js.
video.json: {"layout": "ngang" (optional, 1920x1080), "stop": <frame where the music stops>, "key": 0.8-1.26, "numbers": {"hai nghìn": "2000"} (không phân biệt hoa thường; khóa vắt qua 2-3 cụm sẽ tự gộp cụm; khóa không khớp và số còn sót được cảnh báo)}
Safe to run again after editing shots, cues or thumb."""
import json, os, shutil, subprocess, sys

KIT = os.path.dirname(os.path.abspath(__file__))
d = os.path.abspath(sys.argv[1])
cfg = json.load(open(f'{d}/video.json', encoding='utf-8'))
import lint_names
clashes = lint_names.check(d)
if clashes:
    for f, line, name, where in clashes:
        print(f'TRÙNG TÊN: work/{f}:{line} khai báo "{name}" nhưng kit đã có trong web/{where}. Đổi tên (ví dụ {name}X).')
    sys.exit('Dừng: sửa các tên trùng rồi chạy lại build.py (trùng tên làm trang không tải được).')
silent = cfg.get('silent', False)  # no narration: video.json gives "total" frames, no subtitles
data = {'total': cfg['total'], 'phrases': []} if silent else json.load(open(f'{d}/work/phrases.json', encoding='utf-8'))
import numbers_fix
phrases, merged, unused, leftover = numbers_fix.apply_numbers(data['phrases'], cfg.get('numbers', {}))
for k, f in merged:
    print(f'GỘP CỤM: khóa "{k}" nằm ở ranh giới hai cụm phụ đề (khung {f}), đã gộp lại.')
for k in unused:
    print(f'CẢNH BÁO numbers: khóa "{k}" không khớp cụm phụ đề nào (sai chính tả hoặc đã bị cụm khác tách).')
for f, t in leftover:
    print(f'CẢNH BÁO còn số đọc bằng chữ (khung {f}): {t}')
rows = []
for a, b, t, end in phrases:
    p = rows[-1] if rows else None
    if p and not p[3] and len(p[2].split()) + len(t.split()) <= 11:  # join short phrases into one subtitle
        p[1], p[2], p[3] = b, p[2] + ' ' + t, end
    else:
        rows.append([a, b, t, end])
spec = {'folder': os.path.basename(d), 'total': data['total'], 'stop': cfg['stop'], 'key': cfg.get('key', 1),
        'lib': True, 'style': cfg.get('style', 'd'), 'karaoke': cfg.get('karaoke', False), 'silent': silent, 'landscape': cfg.get('layout') == 'ngang', 'slug': cfg.get('slug'), 'subs': [r[:3] for r in rows], 'drama': cfg.get('drama', False),
        'cues': (open(f'{KIT}/drama-sfx.js', encoding='utf-8').read() if cfg.get('drama') else '') + open(f'{d}/work/cues.js', encoding='utf-8').read()}
json.dump(spec, open(f'{d}/work/spec.json', 'w', encoding='utf-8'), ensure_ascii=False)
subprocess.run([sys.executable, f'{KIT}/mk.py', f'{d}/work/spec.json', os.path.dirname(d)], check=True)
shutil.copy(f'{d}/work/shots.js', f'{d}/web/film.js')
if os.path.exists(f'{d}/work/thumb.js'):
    shutil.copy(f'{d}/work/thumb.js', f'{d}/web/thumb.js')
print(len(rows), 'dòng phụ đề')
