# small synthesized effects, placed at film times -> fx.wav (mono 48k)
import math,random,wave,array
R=48000;N=70*R;b=[0.0]*N;random.seed(4)
def V(v):return v+.7+(2.2 if v>54.2 else 0)
def add(t,d,f,g=1):
    i0=int(t*R)
    for i in range(int(d*R)):
        if 0<=i0+i<N:b[i0+i]+=g*f(i/R)
s=lambda f,t:math.sin(2*math.pi*f*t)
def bell(t,g):add(t,1.6,lambda x:sum(a*s(f,x)*math.exp(-x*k) for f,a,k in((2093,.5,3.2),(2794,.32,4),(4410,.2,6),(5588,.12,9)))*min(1,x*900),g)
for t,g in((V(3.98),.2),(V(4.12),.13),(V(4.27),.17),(V(4.5),.08)):bell(t,g)
def noise(t,d,env,lp,g):
    y=[0.0]
    def f(x):y[0]+=lp*(random.uniform(-1,1)-y[0]);return y[0]*env(x)
    add(t,d,f,g)
def tap(t,g):
    add(t,.09,lambda x:(s(1250-3000*x,x)*.6+s(420,x)*.7)*math.exp(-x*75),g);noise(t,.02,lambda x:math.exp(-x*300),.6,g)
for t in(V(18.52),V(19.69),V(20.59),V(20.84)):tap(t,.3)
add(V(7.3),.22,lambda x:(s(150-160*x,x)+.4*s(610,x)*math.exp(-x*60))*math.exp(-x*24),.42);noise(V(7.3),.03,lambda x:math.exp(-x*200),.5,.3)
def pop(t,f,g=.2):add(t,.16,lambda x:s(f+f*2.2*x,x)*math.exp(-x*26)*min(1,x*500),g)
for v,f in((33.12,330),(34.65,392),(35.5,440),(36.3,523)):pop(V(v),f)
for i in range(46):t=V(37.45)+i*.036;noise(t,.05,lambda x:math.exp(-x*70),.35,.16);(i%5==0) and pop(t,380+i*9,.05)
noise(V(44.35),.7,lambda x:math.sin(math.pi*min(1,x/.7))**2,.12,.55)
noise(V(45.05),.16,lambda x:math.exp(-x*28),.1,1.5)
H=V(53.3)
for i in range(4):
    t=H+.45+i*.95;add(t,.05,lambda x:(s(2600 if i%2 else 2100,x)+.5*s(900,x))*math.exp(-x*130),.2)
for t in(H+1.35,H+2.75):add(t,.13,lambda x:s(900+5200*x,x)*math.exp(-x*38)*min(1,x*400),.11)
w=wave.open('fx.wav','wb');w.setparams((1,2,R,N,'NONE',''));w.writeframes(array.array('h',[int(32000*max(-1,min(1,x))) for x in b]).tobytes());print('peak',max(map(abs,b)))
