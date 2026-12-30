import json,subprocess,hashlib,re
from insts import I
from concurrent.futures import ThreadPoolExecutor
F=[q for q in I.values() if q['inst'].endswith('.dls')][0]['inst']
T=[(122,v) for v in range(6)]+[(123,v) for v in range(4)]+[(124,v) for v in range(6)]+[(125,v) for v in range(10)]+[(126,v) for v in range(6)]+[(127,v) for v in range(4)]
def f(a):
    pr,v=a;n=f'lib/g{pr}_{v}';json.dump(dict(len=3.5,room=3,tracks=[dict(inst=F,prog=pr,bank=v,gain=1,pan=0,verb=0,notes=[dict(t=.05,d=2.5,p=60,v=110)])]),open(n+'.json','w'))
    subprocess.run(['./band',n+'.json',n+'.wav'],capture_output=True)
    r=subprocess.run(['ffmpeg','-hide_banner','-i',n+'.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    m=re.search(r'mean_volume: (\S+).*?max_volume: (\S+)',r,re.S)
    z=subprocess.run(['ffmpeg','-v','error','-i',n+'.wav','-af','aresample=2000','-f','md5','-'],capture_output=True,text=True).stdout[4:9]
    return f"{pr}/{v} {m[1]} {m[2]} {z}"
with ThreadPoolExecutor(5) as p: print(' | '.join(p.map(f,T)))
