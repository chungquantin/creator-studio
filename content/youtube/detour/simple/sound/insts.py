S="/Library/Application Support/Logic/Sampler Instruments/";D="/System/Library/Components/CoreAudio.component/Contents/Resources/gs_instruments.dls"
import subprocess,os
G=subprocess.run(['find','/Library/Application Support/GarageBand/Instrument Library/Sampler/Sampler Instruments','/Library/Application Support/Logic/Sampler Instruments','-name','*.exs'],capture_output=True,text=True).stdout.split('\n')
def f(n): 
    c=[g for g in G if g.endswith('/'+n+'.exs')]
    return c[0] if c else None
R=dict(str='String Ensemble',hornL='French Horns Legato',hornS='French Horns Staccato',hsolo='French Horn Solo Legato',tubaS='Tuba Solo Staccato',tubaL='Tuba Solo Legato',tbnS='Trombones Staccato',tbnL='Trombones Legato',tptS='Trumpets Staccato',tptL='Trumpets Legato',brassS='Full Brass Staccato',brassL='Full Brass Legato',clS='Clarinet Solo Staccato',clL='Clarinet Solo Legato',flS='Flute Solo Staccato',flL='Flute Solo Legato',sax='Alto Sax',ubass='Upright Jazz Bass',ebass='Fingerstyle Electric Bass',piano='Steinway Grand Piano 2',gtr='Acoustic Guitar',strat='Vintage Strat',kit='SoCal Kit',tamb='AP v1 Tambourine',shk='AP v1 Shaker',clap='AP v1 Claps',cow='AP v1 Cowbell',stick='AP v1 Sticks')
I={k:dict(inst=f(v)) for k,v in R.items()}
def g(p,b=0): return dict(inst=D,prog=p,bank=b)
I.update(pizz=g(45),harp=g(46),timp=g(47),mar=g(12),xyl=g(13),cel=g(8),glock=g(9),vib=g(11),tbell=g(14),accord=g(21),harm=g(22),banjo=g(105),koto=g(107),shaku=g(77),pan=g(75),sham=g(106),fiddle=g(110),oboe=g(68),bsn=g(70),vln=g(40),cello=g(42),rec=g(74),whis=g(78),oca=g(79),taiko=g(116),wood=g(115),mtpt=g(59),orchkit=g(48,128),brush=g(40,128),std=g(0,128),ep=g(4),sqr=g(80),choir=g(52),shaz=g(111))
import exs
def zon(name,cafdir,groups=None,g0=1.0):
    p=f(name) if '/' not in name else S+name+'.exs'
    Z,G,SM=exs.parse(p); files=[]
    fs=subprocess.run(['find','/Library/Application Support/Logic/EXS Factory Samples','-name','*.caf'],capture_output=True,text=True).stdout.split('\n')
    def ff(n):
        n0=n.split('#')[0].replace('_consolidated.caf','')[:22]
        c=[x for x in fs if x and x.split('/')[-1].startswith(n0) and cafdir in x]; return c[0] if c else None
    files=[ff(n) for n in SM]; out=[]
    for z in Z:
        g=G[z['grp']] if 0<=z['grp']<len(G) else ('',None)
        if groups and not groups(g[0]): continue
        lv,hv=z['lv'],z['hv']
        if g[1]:
            b=bytes.fromhex(g[1]); lv=max(lv,b[5]); hv=min(hv,b[6])
        s,e=sorted((z['st'],z['en']))
        if files[z['smp']] and e>s: out.append(dict(f=z['smp'],r=z['root'],lo=z['lo'],hi=z['hi'],lv=lv,hv=hv,s=s,e=e,g=g0*10**(z['vol']/20)))
    return dict(inst='zone',files=[x or files[0] for x in files],zones=out)
I['piano']=zon('Steinway Grand Piano 2','Acoustic Pianos',lambda n:'pedal' not in n)
I['gtr']=zon('Acoustic Guitar','Acoustic Guitars',None)
I['kit']=zon('SoCal Kit','Drum Kit Designer/Stereo')
for k,n in dict(shk='Shaker',tamb='Tambourine',clap='Claps',cow='Cowbell',stick='Sticks').items(): I[k]=zon('AP v1 '+n,'Drum Kit Designer')
