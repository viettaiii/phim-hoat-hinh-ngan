import glob, subprocess
fs = sorted(glob.glob('stills/f*.jpg'))
for i in range(0, len(fs), 18):
    g = fs[i:i+18]; n = len(g); args = []
    for f in g: args += ['-i', f]
    flt = ''.join(f'[{k}]scale=270:480[s{k}];' for k in range(n)) + ''.join(f'[s{k}]' for k in range(n)) + f'xstack=inputs={n}:layout=' + '|'.join(f'{(k%6)*270}_{(k//6)*480}' for k in range(n)) + ':fill=black'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *args, '-filter_complex', flt, '-frames:v', '1', f'work/sheet{i//18}.jpg'], check=True); print(f'work/sheet{i//18}.jpg')
