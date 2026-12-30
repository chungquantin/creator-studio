"""python choose.py VOICE.npz PASSAGES.json READ_DIR OUT_DIR : keeps the reading of each passage most like you, cut at the pauses between its lines.
PASSAGES: [{name: "a+b", text: "both lines", parts: ["line a", "line b"]}]. VOICE.npz comes from `clone.py learn`. Run it with the VieNeu environment."""
import os,sys,glob,json
import numpy as np,soundfile as sf
from vieneu import Vieneu
t=Vieneu(mode='v3turbo',backend='onnx'); u=lambda v:np.asarray(v,np.float32).ravel()/np.linalg.norm(v); me=u(np.load(sys.argv[1])['emb'])
D,O=sys.argv[3:5]; os.makedirs(O,exist_ok=True); H=480
def level(a): n=len(a)//H; return np.sqrt((a[:n*H].reshape(n,H)**2).mean(1)+1e-12)
def trim(a):
    e=level(a); w=np.where(e>0.03*np.percentile(e,95))[0]; return a[max(0,(w[0]-4)*H):(w[-1]+10)*H]
for p in json.load(open(sys.argv[2])):
    fs=sorted(glob.glob(f"{D}/{p['name']}-*.wav")); got=[]
    for f in fs:
        a,sr=sf.read(f); assert sr==48000; a=trim(a if a.ndim==1 else a.mean(1)); words=len(p['text'].split()); e,_=t.encode_reference(f,denoise=False); got.append([float(u(e)@me),words/(len(a)/sr),f,a])
    if not got: print('MISSING',p['name']); continue
    mid=np.median([g[1] for g in got]); ok=[g for g in got if abs(g[1]/mid-1)<.15 and 2.6<g[1]<6.2] or got; g=max(ok,key=lambda g:g[0]); a=g[3]
    e=level(a); q=e<0.06*np.percentile(e,95); runs=[]; i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if j-i>=12 and i>5 and j<len(q)-5: runs.append((i,j))
            i=j
        else: i+=1
    cuts=[0]; tot=sum(len(x) for x in p['parts']); s=0; note=''
    for x in p['parts'][:-1]:
        s+=len(x); want=s/tot*len(e); c=[r for r in runs if (r[0]+r[1])/2*H>cuts[-1]]
        r=min(c,key=lambda r:abs((r[0]+r[1])/2-want)-0.8*(r[1]-r[0])); cuts.append((r[0]+r[1])//2*H); note+=f' cut {cuts[-1]/sr:.2f}s (expected {want*H/sr:.2f}, pause {(r[1]-r[0])/100:.2f})'
    cuts.append(len(a))
    for n,x,y in zip(p['name'].split('+'),cuts,cuts[1:]):
        b=trim(a[x:y]).copy(); k=240; b[:k]*=np.linspace(0,1,k); b[-k:]*=np.linspace(1,0,k); b=np.clip(b*min(.9/np.abs(b).max(),.1/np.sqrt((b**2).mean())),-1,1); sf.write(f'{O}/{n}.wav',np.stack([b,b],1),sr,subtype='PCM_16')
    print(f"{p['name']:7s} like {[round(x[0],2) for x in got]} words/s {[round(x[1],1) for x in got]} -> {os.path.basename(g[2])}{note}",flush=True)
