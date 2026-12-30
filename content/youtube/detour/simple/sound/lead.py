import json,subprocess,re,score
from insts import I
from concurrent.futures import ThreadPoolExecutor
LEAD={'01open':'flL flS clS tptL','02sail':'hornL flL clS shaku','03beach':'oca bsn clS','03mkt':'flS tptS','04quest':'clS vib bsn hornL flL','05tech':'glock pizz','06diner':'vib mtpt koto flL','07net':'sqr flS clS bsn','09wu':'tptS flS tptL','10cards':'clL fiddle','11polio':'cello piano','12moon':'flS shaku oca flL','13lake':'hornL oca pan','14loss':'shaku cello','15train':'fiddle whis harm clL','16colum':'rec tptL tptS clS','16ellis':'fiddle','17war':'cello piano','18tea':'flS bsn hornL tptL tptS','19equal':'cello','21porch':'harm sax','22moon':'flL hornL shaku oca','23real':'flL cello hsolo vln','24tv':'xyl clS tptS flS'}
def vol(d,n):
    json.dump(d,open(f'z_{n}.json','w'));subprocess.run(['./band',f'z_{n}.json',f'z_{n}.wav'],capture_output=True)
    r=subprocess.run(['ffmpeg','-hide_banner','-i',f'z_{n}.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr.split('Summary')[-1];return float(re.search(r'I: +(\S+)',r)[1])
def f(c):
    d=json.load(open(f'c_{c.name}.json'));nm=[]
    from comp import PERC
    for i,N in c.T.items(): nm+= [i]*(1 if i not in PERC else len({x['p'] for x in N}))
    L=LEAD[c.name].split();a={**d,'tracks':[t for t,n in zip(d['tracks'],nm) if n in L]};b={**d,'tracks':[t for t,n in zip(d['tracks'],nm) if n not in L]}
    x,y=vol(a,c.name+'L'),vol(b,c.name+'B');return f'{c.name} {x-y:+.0f}'
with ThreadPoolExecutor(4) as p: print('melody minus backing (dB):',' | '.join(p.map(f,[c for c in score.C if c.name in LEAD])))
