import glob, subprocess, os
fs = sorted(glob.glob('stills/f*.jpg'))
for n in range(0, len(fs), 20):
    part = fs[n:n+20]
    args = sum([['-i', f] for f in part], [])
    fc = ''.join(f'[{i}]scale=480:270[s{i}];' for i in range(len(part)))
    lay = '|'.join(f'{(i%4)*480}_{(i//4)*270}' for i in range(len(part)))
    fc += ''.join(f'[s{i}]' for i in range(len(part))) + f'xstack=inputs={len(part)}:layout={lay}:fill=black'
    subprocess.run(['ffmpeg','-v','error','-y',*args,'-filter_complex',fc,f'work/sheet{n//20}.jpg'], check=True)
    print(f'work/sheet{n//20}.jpg')
