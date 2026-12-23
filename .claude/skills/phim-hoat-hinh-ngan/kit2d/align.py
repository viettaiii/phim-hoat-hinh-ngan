"""Match script phrases to the pauses in a long voiceover.
Usage: python3 align.py voice.mp3 script.txt [out.json]
Writes {total, phrases: [[start_frame, end_frame, text, sentence_end]]}."""
import itertools, json, re, subprocess, sys

voice, script = sys.argv[1], sys.argv[2]
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', voice], capture_output=True, text=True).stdout)
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', voice, '-af', 'silencedetect=noise=-35dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
sil = [[float(a), float(b)] for a, b in zip(re.findall(r'silence_start: ([\d.]+)', log), re.findall(r'silence_end: ([\d.]+)', log))]
t0 = sil.pop(0)[1] if sil and sil[0][0] < .05 else 0.0
t1 = sil.pop()[0] if sil and sil[-1][1] > dur - .05 else dur
merged = []
for a, b in sil:
    if merged and a - merged[-1][1] < .02: merged[-1][1] = b
    else: merged.append([a, b])
sil = merged

phr = []  # (text, words, sentence_end)
for line in open(script, encoding='utf-8').read().split('\n'):
    for part in re.findall(r'.+?(?:\.\.\.|[.!?:,]|$)(?=\s|$)', line.strip()):
        part = part.strip()
        if part: phr.append((part, len(part.split()), part[-1] in '.!?' and not part.endswith('...')))

speech = (t1 - t0) - sum(b - a for a, b in sil)
rate = speech / sum(p[1] for p in phr)
pause = [b - a for a, b in sil]
cum = [0.0]
for p in pause: cum.append(cum[-1] + p)
ends = sil + [[t1, t1]]  # boundary k = pause k; last = end of audio
N, M = len(phr), len(ends)
INF = 1e18
best = [[INF] * M for _ in range(N)]
back = [[None] * M for _ in range(N)]

def cost(j, i, kp, k):
    begin = t0 if kp < 0 else ends[kp][1]
    got = ends[k][0] - begin - (cum[k] - cum[kp + 1])
    words = sum(phr[x][1] for x in range(j, i + 1))
    c = (got - words * rate) ** 2 / (.12 + .03 * words)
    c += 2.5 * (i - j)  # phrases that share one segment
    if k < M - 1:
        c += (6 if phr[i][2] else 1.5) * max(0, (.34 if phr[i][2] else .2) - pause[k]) * 4
        # a long pause left inside a segment is suspicious
    for x in range(kp + 1, k):
        c += max(0, pause[x] - .28) * 8
    return c

for i in range(N):
    for k in range(M):
        if (i == N - 1) != (k == M - 1): continue
        for j in range(max(0, i - 2), i + 1):
            if j == 0:
                v = cost(0, i, -1, k)
                if v < best[i][k]: best[i][k], back[i][k] = v, (-1, -1)
            else:
                for kp in range(max(0, k - 14), k):
                    if best[j - 1][kp] >= INF: continue
                    v = best[j - 1][kp] + cost(j, i, kp, k)
                    if v < best[i][k]: best[i][k], back[i][k] = v, (j - 1, kp)

segs, i, k = [], N - 1, M - 1
while i >= 0:
    pi, pk = back[i][k]
    segs.append((pi + 1, i, pk, k)); i, k = pi, pk
def split_at_pauses(j, i, kp, k):
    """Phrases that ended up in one segment: try to cut it at its own short pauses."""
    best_cut = None
    for cut in itertools.combinations(range(kp + 1, k), i - j):
        marks = [kp, *cut, k]
        score, spans = 0.0, []
        for x, a, b in zip(range(j, i + 1), marks, marks[1:]):
            begin = t0 if a < 0 else ends[a][1]
            got = ends[b][0] - begin - (cum[b] - cum[a + 1])
            if not .55 <= got / (phr[x][1] * rate) <= 1.9: break
            score += (got - phr[x][1] * rate) ** 2 / (.12 + .03 * phr[x][1])
            spans.append((begin, ends[b][0]))
        else:
            score -= 2 * sum(pause[c] for c in cut)
            if best_cut is None or score < best_cut[0]: best_cut = (score, spans)
    return best_cut and best_cut[1]

out, listen = [], []
for j, i, kp, k in reversed(segs):
    begin = t0 if kp < 0 else ends[kp][1]
    end = ends[k][0]
    spans = split_at_pauses(j, i, kp, k) if i > j else None
    if i > j:
        listen.append((round(begin * 30), round(end * 30), ' '.join(phr[x][0] for x in range(j, i + 1)), bool(spans)))
    if not spans:  # no usable pause: share the time by word count
        words, at, spans = sum(phr[x][1] for x in range(j, i + 1)), begin, []
        for x in range(j, i + 1):
            step = (end - begin) * phr[x][1] / words
            spans.append((at, at + step)); at += step
    for x, (a, b) in zip(range(j, i + 1), spans):
        out.append([round(a * 30), round(b * 30), phr[x][0], phr[x][2]])
res = {'total': round(dur * 30), 'phrases': out}
json.dump(res, open(sys.argv[3] if len(sys.argv) > 3 else 'phrases.json', 'w'), ensure_ascii=False)
slow = [(round((b - a) / 30 / len(t.split()) / rate, 2), t) for a, b, t, _ in out]
print(f'{len(out)} cụm, {rate:.3f} s/từ, cụm lệch tốc độ nhiều nhất:', sorted(slow)[:3], sorted(slow)[-3:])
for a, b, t, e in out: print(a, b, t)
for a, b, t, cut in listen:
    print(f'NGHE LẠI {a / 30:.1f}-{b / 30:.1f}s ({"cắt theo khoảng lặng ngắn" if cut else "chia đều theo số từ"}): {t}')
