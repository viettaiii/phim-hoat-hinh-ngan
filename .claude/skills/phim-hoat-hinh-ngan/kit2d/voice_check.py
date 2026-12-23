"""Check scripts BEFORE generating voices: word count, estimated duration, estimated ElevenLabs credits.
Usage: python3 voice_check.py [--available N] <video folder> [<video folder> ...]
  --available N   credits left on the account (character_limit - character_count from account_get_usage)
Reads script.txt (clean) and script-the.txt (tagged; tags count as characters). Exit code 1 if the estimated length passes 175 s
or the batch costs more than --available. Calibrated 12/2026 on voice Ethan + eleven_v3: ~2.4 words/second plus the silences."""
import os, re, sys

WORDS_PER_SEC, CREDITS_PER_CHAR = 2.45, 0.5   # 0.5 = MCP launch discount (1801 chars cost 900 credits); full price would be 1.0
WARN_WORDS, MAX_SECONDS = 420, 175   # the time estimate decides; word count only warns (video 32: 411 words -> 154 s of voice)
NUM = {'một': 1, 'hai': 2, 'ba': 3, 'bốn': 4, 'năm': 5, 'sáu': 6, 'bảy': 7, 'tám': 8, 'chín': 9, 'mười': 10, 'mười lăm': 15, 'hai mươi': 20}

def silences(text):
    """Spoken 'Mình im lặng N giây' lines mean N seconds of inserted silence (digits or Vietnamese number words)."""
    total = 0
    for m in re.finditer(r'im lặng\s+([^\s.]+(?:\s+(?:lăm|mươi))?)\s+giây', text, re.I):
        w = m.group(1).lower()
        total += int(w) if w.isdigit() else NUM.get(w, 0)
    return total

def check(folder):
    clean = open(f'{folder}/script.txt', encoding='utf-8').read() if os.path.exists(f'{folder}/script.txt') else ''
    tagged_p = f'{folder}/script-the.txt'
    tagged = open(tagged_p, encoding='utf-8').read() if os.path.exists(tagged_p) else clean
    words, chars = len(clean.split()), len(tagged)
    sil = silences(clean)
    secs = words / WORDS_PER_SEC + sil
    actual = None
    if os.path.exists(f'{folder}/voice-goc.mp3'):
        import subprocess
        out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{folder}/voice-goc.mp3'], capture_output=True, text=True).stdout.strip()
        actual = float(out) if out else None
    return dict(folder=os.path.basename(folder.rstrip('/')), words=words, chars=chars, tags=len(re.findall(r'\[[a-z ]+\]', tagged)), sil=sil, secs=secs,
                credits=chars * CREDITS_PER_CHAR, actual=actual)

def main(argv):
    avail = None
    if argv[:1] == ['--available']:
        avail, argv = float(argv[1]), argv[2:]
    rows, bad = [check(f) for f in argv], False
    print(f"{'video':42} {'từ':>5} {'thẻ':>4} {'lặng':>5} {'ước tính':>9} {'credit':>7}  ghi chú")
    for r in rows:
        notes = []
        if r['secs'] > MAX_SECONDS: notes.append(f"QUÁ DÀI: ước tính {r['secs']:.0f} giây > {MAX_SECONDS}, hãy rút bớt")
        elif r['words'] > WARN_WORDS: notes.append(f"nhiều từ ({r['words']}), nên rút bớt")
        if r['words'] < 300: notes.append('hơi ngắn (<300 từ)')
        if r['actual']: notes.append(f"giọng thật {r['actual']:.0f}s (chưa gồm khoảng lặng)")
        bad |= any(n.startswith('QUÁ') for n in notes)
        print(f"{r['folder']:42} {r['words']:>5} {r['tags']:>4} {r['sil']:>4}s {r['secs']:>8.0f}s {r['credits']:>7.0f}  {'; '.join(notes)}")
    total = sum(r['credits'] for r in rows)
    print(f"Tổng: {len(rows)} video, khoảng {total:.0f} credit (nếu hết khuyến mãi 50%: {total * 2:.0f})")
    if avail is not None:
        print(f"Còn {avail:.0f} credit: " + ('đủ.' if avail >= total * 1.1 else 'KHÔNG ĐỦ (cần chừa 10% cho lần tạo lại). Làm ít video hơn hoặc nạp thêm.'))
        bad |= avail < total * 1.1
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    main(sys.argv[1:])
