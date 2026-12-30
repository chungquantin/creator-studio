import json,subprocess
from insts import I
from concurrent.futures import ThreadPoolExecutor
F=[q for q in I.values() if q['inst'].endswith('.dls')][0]['inst']
J={}
def g(n,pr,v,p,d,L,vel=110,vb=.05): J[n]=(L,[dict(inst=F,prog=pr,bank=v,gain=.7,pan=0,verb=vb,notes=[dict(t=.02,d=d,p=p,v=vel)])])
g('sea',122,0,60,14,15);g('rain',122,1,60,14,15);g('thunder',122,2,60,4,6,vb=.3);g('wind',122,3,60,14,15);g('stream',122,4,60,8,9);g('bubble',122,5,60,2,3)
g('bird',123,0,60,2.5,3);g('dog',123,1,60,1,1.5);g('gallop',123,2,60,2.5,3);g('bird2',123,3,60,2.5,3)
g('ring',124,0,60,1.4,2);g('ring2',124,1,60,1.4,2);g('creak',124,2,60,1.6,2.5,vb=.15);g('door',124,3,60,1,2,vb=.15);g('scr',124,4,60,1,1.5);g('windch',124,5,60,2.5,4,vb=.3)
g('heli',125,0,60,3,4);g('engine',125,1,60,3,4);g('carstop',125,2,60,2,3);g('carpass',125,3,60,2.5,3);g('crash',125,4,60,2,3,vb=.2);g('siren',125,5,60,2,3);g('trainl',125,6,60,14,15);g('jet',125,7,60,4,5);g('starship',125,8,60,4,5);g('burst',125,9,60,3,4)
g('clap',126,0,60,5,6,vb=.15);g('laugh',126,1,60,2.5,3,vb=.15);g('laugh2',126,1,64,2.5,3,vb=.15);g('laugh3',126,1,57,2.5,3,vb=.15);g('scream',126,2,60,2,2.5);g('punch',126,3,60,1,1.2);g('heart',126,4,60,3,3.5);g('foot',126,5,60,1,1.2);g('foot2',126,5,57,1,1.2)
g('gun',127,0,60,1,2,vb=.3);g('boom',127,3,60,3,4.5,vb=.4);g('boom2',127,3,55,3,4.5,vb=.4)
def m(n,i,notes,L,vb=.25):
    q=dict(I[i]);q.update(gain=.6,pan=0,verb=vb,notes=[dict(t=a,d=d,p=p,v=v) for a,d,p,v in notes]);q.setdefault('rel',.8);J.setdefault(n,[L,[]])[1].append(q)
m('gongs','orchkit',[(0.02,4,52,110)],6);m('cym','orchkit',[(0.02,3,49,105)],4);m('snap','kit',[(0.02,.3,38,115)],1)
m('ding','glock',[(0.02,1.5,84,100)],2);m('ding2','cel',[(0.02,1,88,95),(0.02,1,91,80)],2);m('win','cel',[(0.02,.3,76,95),(.09,.3,79,95),(.18,.3,83,98),(.27,1.2,88,105)],2.5);m('win','harp',[(.02+.03*k,1.4,p,80) for k,p in enumerate([64,67,71,76,79,83,88])],2.5)
m('spark','cel',[(.02+.055*k,.6,p,70+3*k) for k,p in enumerate([84,88,91,95,96,100,103])],2.2,.5);m('spark2','glock',[(.02+.05*k,.6,p,60) for k,p in enumerate([96,91,100,95,103])],2,.5)
m('gliss','harp',[(.02+.032*k,1.2,p,60+k) for k,p in enumerate([55,57,59,62,64,67,69,71,74,76,79,81,83,86,88,91])],2.6,.4);m('glissd','harp',[(.02+.035*k,1.2,p,72-k) for k,p in enumerate([91,88,86,83,81,79,76,74,71,69,67,64,62,59])],2.6,.4)
m('bigbell','tbell',[(0.02,4,53,105)],6,.5);m('bigbell2','tbell',[(0.02,4,57,95)],6,.5);m('tub','tubaS',[(.02,.35,43,100),(.32,.7,38,105)],1.6);m('wahwah','tbnS',[(.02,.3,58,95),(.34,.3,57,95),(.66,.3,56,95),(.98,.9,55,100)],2.6)
m('tick1','stick',[(0.02,.1,75,70)],.5,.05);m('wb','wood',[(0.02,.1,77,95)],.5,.1);m('wb2','wood',[(0.02,.1,72,95)],.5,.1);m('drumh','taiko',[(0.02,1,40,118)],2.4,.35);m('timpr','timp',[(.02+.055*k,.2,43,30+4*k) for k in range(20)],2.4,.3)
m('fan','tptS',[(.02,.12,67,95),(.16,.12,67,95),(.3,.8,72,105)],1.8);m('fan','brassS',[(.3,.7,60,95),(.3,.7,64,95),(.3,.7,67,95)],1.8)
m('hornb','tubaL',[(.02,2.2,34,105)],3.5,.5);m('hornb','tbnL',[(.02,2.2,46,85)],3.5,.5);m('toot','clS',[(.02,.2,69,110),(.02,.2,73,100)],.7,.1);m('toot2','clS',[(.02,.28,62,110),(.02,.28,66,100)],.7,.1)
m('bad1','harm',[(.02,.35,66,110),(.02,.35,67,110),(.25,.6,61,115),(.27,.6,62,100)],1.4,.1);m('bad2','harm',[(.02,.25,72,105),(.2,.25,68,105),(.38,.9,69,115),(.38,.9,70,110),(.4,.9,63,95)],1.8,.1);m('four','harm',[(.02,.42,57,88),(.5,.42,60,88),(.98,.42,62,92),(1.46,1.8,64,96)],4,.35);m('toot4','harm',[(.02,.5,64,90),(.5,.5,67,90),(1,1.2,69,95)],2.8,.25)
m('radio','sqr',[(.02,.12,84,70),(.2,.12,88,70)],.6,.05);m('koto1','koto',[(.02,1,74,95),(.1,1,79,95),(.18,1,81,95)],1.8,.3);m('zing','vln',[(.02,.2,86,90)],.7,.2)
def f(n):
    L,t=J[n];json.dump(dict(len=L,room=4,tracks=t),open(f'lib/{n}.json','w'));r=subprocess.run(['./band',f'lib/{n}.json',f'lib/{n}.wav'],capture_output=True,text=True);
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'lib/{n}.wav','-f','f32le','-ac','2','-ar','48000',f'lib/{n}.f32']);return n if r.returncode else ''
with ThreadPoolExecutor(5) as p: print('failed:',[x for x in p.map(f,J) if x],len(J))
A='/Library/Application Support/Logic/Alchemy Samples/Sound Effects/'
for n,p in (('waves','Ambience Nature/Crystal Clear Waves.wav'),('sticks','Foley/Small Wood Sticks.wav'),('drops','Natural/Water Drop/Droplets 02.wav')):
    subprocess.run(['ffmpeg','-v','error','-y','-i',A+p,'-f','f32le','-ac','2','-ar','48000',f'lib/{n}.f32'])
    print(n,subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',A+p],capture_output=True,text=True).stdout.strip())
subprocess.run(['ffmpeg','-v','error','-y','-i','blues_eleven.mp3','-f','f32le','-ac','2','-ar','48000','lib/blues.f32'])
