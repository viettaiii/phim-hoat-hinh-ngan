"""Replace spoken numbers ("hai nghìn không trăm hai mươi sáu") by digits in subtitle phrases.
Used by build.py. Rules (video.json "numbers": {"chữ": "số"}):
- the exact spelling is replaced first; only if the key matches nowhere exactly, upper/lower case is ignored (a capital at the start is kept when the replacement starts with a letter), so lunar "tháng Một" is not turned into "tháng 1" by a key written "tháng một";
- a key that spans two or three neighbouring phrases merges them into one phrase when the result is at most 70 characters (reported);
- keys that matched nothing, and number words left over ("mươi", "trăm", "nghìn"), are returned so build.py can warn."""
import re

LEFT = re.compile(r'\b(mươi|trăm|nghìn)\b', re.I)
MAX_SPAN = 3
MAX_LEN = 70          # a merged phrase longer than this is refused (subtitles must stay two short lines)


def _sub(text, key, val, exact=False):
    if exact:
        return text.replace(key, val), text.count(key)

    def pick(m):
        s = m.group(0)
        return val[:1].upper() + val[1:] if s[:1].isupper() and val[:1].isalpha() else val
    return re.subn(re.escape(key), pick, text, flags=re.I)


def apply_numbers(phrases, mapping):
    """phrases: [[start, end, text, is_sentence_end], ...]. Returns (phrases, merged, unused, leftover)."""
    rows = [list(p) for p in phrases]
    merged, unused = [], []
    for key, val in mapping.items():
        hit = False
        for r in rows:                      # 1) exact spelling first, so "tháng Một" (lunar) is not mistaken for "tháng một"
            r[2], n = _sub(r[2], key, val, exact=True)
            hit = hit or n > 0
        if not hit:                         # 2) only when nothing matched exactly: ignore upper/lower case
            for r in rows:
                r[2], n = _sub(r[2], key, val)
                hit = hit or n > 0
        if not hit:                         # maybe the key crosses a phrase boundary: merge neighbours and retry
            for span in range(2, MAX_SPAN + 1):
                for i in range(len(rows) - span + 1):
                    joined = ' '.join(r[2] for r in rows[i:i + span])
                    new, n = _sub(joined, key, val)
                    if n and len(new) <= MAX_LEN:
                        rows[i:i + span] = [[rows[i][0], rows[i + span - 1][1], new, rows[i + span - 1][3]]]
                        merged.append((key, rows[i][0]))
                        hit = True
                        break
                if hit:
                    break
        if not hit:
            unused.append(key)
    for r in rows:
        r[2] = re.sub(r' {2,}', ' ', r[2]).strip()
    leftover = [(r[0], r[2]) for r in rows if LEFT.search(r[2])]
    return rows, merged, unused, leftover
