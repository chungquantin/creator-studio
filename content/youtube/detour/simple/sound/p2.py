import json,subprocess,array,sys
from insts import I
def test(i,ps):
    q=dict(I[i]);q.update(gain=1,pan=0,verb=0,notes=[dict(t=.1+k*1.5,d=1.2,p=p,v=85) for k,p in enumerate(ps)]);q.setdefault('rel',.2)
    json.dump(dict(len=.3+1.5*len(ps),room=3,tracks=[q]),open(f'q_{i}.json','w'));subprocess.run(['./band',f'q_{i}.json',f'q_{i}.wav'],capture_output=True)
    r=subprocess.run(['ffmpeg','-v','error','-i',f'q_{i}.wav','-ac','1','-ar','24000','-f','f32le','-'],capture_output=True).stdout;a=array.array('f',r);o=[]
    for k,p in enumerate(ps):
        s=int((.1+k*1.5+.25)*24000);w=a[s:s+3600]
        R=[]
        for ct in range(-1150,1160,20):
            L=24000/(440*2**((p-69)/12)*2**(ct/1200));n=int(L);fr=L-n
            m=len(w)-n-1
            if m<800: continue
            num=sum(w[j]*(w[j+n]*(1-fr)+w[j+n+1]*fr) for j in range(0,m,2));d=(sum(w[j]**2 for j in range(0,m,2))*sum(w[j+n]**2 for j in range(0,m,2)))**.5
            R.append((num/(d or 1),ct))
        R.sort(reverse=True);o.append(f"{p}:{R[0][1]:+d}c({R[0][0]:.2f})")
    print(i,' '.join(o))
for i,ps in dict(piano=[40,47,54,60,64,70,79],gtr=[45,53,60,72]).items(): test(i,ps)
