import json,re
from edl import *
def build():
    E=[]
    for l in open('story.txt'):
        l=l.strip()
        if l: i,t=l.split(' ',1);assert i in pos,i;E.append((i,t))
    assert [e[0] for e in E]==sorted([e[0] for e in E],key=order.index)
    kept=[s for s in order if s in pos];cards=[p[3]/24 for p in P if p[0]=='card'];C=[];bad=[]
    for k,(i,t) in enumerate(E):
        if t=='-': continue
        a=seg(i);b=seg(E[k+1][0]) if k+1<len(E) else seg('20k')
        for c in cards:
            if a<c<b: b=c
        pp=t.split(' / ');n=[len(re.sub(r'^\[.\] ','',p))+12 for p in pp];x=a+.12;tot=b-a-.2
        for p,m in zip(pp,n):
            d=tot*m/sum(n);g=re.match(r'\[(.)\] ',p);z=re.sub(r'^\[.\] ','',p);y=x+min(d-.06,max(3.2,len(z)/9+1.6))
            C.append([round(x,3),round(y,3),g and g[1] or '',z,i]);x+=d
            if len(z)/(y-C[-1][0])>16: bad.append((i,round(len(z)/(y-C[-1][0]),1),round(d,1),z))
    return C,bad
if __name__=='__main__':
    C,bad=build();json.dump(C,open('caps.json','w'));L=sorted(len(c[3])/(c[1]-c[0]) for c in C)
    print(len(C),'captions',sum(len(c[3].split()) for c in C),'words, median chars/s',round(L[len(L)//2],1),'longest',max(len(c[3]) for c in C),'overlaps',sum(a[1]>b[0] for a,b in zip(C,C[1:])))
    for x in bad: print(*x)
