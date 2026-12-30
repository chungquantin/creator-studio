import json,re
S=json.load(open('../lost/snd/shots.json'));ix={s:(a,b) for s,a,b in S};order=[s for s,_,_ in S];q=lambda x:round(x*24)
DROP=re.compile(r'^(7e|12c|14c|15f|15g|15h|20d|20e)\d*$')
CUT=dict([('4a',0),('5a',1),('6a',2),('7a',3),('8a',4),('9a',5),('10a',6),('11a',7),('13a',8),('14a',9),('16a',10),('17a',11),('18a',12)])
P=[];pos={};n=0  # pieces: (source frame, length, card?) on the frame grid
for k,(s,a,b) in enumerate(S):
    f0=0 if k==0 else q(a);f1=q(S[k+1][1]) if k+1<len(S) else 34238
    if s in CUT: P.append(['card',CUT[s],78,n]);n+=78
    if DROP.match(s): continue
    pos[s]=n
    if P and P[-1][0]=='film' and P[-1][1]+P[-1][2]==f0: P[-1][2]+=f1-f0
    else: P.append(['film',f0,f1-f0,n])
    n+=f1-f0
FR=n
def seg(i): return pos[i]/24
def end(i): return pos[i]/24+(ix[i][1]-ix[i][0])
if __name__=='__main__':
    print([s for s in order if s not in pos]);print(len(P),'pieces',FR,'frames',round(FR/24/60,2),'min')
