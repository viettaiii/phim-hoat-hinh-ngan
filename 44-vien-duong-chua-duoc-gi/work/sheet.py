import glob,subprocess,sys
d=sys.argv[1]; out=sys.argv[2]
fs=sorted(glob.glob(d+'/f*.jpg'))
for i in range(0,len(fs),9):
    ch=fs[i:i+9]; n=len(ch)
    cmd=['ffmpeg','-y','-loglevel','error']
    for f in ch: cmd+=['-i',f]
    inp=''.join(f'[{k}:v]scale=800:450,drawtext=text={ch[k][-9:-4]}:x=8:y=8:fontsize=28:fontcolor=white:box=1:boxcolor=black@0.6[v{k}];' for k in range(n))
    st=''.join(f'[v{k}]' for k in range(n))
    cmd+=['-filter_complex',inp+st+f'xstack=inputs={n}:layout='+'|'.join(f'{(k%3)*800}_{(k//3)*450}' for k in range(n)),f'{out}/s{i//9:02d}.jpg']
    r=subprocess.run(cmd,capture_output=True,text=True)
    if r.returncode: print(r.stderr[:400]); break
