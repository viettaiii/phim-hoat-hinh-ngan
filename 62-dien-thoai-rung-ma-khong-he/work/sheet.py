import glob, subprocess
fs = sorted(glob.glob('stills/s/f*.jpg'))
for i in range(0, len(fs), 24):
    part = fs[i:i+24]
    open('work/list.txt', 'w').write(''.join(f"file '../{f}'\n" for f in part))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'work/list.txt', '-vf', 'scale=270:480,tile=8x3:padding=6:color=white', '-frames:v', '1', f'work/sheet{i//24}.jpg'], check=True)
    print(f'work/sheet{i//24}.jpg')
