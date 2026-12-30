import json,subprocess,re
from insts import I
names=list(I)
from concurrent.futures import ThreadPoolExecutor
def one(n):
    i=I[n]
    if not i['inst']: return n,'MISSING'
    ps=[36,38,42,49,45,56,70,54,39] if n in('kit','orchkit','brush','std') else [36,43,48,55,60,67,72,79,84]
    json.dump(dict(len=len(ps)*.6+.6,tracks=[dict(i,gain=1.0,verb=0,notes=[dict(t=k*.6,d=.5,p=p,v=90) for k,p in enumerate(ps)])]),open(f't_{n}.json','w'))
    r=subprocess.run(['./band',f't_{n}.json',f't_{n}.wav'],capture_output=True,text=True)
    out=[]
    for k in range(len(ps)):
        x=subprocess.run(['ffmpeg','-hide_banner','-ss',str(k*.6),'-t','0.5','-i',f't_{n}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        m=re.search(r'mean_volume: (\S+)',x); out.append(m.group(1) if m else '?')
    return n,(r.stdout+r.stderr).strip()[:90].replace('ok t_'+n+'.wav','')+' '+' '.join(out)
with ThreadPoolExecutor(5) as p:
    for n,o in p.map(one,names): print(n.ljust(8),o)
