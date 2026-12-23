"""Split over-long subtitle phrases in work/phrases.json at the comma (or the middle word), timing by word count.
Usage: python3 split_phrases.py <project folder> [max chars, default 46]   (run after align.py, before build.py)"""
import json, sys

d = sys.argv[1].rstrip('/')
mx = int(sys.argv[2]) if len(sys.argv) > 2 else 46
p = f'{d}/work/phrases.json'
data = json.load(open(p, encoding='utf-8'))

def split(a, b, text, end):
    if len(text) <= mx or len(text.split()) < 4:
        return [[a, b, text, end]]
    w = text.split()
    cands = [i + 1 for i, x in enumerate(w[:-1]) if x.endswith((',', ':', ';'))]
    k = min(cands or [len(w) // 2], key=lambda i: abs(i - len(w) / 2)) if cands else len(w) // 2
    cut = a + round((b - a) * k / len(w))
    left = split(a, cut, ' '.join(w[:k]), False)
    right = split(cut, b, ' '.join(w[k:]), end)
    return left + right

out, n = [], 0
for ph in data['phrases']:
    parts = split(*ph)
    n += len(parts) - 1
    out += parts
data['phrases'] = out
json.dump(data, open(p, 'w', encoding='utf-8'), ensure_ascii=False)
print(f'Đã tách {n} cụm dài (> {mx} ký tự); còn {len(out)} cụm.')
