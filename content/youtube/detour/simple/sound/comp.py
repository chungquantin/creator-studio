import random,json,re,subprocess,sys
from insts import I
LEV={}
for l in open('lev.txt'):
    p=l.split();v=[float(x) for x in p[1:] if re.match(r'^-\d',x) and float(x)>-60]
    if v: LEV[p[0]]=sorted(v)[len(v)//2]
SC=dict(maj=[0,2,4,5,7,9,11],min=[0,2,3,5,7,8,10],dor=[0,2,3,5,7,9,10],mix=[0,2,4,5,7,9,10],hm=[0,2,3,5,7,8,11])
Q={'':[0,4,7],'m':[0,3,7],'7':[0,4,7,10],'m7':[0,3,7,10],'M7':[0,4,7,11],'dim':[0,3,6],'sus':[0,5,7],'6':[0,4,7,9],'9':[0,4,7,10,14],'add9':[0,4,7,14],'m9':[0,3,7,10,14],'5':[0,7]}
RN={'I':0,'II':2,'III':4,'IV':5,'V':7,'VI':9,'VII':11,'bII':1,'bIII':3,'bV':6,'bVI':8,'bVII':10}
def chord(s,key):  # roman root:quality, e.g. 'VI:m7'
    r,q=(s.split(':')+[''])[:2]; return (key+RN[r])%12,Q[q]
class Cue:
    def __init__(s,name,a,b,lufs=-22,room=3,seed=1,fin=.02,fout=.8,tail=2.5):
        s.name,s.a,s.b,s.lufs,s.room,s.fin,s.fout,s.tail=name,a,b,lufs,room,fin,fout,tail;s.T={};s.r=random.Random(seed);s.mixv={};s.chk=[]
    def n(s,i,t,d,p,v,hum=.007):
        if v<=0 or t>=s.b+s.tail: return
        while p>108:p-=12
        while p<21:p+=12
        t=max(0,t-s.a+(s.r.gauss(0,hum) if hum else 0));s.T.setdefault(i,[]).append(dict(t=round(t,4),d=round(max(.04,d),4),p=int(p),v=int(max(1,min(127,v+s.r.randint(-5,5))))))
    def mix(s,**k): s.mixv.update(k)
    def out(s):
        tr=[]
        for i,N in s.T.items():
            base=i;g=s.mixv.get(i,0);pan,vb=DP.get(base,(0,.25))
            groups=[(None,N)] if base not in PERC else [(p,[x for x in N if x['p']==p]) for p in sorted({x['p'] for x in N})]
            for p,M in groups:
                if p is None: db=-25-LEV.get(base,-28)
                else:
                    pk,tg=PERC[base].get(p,PERC[base][None]);db=tg-pk
                q=dict(I[base]);q.update(gain=min(14,10**((db+g-7)/20))#HEADROOM
                    ,pan=pan,verb=vb,notes=sorted(M,key=lambda x:x['t']));q.setdefault('rel',.25)
                if base=='piano':q['rel']=.45
                if base in PERC:q['rel']=1.2
                tr.append(q)
        json.dump(dict(len=s.b-s.a+s.tail,room=s.room,tracks=tr),open(f'c_{s.name}.json','w'))
PERC=dict(kit={36:(-5,-9),38:(-14,-11),42:(-16.5,-22),49:(-15.7,-14),51:(-13.5,-20),None:(-14,-14)},shk={None:(-19.6,-24)},tamb={None:(-7.4,-22)},clap={None:(-6.3,-16)},stick={None:(-11,-18)},cow={None:(-9,-18)},wood={None:(-17.2,-18)},brush={38:(-26,-17),42:(-24.5,-22),51:(-19.2,-21),None:(-24,-20)},orchkit={38:(-14.5,-15),49:(-15.9,-13),None:(-15,-15)},taiko={None:(-18.3,-11)},timp={None:(-15.8,-11)})
DP=dict(str=(0,.35),flL=(-.25,.35),flS=(-.25,.3),clL=(.2,.25),clS=(.2,.25),hornL=(-.3,.4),hsolo=(-.3,.4),tptL=(.3,.3),tptS=(.3,.3),tbnL=(.35,.3),tbnS=(.35,.3),brassL=(.1,.35),brassS=(.1,.3),tubaS=(.15,.2),ubass=(0,.06),ebass=(0,.04),piano=(-.1,.22),gtr=(-.35,.15),strat=(.35,.15),kit=(0,.12),shk=(.4,.1),tamb=(-.4,.15),clap=(.1,.2),stick=(.3,.15),cow=(.3,.1),pizz=(.25,.28),harp=(-.35,.35),mar=(.35,.22),xyl=(.3,.2),cel=(.3,.35),glock=(.35,.3),vib=(.3,.25),koto=(-.35,.25),shaku=(.15,.4),fiddle=(.25,.25),cello=(.15,.35),vln=(-.2,.35),accord=(.25,.25),harm=(0,.25),banjo=(.45,.12),oboe=(.1,.3),bsn=(.25,.25),rec=(-.2,.25),oca=(.3,.4),whis=(.15,.3),taiko=(0,.3),timp=(0,.35),wood=(.3,.2),orchkit=(0,.3),brush=(0,.12),ep=(-.15,.2),sqr=(.2,.2),mtpt=(.2,.25),sax=(.15,.2),choir=(0,.45),pan=(-.15,.35))
class Sec:
    """one stretch of film: whole bars squeezed to fit exactly between two times"""
    def __init__(s,c,a,b,bpm,ch,key=60,mode='maj',bt=4,sw=0,bars=None):
        s.c,s.a,s.b,s.key,s.mode,s.bt,s.sw=c,a,b,key,mode,bt,sw
        s.bars=bars or max(1,round((b-a)*bpm/60/bt));s.sp=(b-a)/(s.bars*bt);ch=ch.split()
        s.ch=[[chord(x,key%12) for x in ch[k%len(ch)].split('/')] for k in range(s.bars)]
    def t(s,x):
        if s.sw:
            f=x%1
            if abs(f-.5)<.01:x+=s.sw
        return s.a+x*s.sp
    def cat(s,bar,beat=0):
        l=s.ch[min(bar,s.bars-1)];return l[min(len(l)-1,int(beat*len(l)/s.bt))]
    def add(s,i,x,d,p,v,**k): s.c.n(i,s.t(x),d*s.sp,p,v,**k)
    def deg(s,tok):
        m=re.match(r'(\d+)([#b]?)([+-]*)',tok);d=int(m[1])-1;p=s.key+SC[s.mode][d%7]+12*(d//7);p+={'#':1,'b':-1,'':0}[m[2]]
        return p+12*(m[3].count('+')-m[3].count('-'))
    def mel(s,i,line,v=80,oct=0,bar=0,leg=.95,upto=None,end=True):
        x=bar*s.bt;lim=(upto or s.bars)*s.bt
        for tk in line.replace('|',' ').split():
            a,d=tk.split(':');d=float(d)
            if x>=lim: break
            if a!='r':
                acc=6 if x%s.bt==0 else 0;s.add(i,x,min(d,lim-x)*leg,s.deg(a)+12*oct,v+acc)
                if x%2==0 and d>=1:
                    r,q=s.cat(int(x//s.bt),x%s.bt);pc=(s.deg(a)-r)%12;s.c.chk.append(pc in [z%12 for z in q] or pc in(2,9,10,14%12))
            x+=d
        return x/s.bt
    def rep(s,i,line,v=80,oct=0,**k):
        L=sum(float(t.split(':')[1]) for t in line.replace('|',' ').split())/s.bt;b=k.pop('bar',0);e=k.get('upto',s.bars)
        while b<e: s.mel(i,line,v,oct,bar=int(b),**k);b+=L
    def voice(s,bar,lo,hi,beat=0,n=4):
        r,q=s.cat(bar,beat);P=[p for p in range(lo,hi+1) if (p-r)%12 in [z%12 for z in q]]
        if len(P)<=n:return P
        k=max(1,len(P)//n);return P[::k][:n]
    def pad(s,i,v=55,lo=55,hi=74,n=4,b0=0,b1=None,arc=0):
        for b in range(b0,b1 or s.bars):
            m=len(s.ch[b])
            for h in range(m):
                for p in s.voice(b,lo,hi,h*s.bt/m,n): s.add(i,b*s.bt+h*s.bt/m,s.bt/m*1.02,p,v+arc*b/max(1,s.bars-1),hum=.015)
    def root(s,b,beat=0,lo=36):
        r,q=s.cat(b,beat);p=lo+(r-lo)%12;return p
    def bass(s,i,pat='1.5.',v=80,lo=36,b0=0,b1=None,ln=.8):
        """pat: one char per equal step; 1 3 5 8 chord notes, . rest"""
        for b in range(b0,b1 or s.bars):
            st=s.bt/len(pat)
            for k,c in enumerate(pat):
                if c=='.':continue
                r,q=s.cat(b,k*st);p=lo+(r-lo)%12;s.add(i,b*s.bt+k*st,st*ln,p+{'1':0,'3':q[1] if len(q)>2 else 7,'5':q[2] if len(q)>2 else 7,'8':12,'6':9,'7':10}[c],v+(8 if k==0 else 0))
    def walk(s,i='ubass',v=88,lo=34,b0=0,b1=None):
        p=None
        for b in range(b0,b1 or s.bars):
            for k in range(s.bt):
                r,q=s.cat(b,k);tg=[x for x in range(lo,lo+22) if (x-r)%12 in [z%12 for z in q]]
                if k==0 or p is None: p=min([x for x in tg if (x-r)%12==0],key=lambda x:abs(x-(p or lo+8)))
                elif k==s.bt-1 and b+1<s.bars: n=lo+(s.cat(b+1)[0]-lo)%12;n=min((n,n+12),key=lambda x:abs(x-p));p=n+s.c.r.choice([-1,1,2])
                else: p=min([x for x in tg if x!=p] ,key=lambda x:abs(x-p-s.c.r.choice([4,-4,5])))
                s.add(i,b*s.bt+k,.92,p,v)
    def arp(s,i,pat='02134312',st=.5,v=60,lo=60,hi=84,b0=0,b1=None,ln=1.6):
        for b in range(b0,b1 or s.bars):
            for k in range(int(s.bt/st)):
                c=pat[k%len(pat)]
                if c=='.':continue
                r,q=s.cat(b,k*st);P=[p for p in range(lo,hi+1) if (p-r)%12 in [z%12 for z in q]];s.add(i,b*s.bt+k*st,st*ln,P[int(c)%len(P)],v+(6 if k*st%s.bt==0 else 0))
    def chop(s,i,pat='.x.x',v=60,lo=55,hi=72,n=3,b0=0,b1=None,ln=.4,strum=0):
        st=s.bt/len(pat)
        for b in range(b0,b1 or s.bars):
            for k,c in enumerate(pat):
                if c=='.':continue
                for j,p in enumerate(s.voice(b,lo,hi,k*st,n)): s.add(i,b*s.bt+k*st+j*strum,st*(ln if c=='x' else ln*3),p,v+(8 if c=='X' else 0))
    def dr(s,i,p,pat,v=80,b0=0,b1=None,ln=.3):
        st=s.bt/len(pat)
        for b in range(b0,b1 or s.bars):
            for k,c in enumerate(pat):
                if c!='.': s.add(i,b*s.bt+k*st,ln,p,v*{'x':1,'X':1.25,'o':.62,'-':.4}[c],hum=.004)
    def improv(s,i,v=78,lo=64,hi=84,b0=0,b1=None,dens=.6,sw=True):
        """phrases that land on chord notes, breathe every second bar"""
        R=s.c.r;p=R.choice(s.voice(b0,lo+4,hi-4,0,5));sc=[(s.key+z)%12 for z in SC[s.mode]]
        for b in range(b0,b1 or s.bars):
            x=0 if (b-b0)%2==0 else R.choice([0,.5,1]);end=s.bt if (b-b0)%2==0 else s.bt-R.choice([1,1.5])
            while x<end:
                d=R.choice([.5,.5,.5,1,1,1.5] if dens>.5 else [1,1,1.5,2]);d=min(d,end-x);r,q=s.cat(b,x);T=[z%12 for z in q]
                if x%1==0: P=[z for z in range(lo,hi+1) if (z-r)%12 in T]
                else: P=[z for z in range(lo,hi+1) if z%12 in sc]
                P=[z for z in P if 0<abs(z-p)<=5] or P;p=R.choice(P)
                if R.random()<.86: s.add(i,x+b*s.bt,d*.85,p,v+(6 if x%1==0 else -4))
                x+=d
    def hit(s,insts,x=None,v=105,d=1.2,lo=40,hi=79,ch=None):
        x=s.bars*s.bt if x is None else x;r,q=ch and chord(ch,s.key%12) or s.cat(int(min(s.bars-1,x//s.bt)))
        for i in insts:
            if i in('taiko','timp'):s.add(i,x,d,36+(r if i=='timp' else 9),v)
            elif i=='crash':s.add('kit',x,3,49,v)
            elif i=='gongk':s.add('orchkit',x,3,49,v)
            elif i in('ubass','tubaS','ebass'):s.add(i,x,d,36+(r-36)%12,v)
            else:
                for p in [z for z in range(lo,hi+1) if (z-r)%12 in [k%12 for k in q]][::2][:5]:s.add(i,x,d,p,v)
HOME="5-:1 1:1 2:1 3:1 | 5:2 3:1 2:1 | 1:1.5 2:.5 3:1 1:1 | 2:4 | 5-:1 1:1 2:1 3:1 | 6:2 5:1 3:1 | 2:1.5 3:.5 2:1 7-:1 | 1:4"; HOMEc="I VI:m IV V I IV V I"
CITY="5:.5 6:.5 8:1 6:.5 5:.5 3:1 | 2:.5 3:.5 5:1 3:2 | 5:.5 6:.5 8:1 9:.5 8:.5 6:1 | 5:3 r:1 | 6:.5 8:.5 9:1 8:.5 6:.5 5:1 | 3:.5 5:.5 6:1 5:2 | 3:.5 2:.5 1:1 2:.5 3:.5 5:1 | 1:3 r:1"; CITYc="I VI:m IV V IV I II:m/V I"
SAIL="1:.75 1:.25 5:1 4:.5 3:.5 4:1 | 5:3 r:1 | 5:.75 5:.25 7:1 6:.5 5:.5 4:1 | 5:3 r:1 | 8:1.5 7:.5 6:1 5:1 | 4:1.5 5:.5 3:2 | 4:.5 3:.5 2:1 3:.5 2:.5 7-:1 | 1:3 r:1"; SAILc="I:m I:m bVII I:m bVI IV:m V I:m"
SNK="1:.5 r:.5 3:.5 r:.5 5:.5 4#:.5 5:1 | r:1 5:.5 4:.5 3:.5 2:.5 1:1 | 4:.5 r:.5 6:.5 r:.5 8:.5 7:.5 6:1 | 5:.5 4#:.5 5:1 r:2 | 8:.5 r:.5 7:.5 r:.5 6:.5 5:.5 4:1 | r:1 3:.5 4:.5 5:.5 3:.5 1:1 | 2:.5 3:.5 4:.5 2:.5 7-:1 5-:1 | 1:1 r:3"; SNKc="I:m I:m IV:m V:7 IV:m I:m V:7 I:m"
