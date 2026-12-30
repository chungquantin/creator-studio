
import json,subprocess,sys,re
from concurrent.futures import ThreadPoolExecutor
C=json.load(open('cues.json'));w=sys.argv[1:]
def f(c):
    n=c['n'];e=subprocess.run(['./band',f'c_{n}.json',f'c_{n}.wav'],capture_output=True,text=True)
    r=subprocess.run(['ffmpeg','-hide_banner','-i',f'c_{n}.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary')[-1]
    g=lambda k:float(re.search(k+r':\s+(-?[\d.]+|-inf)',r)[1])
    c['I']=g('I');c['P']=g('Peak');return f"{n}: I {c['I']} LRA {g('LRA')} peak {c['P']} {e.stderr[-120:] if e.returncode else ''}"
with ThreadPoolExecutor(5) as p: print('\n'.join(p.map(f,[c for c in C if not w or c['n'] in w])))
if not w: json.dump(C,open('cues_m.json','w'))
