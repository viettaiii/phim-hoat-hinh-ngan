import glob,re,subprocess,os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
fs=sorted(glob.glob('stills/q/f*.jpg'),key=lambda p:int(re.search(r'f(\d+)',p).group(1)))
for gi in range(0,len(fs),16):
    g=fs[gi:gi+16]; n=len(g); args=['ffmpeg','-loglevel','error','-y']
    for f in g: args+=['-i',f]
    fc=''.join(f'[{i}:v]scale=270:480[s{i}];' for i in range(n))+''.join(f'[s{i}]' for i in range(n))+f'xstack=inputs={n}:fill=black:layout='+'|'.join(f'{(i%8)*270}_{(i//8)*480}' for i in range(n))
    subprocess.run(args+['-filter_complex',fc,f'work/sheet{gi//16}.jpg'])
