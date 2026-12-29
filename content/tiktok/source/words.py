# word timings -> caption chunks (numbers shown as digits)
import json,sys
REP={1:[(['bốn','hai','chín:'],'429:')],2:[(['một','trăm','hai','mươi','lăm'],'125'),(['một','ngàn'],'1.000'),(['một','phần','mười'],'1/10')],3:[]}
for n in (1,2,3):
    d=json.load(open(f'w{n}.raw')); d=d if isinstance(d,list) else d['words']
    w=[[x['text'],x['start'],x['end']] for x in d if x.get('type','word')=='word' and x['text'].strip()]
    for pat,to in REP[n]:
        i=0
        while i<=len(w)-len(pat):
            if [x[0] for x in w[i:i+len(pat)]]==pat: w[i:i+len(pat)]=[[to,w[i][1],w[i+len(pat)-1][2]]]
            i+=1
    ch=[];cur=[]
    for x in w:
        if cur and len(' '.join(y[0] for y in cur+[x]))>30: ch.append(cur);cur=[]
        cur.append(x)
        if x[0][-1] in '.?:' or (x[0][-1]==',' and len(' '.join(y[0] for y in cur))>13): ch.append(cur);cur=[]
    if cur: ch.append(cur)
    out=[]
    for c in ch:   # fold orphans of one short word into the previous chunk
        if out and len(c)==1 and out[-1][-1][0][-1] not in '.?:,' : out[-1]+=c
        else: out.append(c)
    json.dump(out,open(f'words{n}.json','w'),ensure_ascii=False)
    print(n,len(w),len(out),' | '.join(' '.join(y[0] for y in c) for c in out))
