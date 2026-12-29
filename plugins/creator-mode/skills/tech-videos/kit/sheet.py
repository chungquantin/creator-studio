import sys,subprocess
pre,cols,out=sys.argv[1],int(sys.argv[2]),sys.argv[3];ts=sys.argv[4:]
a=['ffmpeg','-nostdin','-v','error','-y']
for t in ts:a+=['-i',f'{pre}-{t}.jpg']
f=';'.join(f'[{i}]scale=330:-1[a{i}]' for i in range(len(ts)))+';'+''.join(f'[a{i}]' for i in range(len(ts)))+f'xstack=inputs={len(ts)}:fill=gray:layout='+'|'.join(f'{i%cols*330}_{i//cols*587}' for i in range(len(ts)))
subprocess.run(a+['-filter_complex',f,out],check=True)
