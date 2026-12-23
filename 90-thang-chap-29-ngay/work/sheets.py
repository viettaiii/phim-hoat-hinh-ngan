import glob,subprocess,sys,re
run=sys.argv[1]; out=sys.argv[2]
fs=sorted(glob.glob(run+'/f*.jpg'),key=lambda p:int(re.search(r'f(\d+)',p).group(1)))
for i in range(0,len(fs),12):
    ch=fs[i:i+12]
    inp=[]
    for f in ch: inp+=['-i',f]
    n=len(ch)
    flt=''.join(f'[{k}:v]scale=640:360[v{k}];' for k in range(n))+''.join(f'[v{k}]' for k in range(n))+f'xstack=inputs={n}:layout='+'|'.join(f'{(k%3)*648}_{(k//3)*368}' for k in range(n))
    subprocess.run(['ffmpeg','-v','error','-y']+inp+['-filter_complex',flt,'-frames:v','1','-q:v','3',f'{out}/s{i//12:02d}.jpg'],check=True)
