import sys,glob,re,subprocess
d=sys.argv[1]
fs=sorted(glob.glob(d+'/f*.jpg'),key=lambda p:int(re.search(r'f(\d+)',p).group(1)))
for gi in range(0,len(fs),12):
    g=fs[gi:gi+12]; n=len(g)
    args=['ffmpeg','-loglevel','error','-y']
    for f in g: args+=['-i',f]
    fc=''.join(f'[{i}:v]scale=640:360[s{i}];' for i in range(n))+''.join(f'[s{i}]' for i in range(n))+f'xstack=inputs={n}:layout='+'|'.join(f'{(i%3)*640}_{(i//3)*360}' for i in range(n))
    args+=['-filter_complex',fc,f'{d}/sheet{gi//12}.jpg']
    subprocess.run(args)
    print(gi//12,[int(re.search(r'f(\d+)',p).group(1))/30 for p in g])
