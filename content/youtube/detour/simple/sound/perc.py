import json,subprocess
from insts import I
from concurrent.futures import ThreadPoolExecutor
L=[('kit',36),('kit',38),('kit',42),('kit',49),('kit',51),('shk',70),('tamb',54),('clap',39),('stick',75),('cow',56),('wood',76),('wood',72),('brush',38),('brush',42),('brush',51),('orchkit',38),('orchkit',49),('taiko',41),('taiko',52),('timp',45),('strat',55),('strat',60),('strat',64),('tubaL',40),('gtr',45),('gtr',60),('gtr',69)]
def f(a):
    i,p=a;q=dict(I[i]);q.update(gain=1,pan=0,verb=0,rel=1.2,notes=[dict(t=.1,d=.5,p=p,v=80)])
    n=f'p_{i}_{p}';json.dump(dict(len=1.6,room=3,tracks=[q]),open(n+'.json','w'))
    e=subprocess.run(['./band',n+'.json',n+'.wav'],capture_output=True,text=True)
    r=subprocess.run(['ffmpeg','-hide_banner','-i',n+'.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    g=lambda k:r.split(k+': ')[1].split(' ')[0] if k in r else 'ERR '+e.stderr[-80:]
    return f"{i}{p}: mean {g('mean_volume')} max {g('max_volume')}"
with ThreadPoolExecutor(6) as p: print('\n'.join(p.map(f,L)))
