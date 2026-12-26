#!/usr/bin/env python3
"""Kiểm tra số đo của giọng đọc trước khi dựng. Dùng: audio_check.py <thư mục video>... 
Đo: thời lượng, từ/giây so với kịch bản, độ lớn, đỉnh, mẫu bị cắt đỉnh, khoảng lặng dài/ngắt giữa câu.
Không thay được việc nghe: không biết đọc sai chữ hay số. Thoát mã 1 nếu có mục FAIL."""
import sys, os, re, subprocess, array

def run(a): return subprocess.run(a, capture_output=True, text=True).stderr

def check(d):
    v = os.path.join(d, 'voice.mp3'); s = os.path.join(d, 'script.txt')
    res = []; fail = False
    def add(ok, msg):
        nonlocal fail
        res.append(('OK  ' if ok is True else 'WARN' if ok is None else 'FAIL') + ' ' + msg)
        if ok is False: fail = True
    if not os.path.exists(v): return ['FAIL thiếu voice.mp3'], True
    dur = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',v],capture_output=True,text=True).stdout)
    words = len(re.findall(r'\w+', open(s, encoding='utf-8').read())) if os.path.exists(s) else 0
    rate = words / dur if dur else 0
    add(dur <= 175, f'thời lượng {dur:.1f}s (Shorts tối đa 180s)')
    if words: add(3.2 <= rate <= 4.5 or None, f'{words} từ, {rate:.2f} từ/giây (VieNeu khoảng 3,85; lệch nhiều thì có thể bị bỏ/đọc thừa)')
    e = run(['ffmpeg','-hide_banner','-nostats','-i',v,'-af','ebur128=peak=true','-f','null','-'])
    I = re.findall(r'I:\s+(-?[\d.]+) LUFS', e); P = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', e)
    if I: add(-26 <= float(I[-1]) <= -14 or None, f'độ lớn {I[-1]} LUFS')
    if P: add(None if float(P[-1]) > -1 else True, f'đỉnh {P[-1]} dBFS' + (' (> -1, hạ khi dựng)' if float(P[-1]) > -1 else ''))
    raw = subprocess.run(['ffmpeg','-v','error','-i',v,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    a = array.array('h'); a.frombytes(raw[:len(raw)//2*2])
    clip = sum(1 for x in a if abs(x) >= 32700)
    add(True if clip == 0 else (None if clip < 20 else False), f'mẫu bị cắt đỉnh: {clip}')
    sil = run(['ffmpeg','-hide_banner','-i',v,'-af','silencedetect=noise=-38dB:d=0.7','-f','null','-'])
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', sil)]; du = [float(x) for x in re.findall(r'silence_duration: ([\d.]+)', sil)]
    mid = [(t, l) for t, l in zip(st, du) if t > 0.5 and t + l < dur - 0.5]
    longest = max([l for _, l in mid], default=0)
    add(longest <= 2.5 or None, f'khoảng lặng giữa bài ≥0,7s: {len(mid)} chỗ, dài nhất {longest:.1f}s' + ''.join(f' [{t:.0f}s:{l:.1f}]' for t, l in mid if l > 1.5))
    add(None if st and st[0] < 0.1 and du and du[0] > 1.0 else True, 'đầu file không im lặng quá 1s')
    return res, fail

bad = False
for d in sys.argv[1:]:
    r, f = check(d); bad |= f
    print('==', d); print('\n'.join(r))
print('\nLưu ý: công cụ chỉ đo số; chưa kiểm được đọc đúng chữ/số, cần người nghe.')
sys.exit(1 if bad else 0)
