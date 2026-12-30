import json,subprocess,array,math,re
from insts import I
from concurrent.futures import ThreadPoolExecutor
S=json.load(open('cues.json'));U={}
import glob
import score
for c in score.C:
    for i,N in c.T.items():
        for x in N: U.setdefault(i,[]).append(x['p'])
skip={'kit','shk','tamb','clap','stick','cow','wood','brush','orchkit','taiko','timp'}
def f(i):
    P=sorted(U[i]);ps=sorted({P[0],P[len(P)//4],P[len(P)//2],P[3*len(P)//4],P[-1]});q=dict(I[i]);q.update(gain=1,pan=0,verb=0,notes=[dict(t=.1+k*1.5,d=1.2,p=p,v=85) for k,p in enumerate(ps)]);q.setdefault('rel',.2)
    json.dump(dict(len=.3+1.5*len(ps),room=3,tracks=[q]),open(f'q_{i}.json','w'));subprocess.run(['./band',f'q_{i}.json',f'q_{i}.wav'],capture_output=True)
    r=subprocess.run(['ffmpeg','-v','error','-i',f'q_{i}.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout;a=array.array('f',r);o=[]
    for k,p in enumerate(ps):
        s=int((.1+k*1.5+.28)*16000);w=a[s:s+3200];e=sum(x*x for x in w)
        if e<1e-5: o.append(f'{p}:SILENT');continue
        f0=440*2**((p-69)/12);best=None
        for sh in(-12,0,12):
            for ct in range(-140,141,10):
                L=16000/(f0*2**(sh/12+ct/1200));n=int(L);fr=L-n
                if n+1>=1500 or n<2: continue
                m=len(w)-n-1;v=sum(w[j]*(w[j+n]*(1-fr)+w[j+n+1]*fr) for j in range(0,m,2))/(m/2)
                if best is None or v>best[0]*1.04: best=(v,sh,ct)
        v,sh,ct=best;o.append(f"{p}:{sh:+d}st{ct:+d}c" if abs(ct)>25 or sh else f'{p}:ok')
    return i,o
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(6) as p:
        for i,o in p.map(f,[i for i in U if i not in skip]): print(i,' '.join(o),end=' | ')
