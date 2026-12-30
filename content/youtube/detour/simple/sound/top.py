import json
from caps import *
C=json.load(open('caps.json'));B=json.load(open('boxes.json'));A=json.load(open('../lost/audit.json'));H={};U={}
for r in A:
    if r['id'].startswith('bake') or r['id'] not in pos or 'TEA' in r['s'] or 'TAXI' in r['s']: continue
    t=seg(r['id'])+r['t']-ix[r['id']][0];x,y,w,h=r['box'];l,rr,t0,b=x+r['pl'],x+w-r['pr'],y+r['pt'],y+h-r['pb']
    for i,c in enumerate(C):
        if c[0]<=t<c[1]:
            q=B[str(i)];ox=min(rr,q[2])-max(l,q[0]);hh=1052-q[1]
            if ox>12 and min(b,q[3])-max(t0,q[1])>35: H.setdefault(i,set()).add(r['s'])
            if ox>12 and min(b,28+hh)-t0>6: U.setdefault(i,set()).add(r['s'])
T=[]
for i in H: print(i,C[i][3],H[i],'TOP BLOCKED '+str(U[i]) if i in U else 'top free'); i in U or T.append(i)
json.dump(T,open('top.json','w'))
