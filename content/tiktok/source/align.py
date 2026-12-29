# script text + transcript word timings -> captions (wordsN.json) and spoken-word cues (cuesN.json)
# usage: align.py N folder raw.json|est
import json,sys,re,difflib
n,folder,raw=sys.argv[1:4]
S=open(f'../{folder}/voice-script.txt').read()
REP=[('hơn chín mươi chín phần trăm','Hơn 99%'),('chấm com','.com'),('l một','L1'),('hai ngàn không trăm mười hai','2012'),('hai mươi ngàn','20.000'),('ba mươi mốt','31'),('ba mươi tám phần triệu giây','38 phần triệu giây'),('ba trăm mét','300 mét'),('mười cây số','10 km'),('cây số','km')]
words=[];para=[]
for p in S.strip().split('\n\n'):
    for w in p.split(): words.append(w)
    para.append(len(words))
norm=lambda w:re.sub(r'[^\w]','',w.lower())
if raw=='est':
    t=0.1;T=[]
    for i,w in enumerate(words):
        d=.105+.052*len(norm(w));T.append([t,t+d]);t+=d+(.42 if w[-1] in '.?!:' else .2 if w[-1]==',' else .02)+(.25 if i+1 in para else 0)
else:
    d=json.load(open(raw));d=d if isinstance(d,list) else d['words']
    R=[(x['text'],x['start'],x['end']) for x in d if x.get('type','word')=='word' and norm(x['text'])]
    T=[None]*len(words)
    sm=difflib.SequenceMatcher(None,[norm(w) for w in words],[norm(r[0]) for r in R],autojunk=False);bad=[]
    for op,a,b,c,e in sm.get_opcodes():
        if op=='equal':
            for k in range(b-a):T[a+k]=[R[c+k][1],R[c+k][2]]
        else:
            bad.append((' '.join(words[a:b]),' '.join(r[0] for r in R[c:e])))
            if e>c and b>a:
                t0,t1=R[c][1],R[e-1][2]
                for k in range(b-a):T[a+k]=[t0+(t1-t0)*k/(b-a),t0+(t1-t0)*(k+1)/(b-a)]
    for i,x in enumerate(T):
        if x is None:
            p=T[i-1][1] if i else 0;T[i]=[p,p+.12]
    print(n,'words',len(words),'transcribed',len(R),'differences:',bad)
W=[[w,*[round(v,3) for v in t]] for w,t in zip(words,T)]
json.dump(W,open(f'cues{n}.json','w'),ensure_ascii=False)
C=[list(x) for x in W]
for a,b in REP:
    pat=a.split();i=0
    while i<=len(C)-len(pat):
        if [norm(x[0]) for x in C[i:i+len(pat)]]==[norm(q) for q in pat]:
            last=C[i+len(pat)-1];tail=re.search(r'[.,:?]*$',last[0]).group();bs=b.split();s,e=C[i][1],last[2]
            C[i:i+len(pat)]=[[q+(tail if k==len(bs)-1 else ''),s+(e-s)*k/len(bs),s+(e-s)*(k+1)/len(bs)] for k,q in enumerate(bs)]
        i+=1
if n in '4':
    for x in C:
        if x[0]=='đuôi':pass
out=[]
sent=[];cur=[]
for x in C:
    cur.append(x)
    if x[0][-1] in '.?:!': sent.append(cur);cur=[]
if cur:sent.append(cur)
L=lambda c:len(' '.join(y[0] for y in c))
for s in sent:   # balanced lines, prefer breaking after a comma
    while L(s)>27:
        k=0;best=None
        need=-(-L(s)//27);target=L(s)/need
        for i in range(1,len(s)):
            l=L(s[:i])
            if l>27:break
            sc=abs(l-target)-(9 if s[i-1][0][-1]==',' else 0)
            if best is None or sc<best:best=sc;k=i
        out.append(s[:k]);s=s[k:]
    out.append(s)
json.dump(out,open(f'words{n}.json','w'),ensure_ascii=False)
print(n,'end',W[-1][2],'chunks',len(out))
