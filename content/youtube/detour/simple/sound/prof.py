import subprocess,re,sys
from concurrent.futures import ThreadPoolExecutor
def f(n):
    r=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ar','48000','-ac','2','-i',n,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    P=[(float(a),float(b)) for a,b in re.findall(r't: *([\d.]+) .*?S: *(-?[\d.]+)',r)]
    s=r.split('Summary')[-1];return P,re.search(r'I: +(\S+)',s)[1],re.search(r'Peak: +(\S+)',s)[1]
with ThreadPoolExecutor(3) as p: A,B,M=p.map(f,['mu_d.f32','fxa.f32','mix.f32'])
print('I music',A[1:],'fx',B[1:],'mix',M[1:])
def at(P,a,b): v=[y for x,y in P if a<=x<b];return max(v) if v else -99
for a in range(0,1426,12): print(f"{a}:{at(A[0],a,a+12):.0f}/{at(B[0],a,a+12):.0f}",end=' ')
