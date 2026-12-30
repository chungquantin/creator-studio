const fs=require('fs'),R=48000,LEN=1482,N=Math.round(LEN*R);
const mk=()=>[new Float32Array(N),new Float32Array(N)],FX=mk(),AM=mk();let B=FX;
let sd=11;const rnd=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/2147483648-1},U=(a,b)=>a+(b-a)*(rnd()+1)/2;
const db=x=>Math.pow(10,x/20),W=2*Math.PI,ex=Math.exp;
const LIB={};const lib=n=>{if(!LIB[n]){const b=fs.readFileSync(`lib/${n}.f32`),f=new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length));let p=0;for(const v of f)p=Math.max(p,Math.abs(v));for(let i=0;i<f.length;i++)f[i]/=p||1;LIB[n]=f}return LIB[n]};
// play a recording: level in dB, pan -1..1, speed, start, length, fades, low-pass
const smp=(n,t,g=-12,o={})=>{const s=lib(n),r=o.r||1,a0=(o.s||0)*R,L=Math.min((s.length/2-a0)/r-2,(o.d||99)*R)|0,fi=(o.fi||.002)*R,fo=(o.fo||.03)*R,p=o.pan||0,l=Math.cos((p+1)*Math.PI/4)*1.41*db(g),q=Math.sin((p+1)*Math.PI/4)*1.41*db(g),i0=Math.round(t*R);let y1=0,y2=0;const c=o.lp?1-ex(-W*o.lp/R):1;
 for(let i=0;i<L;i++){const j=i0+i;if(j<0||j>=N)continue;const x=a0+i*r,k=x|0,f=x-k,e=Math.min(1,i/fi)*Math.min(1,(L-i)/fo);y1+=c*(s[2*k]*(1-f)+s[2*k+2]*f-y1);y2+=c*(s[2*k+1]*(1-f)+s[2*k+3]*f-y2);B[0][j]+=y1*e*l;B[1][j]+=y2*e*q}};
// synthesised voice: f(x seconds) → sample
const syn=(t,d,f,g=-12,pan=0)=>{const i0=Math.round(t*R),L=d*R|0,G=db(g),l=Math.cos((pan+1)*Math.PI/4)*1.41*G,q=Math.sin((pan+1)*Math.PI/4)*1.41*G;for(let i=0;i<L;i++){const j=i0+i;if(j<0||j>=N)continue;const v=f(i/R)*Math.min(1,(L-i)/240);B[0][j]+=v*l;B[1][j]+=v*q}};
const noise=(t,d,fc,Q,env,g,pan=0,pan2=pan)=>{let lo=0,bp=0;const i0=Math.round(t*R),L=d*R|0,G=db(g);for(let i=0;i<L;i++){const x=i/R,f=2*Math.sin(Math.PI*Math.min(9000,fc(x/d))/R),h=rnd()-lo-bp/Q;bp+=f*h;lo+=f*bp;const j=i0+i;if(j<0||j>=N)continue;const p=pan+(pan2-pan)*x/d,v=bp*env(x/d)*G;B[0][j]+=v*Math.cos((p+1)*Math.PI/4)*1.41;B[1][j]+=v*Math.sin((p+1)*Math.PI/4)*1.41}};
const tone=(t,d,f,env,g,pan=0)=>{let p=0;syn(t,d,x=>{p+=f(x)/R;return Math.sin(W*p)*env(x)},g,pan)};
const hump=k=>x=>Math.pow(Math.sin(Math.PI*Math.pow(x,k)),2);
const F={
 whoosh:(t,g,p)=>noise(t-.18,.45,x=>400+2600*Math.sin(Math.PI*x),1.4,hump(1.1),-13+g,p-.5,p+.5),
 whooshL:(t,g,p)=>noise(t-.3,1.1,x=>250+1700*Math.sin(Math.PI*x),1.3,hump(.9),-13+g,-.6,.6),
 swish:(t,g,p)=>noise(t-.05,.24,x=>1400+4200*x,1.6,hump(.7),-14+g,p-.3,p+.3),
 pop:(t,g,p)=>{const f=U(330,480);tone(t,.11,x=>f*(1+7*x),x=>Math.min(1,x*600)*ex(-x*32),-11+g,p);noise(t,.02,()=>2500,1,x=>1-x,-22+g,p)},
 popd:(t,g,p)=>tone(t,.16,x=>620*ex(-x*9),x=>Math.min(1,x*500)*ex(-x*22),-11+g,p),
 thud:(t,g,p)=>{tone(t,.4,x=>48+75*ex(-x*30),x=>Math.min(1,x*400)*ex(-x*11),-7+g,p);noise(t,.09,x=>900-600*x,1,x=>(1-x)**2,-13+g,p);smp('punch',t,-19+g,{r:.7,pan:p})},
 thump:(t,g,p)=>{tone(t,.22,x=>70+60*ex(-x*40),x=>Math.min(1,x*400)*ex(-x*18),-11+g,p);noise(t,.05,()=>700,1,x=>(1-x)**2,-20+g,p)},
 stamp:(t,g,p)=>{smp('door',t-.01,-13+g,{r:1.5,d:.35,pan:p});tone(t,.2,x=>65+110*ex(-x*45),x=>ex(-x*18),-9+g,p);noise(t,.04,()=>1900,1,x=>(1-x)**2,-14+g,p)},
 slap:(t,g,p)=>{noise(t,.07,()=>1500,.8,x=>(1-x)**3,-6+g,p);tone(t,.15,x=>160*ex(-x*8),x=>ex(-x*25),-10+g,p)},
 tap:(t,g,p)=>smp('wb',t,-17+g,{pan:p,r:U(.94,1.06)}), tap2:(t,g,p)=>smp('wb2',t,-17+g,{pan:p,r:U(.94,1.06)}),
 tick:(t,g,p)=>smp('tick1',t,-19+g,{pan:p,r:U(1.35,1.45)}),
 paper:(t,g,p)=>{noise(t,.32,x=>3200+2200*Math.sin(9*x),.9,x=>hump(.6)(x)*(.45+.55*Math.abs(Math.sin(x*23+Math.sin(x*61)))),-15+g,p-.15,p+.15)},
 rustle:(t,g,p)=>{for(let k=0;k<4;k++)noise(t+k*.13+U(0,.05),.13,()=>U(2500,5200),.9,hump(.6),-19+g+U(-3,2),p+U(-.3,.3))},
 card:(t,g,p)=>{noise(t-.06,.14,x=>2200+3500*x,1.2,hump(1.5),-14+g,p);smp('snap',t+.05,-24+g,{r:1.6,d:.12,pan:p});tone(t+.05,.07,x=>190,x=>ex(-x*45),-16+g,p)},
 drawer:(t,g,p)=>{noise(t,.5,x=>500+500*x,1.1,x=>(.4+.6*Math.abs(Math.sin(x*30)))*Math.min(1,x*8)*(1-x*.3),-19+g,p);smp('door',t+.46,-15+g,{r:1.25,d:.5,pan:p})},
 creak:(t,g,p)=>smp('creak',t,-16+g,{pan:p}), door:(t,g,p)=>smp('door',t,-10+g,{pan:p}), doorS:(t,g,p)=>{smp('door',t,-7+g,{r:.72,pan:p});F.thud(t+.02,g-6,p)},
 bell:(t,g,p)=>smp('ding',t,-15+g,{pan:p}), bells:(t,g,p)=>smp('ding2',t,-14+g,{pan:p}),
 bulb:(t,g,p)=>{smp('ding2',t,-17+g,{pan:p,r:1.12});F.click(t,g-3,p)},
 spark:(t,g,p)=>smp('spark',t,-16+g,{pan:p}), spark2:(t,g,p)=>smp('spark2',t,-18+g,{pan:p}), gliss:(t,g,p)=>smp('gliss',t,-13+g,{pan:p}), glissd:(t,g,p)=>smp('glissd',t,-13+g,{pan:p}), win:(t,g,p)=>smp('win',t,-12+g,{pan:p}),
 gong:(t,g,p)=>smp('gongs',t,-9+g,{pan:p}), cym:(t,g,p)=>smp('cym',t,-13+g,{pan:p}), drum:(t,g,p)=>smp('drumh',t,-9+g,{pan:p}), roll:(t,g,p)=>smp('timpr',t,-13+g,{pan:p}),
 splash:(t,g,p)=>{noise(t,.8,x=>2600*ex(-x*2)+500,.8,x=>Math.min(1,x*25)*ex(-x*4.5),-11+g,p);tone(t,.18,x=>130*ex(-x*6),x=>ex(-x*16),-13+g,p);smp('bubble',t+.12,-24+g,{d:.8,fo:.3,pan:p})},
 plop:(t,g,p)=>{smp('drops',t,-13+g,{pan:p});tone(t,.13,x=>280+1500*x,x=>ex(-x*22),-16+g,p)}, drip:(t,g,p)=>smp('drops',t,-15+g,{pan:p,r:1.3}),
 bubble:(t,g,p)=>smp('bubble',t,-19+g,{pan:p,fo:.4}),
 gull:(t,g,p)=>{for(let k=0;k<3;k++){const T=t+k*.34,f=U(1250,1450);let ph=0;syn(T,.27,x=>{const q=f*(1+.55*Math.sin(Math.PI*Math.min(1,x/.2)))*(1+.02*Math.sin(W*38*x));ph+=q/R;return(Math.sin(W*ph)+.5*Math.sin(2*W*ph)+.3*Math.sin(3*W*ph))*.5*Math.sin(Math.PI*x/.27)},-25+g-k*2,p)}},
 squawk:(t,g,p)=>{for(let k=0;k<2;k++){let ph=0;const f=U(820,980);syn(t+k*.2,.17,x=>{ph+=f*(1+.5*Math.sin(Math.PI*x/.17))*(1+.13*Math.sin(W*95*x))/R;let s=0;for(let h=1;h<7;h++)s+=Math.sin(W*ph*h)/h**.6;return s*.28*Math.sin(Math.PI*x/.17)},-15+g,p)}},
 bird:(t,g,p)=>smp('bird',t,-17+g,{pan:p}), bird2:(t,g,p)=>smp('bird2',t,-19+g,{pan:p}),
 honk:(t,g,p)=>smp('toot',t,-13+g,{pan:p,r:U(.92,1.1)}), honk2:(t,g,p)=>smp('toot2',t,-13+g,{pan:p,r:U(.92,1.1)}), horn:(t,g,p)=>smp('hornb',t,-12+g,{pan:p}),
 whistle:(t,g,p)=>{let a=0,b=0,c=0;syn(t,1.1,x=>{const v=1-.03*ex(-x*12);a+=587*v/R;b+=698*v/R;c+=880*v/R;return(Math.sin(W*a)+Math.sin(W*b)+Math.sin(W*c)+rnd()*.35)*.28*Math.min(1,x*14)*Math.min(1,(1.1-x)*6)},-14+g,p)},
 steam:(t,g,p)=>noise(t,.8,x=>5200-2200*x,.7,x=>Math.min(1,x*9)*(1-x)**1.4,-17+g,p),
 trainh:(t,g,p)=>{F.whistle(t,g-1,p);F.whistle(t+.02,g-7,-p)},
 rocket:(t,g,p)=>{noise(t,5.2,x=>240+700*x,.8,x=>Math.min(1,x*9)*(1-x)**.8,-7+g,p,p*.4);noise(t,4.5,()=>95,.8,x=>Math.min(1,x*12)*(1-x),-3+g,p);smp('boom2',t,-9+g,{fo:.5})},
 rocketl:(t,g,p)=>{noise(t,2.4,x=>900-600*x,.8,x=>Math.min(1,x*2.5)*Math.min(1,(1-x)*5),-9+g,p);noise(t,2.4,()=>110,.8,x=>Math.min(1,x*3)*Math.min(1,(1-x)*4),-6+g,p)},
 jet:(t,g,p)=>smp('jet',t,-17+g,{fi:.5,fo:1,pan:p}),
 fire:(t,g,p)=>{const T=t+.65,s=U(.85,1.25);tone(t,.62,x=>900+1500*x,x=>.35*Math.min(1,x*9)*(1-x/.7),-24+g,p);smp('boom',T,-11+g,{r:s,pan:p,d:2.6,fo:1.2,lp:3200});for(let k=0;k<16;k++)noise(T+.18+U(0,.9),.022,()=>U(3500,7000),1,x=>1-x,-21+g+U(-6,0),p+U(-.4,.4))},
 boom:(t,g,p)=>smp('boom',t,-9+g,{pan:p}),
 clap:(t,g,p)=>{smp('clap',t,-16+g,{d:3.4,fi:.15,fo:1.4,pan:p});smp('clap',t+.05,-19+g,{r:.88,s:1,d:3,fi:.2,fo:1.4,pan:-p})}, cheer:(t,g,p)=>{F.clap(t,g+1,p);walla(FX,t,t+3,-13+g,1.35,16,.25,1.4)},
 laugh:(t,g,p)=>{smp('laugh',t,-16+g,{pan:-.4,fo:.5});smp('laugh2',t+.11,-18+g,{pan:.4,r:1.06,fo:.5});smp('laugh3',t+.2,-18+g,{pan:0,r:.93,fo:.5});smp('laugh2',t+.33,-21+g,{pan:.7,r:.88,fo:.5})}, chuckle:(t,g,p)=>smp('laugh',t,-20+g,{pan:p,d:1.4,fo:.5}),
 gasp:(t,g,p)=>{for(let k=0;k<7;k++)noise(t+U(0,.09),.42,x=>U(900,1000)+k*170+900*x,2.2,x=>Math.pow(x,1.3)*Math.min(1,(1-x)*7),-19+g,U(-.7,.7))},
 awe:(t,g)=>walla(FX,t,t+1.7,-15+g,1.05,12,.5,.9), murmur:(t,g)=>walla(FX,t,t+2.6,-19+g,1,12,.4,.9), mutter:(t,g)=>walla(FX,t,t+.9,-15+g,.95,3,.05,.2),
 coin:(t,g,p)=>{for(const[f,a]of[[2637,1],[3951,.7],[5274,.4],[7120,.25]])tone(t,.55,x=>f,x=>a*ex(-x*9)*Math.min(1,x*900),-21+g,p);for(const[f,a]of[[3136,1],[4699,.6]])tone(t+.07,.6,x=>f,x=>a*ex(-x*8),-21+g,p)},
 coins:(t,g,p)=>{for(let k=0;k<7;k++)F.coin(t+k*.085+U(0,.03),g-5+U(-3,1),p+U(-.4,.4))},
 register:(t,g,p)=>{F.click(t,g,p);F.drawer(t+.03,g-3,p);smp('ding2',t+.12,-14+g,{pan:p,r:1.25});F.coins(t+.3,g-4,p)},
 buzz:(t,g,p)=>{for(let k=0;k<2;k++){let ph=0;syn(t+k*.2,.15,x=>{ph+=165/R;return(ph%1<.5?.4:-.4)*Math.min(1,x*200)},-20+g,p)}},
 beep:(t,g,p)=>tone(t,.12,x=>1174,x=>Math.min(1,x*200)*Math.min(1,(.12-x)*90),-21+g,p), beeps:(t,g,p)=>{for(let k=0;k<4;k++)tone(t+k*.13,.08,x=>[988,1318,1174,1568][k],x=>Math.min(1,x*200)*Math.min(1,(.08-x)*90),-22+g,p)},
 radio:(t,g,p)=>{noise(t,.9,()=>1800,1.5,x=>.7+.3*Math.sin(x*90),-25+g,p);tone(t+.9,.16,x=>2475,x=>Math.min(1,x*300)*Math.min(1,(.16-x)*200),-22+g,p)},
 click:(t,g,p)=>{noise(t,.012,()=>3600,1,x=>1-x,-13+g,p);noise(t+.045,.01,()=>2300,1,x=>1-x,-18+g,p)},
 key:(t,g,p)=>{noise(t,.02,()=>U(1900,3000),1,x=>(1-x)**2,-15+g,p);tone(t,.03,x=>210,x=>ex(-x*90),-20+g,p)},
 type:(t,g,p)=>{let x=0;for(let k=0;k<11;k++){F.key(t+x,g-3+U(-3,1),p);x+=U(.05,.13)}},
 type2:(t,g,p)=>{let x=0;for(let k=0;k<26;k++){F.key(t+x,g-3+U(-3,1),p);x+=U(.05,.15)}},
 scratch:(t,g,p)=>{for(let k=0;k<4;k++)noise(t+k*.13,.12,x=>2300+1500*(k%2?1-x:x),1.4,x=>hump(.8)(x)*(.65+.35*rnd()),-17+g,p)},
 scratchL:(t,g,p)=>{for(let k=0;k<11;k++)noise(t+k*.17+U(0,.03),.15,x=>1900+U(0,300)+1400*(k%2?1-x:x),1.4,x=>hump(.8)(x)*(.65+.35*rnd()),-18+g+U(-3,1),p)},
 rub:(t,g,p)=>{for(let k=0;k<7;k++)noise(t+k*.15,.14,x=>700+500*(k%2?1-x:x),1.2,hump(.8),-15+g,p)},
 boing:(t,g,p)=>{let ph=0;syn(t,.6,x=>{ph+=(150+110*Math.sin(W*11*x)*ex(-x*4)+90*x)/R;return(Math.sin(W*ph)+.4*Math.sin(2*W*ph)+.2*Math.sin(5*W*ph))*.6*ex(-x*5)*Math.min(1,x*300)},-13+g,p)},
 up:(t,g,p)=>tone(t,.42,x=>420+1500*x*x*3+400*x,x=>Math.min(1,x*40)*Math.min(1,(.42-x)*14)*.8,-18+g,p), down:(t,g,p)=>tone(t,.75,x=>1300*ex(-x*1.9)*(1+.012*Math.sin(W*7*x)),x=>Math.min(1,x*40)*Math.min(1,(.75-x)*8)*.8,-18+g,p),
 powerd:(t,g,p)=>{let ph=0;syn(t,.9,x=>{ph+=330*ex(-x*2.6)/R;return((ph%1)*2-1)*.35*(1-x/.9)},-16+g,p);F.click(t,g,p)}, powerup:(t,g,p)=>{let ph=0;syn(t,.8,x=>{ph+=(90+520*x*x)/R;return Math.sin(W*ph+1.2*Math.sin(W*ph*2))*.7*Math.min(1,x*8)*Math.min(1,(.8-x)*9)},-17+g,p)},
 clatter:(t,g,p)=>{for(let k=0;k<9;k++)F[k%2?'tap':'tap2'](t+k*.085,g-1+U(-3,2),p-.4+k*.1);F.thump(t+.8,g,p)},
 crash:(t,g,p)=>smp('crash',t,-11+g,{pan:p}), sticks:(t,g,p)=>smp('sticks',t,-15+g,{pan:p,s:U(0,8),d:.6,fo:.2}),
 step:(t,g,p)=>{smp('foot',t,-19+g,{pan:p,r:U(.85,1.1),d:.4,fo:.15});F.thump(t,g-12,p)}, steps:(t,g,p)=>{for(let k=0;k<4;k++)F.step(t+k*.42,g+U(-2,1),p+k*.08)}, stepsL:(t,g,p)=>{for(let k=0;k<8;k++)F.step(t+k*.48,g+U(-3,1),p)},
 march:(t,g,p)=>{for(let k=0;k<6;k++)for(let j=0;j<5;j++)smp(j%2?'foot':'foot2',t+k*.5+U(0,.045),-19+g+U(-4,0),{pan:U(-.7,.7),r:U(.7,1),d:.35,fo:.15})},
 gallop:(t,g,p)=>smp('gallop',t,-15+g,{pan:p,fo:.5}), stampede:(t,g,p)=>{for(let k=0;k<5;k++)smp('gallop',t+k*.21,-15+g,{r:U(.6,.85),pan:U(-.8,.8),fi:.3,fo:1,lp:900});noise(t,4,()=>75,.8,x=>hump(.8)(x),-6+g)},
 grunt:(t,g,p)=>{let ph=0;syn(t,.55,x=>{ph+=(78-22*x)*(1+.03*rnd())/R;let s=0;for(let h=1;h<10;h++)s+=Math.sin(W*ph*h)*ex(-1*(((h*78-330)/260)**2));return s*.4*Math.sin(Math.PI*x/.55)},-14+g,p)},
 frog:(t,g,p)=>{for(let k=0;k<2;k++){let ph=0;syn(t+k*.26,.2,x=>{ph+=(150+320*x)/R;return Math.sin(W*ph*3)*(.5+.5*Math.sin(W*46*x))*Math.sin(Math.PI*x/.2)},-13+g,p)}},
 goat:(t,g,p)=>{let ph=0,a=0,b=0;syn(t,.75,x=>{ph+=(390-60*x)*(1+.05*Math.sin(W*9*x))/R;const s=(ph%1)*2-1;a+=.18*(s-a);b+=.09*(a-b);return(a-b)*1.9*(.55+.45*Math.sin(W*9*x))*Math.min(1,x*18)*Math.min(1,(.75-x)*6)},-12+g,p)},
 hum:(t,g,p)=>{let ph=0,a=0;syn(t,.8,x=>{ph+=(210+80*Math.sin(Math.PI*x/.8))/R;a+=.06*(((ph%1)*2-1)-a);return a*1.6*Math.sin(Math.PI*x/.8)},-13+g,p)},
 quack:(t,g,p)=>{for(let k=0;k<2;k++){let ph=0,a=0,b=0;syn(t+k*.24,.19,x=>{ph+=(265-240*x)/R;const s=(ph%1)<.25?1:-.3;a+=.24*(s-a);b+=.1*(a-b);return(a-b)*1.7*Math.min(1,x*60)*Math.min(1,(.19-x)*14)},-11+g,p)}},
 squeak:(t,g,p)=>tone(t,.14,x=>1500+2600*x,x=>Math.min(1,x*60)*Math.min(1,(.14-x)*30),-19+g,p), squeaks:(t,g,p)=>{F.squeak(t,g,p);F.squeak(t+.19,g-2,p)},
 whale:(t,g,p)=>tone(t,2.2,x=>150+70*Math.sin(W*.42*x)+20*x,x=>Math.sin(Math.PI*x/2.2)*(.8+.2*Math.sin(W*6*x)),-17+g,p),
 munch:(t,g,p)=>{for(let k=0;k<3;k++)noise(t+k*.24,.1,()=>U(1100,1900),.8,x=>(1-x)*(.4+.6*Math.abs(rnd())),-11+g,p)},
 bite:(t,g,p)=>noise(t,.16,x=>2400-1400*x,.7,x=>(1-x)**1.3*(.3+.7*Math.abs(rnd())),-9+g,p),
 slurp:(t,g,p)=>noise(t,.55,x=>700+1700*x*x,4,x=>Math.min(1,x*5)*Math.min(1,(1-x)*6)*(.6+.4*Math.sin(x*110)),-13+g,p),
 pour:(t,g,p)=>smp('stream',t,-19+g,{d:1.6,r:1.4,fi:.1,fo:.4,pan:p}), sizzle:(t,g,p)=>noise(t,1.8,()=>5600,.6,x=>hump(.5)(x)*(.6+.4*rnd()),-21+g,p),
 glass:(t,g,p)=>{for(const[f,a]of[[2093,1],[5274,.5],[7902,.25]])tone(t,.7,x=>f,x=>a*ex(-x*8)*Math.min(1,x*900),-17+g,p)},
 plates:(t,g,p)=>{for(let k=0;k<4;k++)for(const[f,a]of[[U(1500,1900),1],[U(3300,4200),.6]])tone(t+k*.17,.16,x=>f,x=>a*ex(-x*30),-18+g,p+U(-.3,.3))},
 metal:(t,g,p)=>{for(const[f,a]of[[410,1],[1033,.7],[1790,.5],[2711,.3]])tone(t,.8,x=>f,x=>a*ex(-x*7),-15+g,p)},
 chain:(t,g,p)=>{for(let k=0;k<6;k++)for(const f of[U(2100,2600),U(3900,4700)])tone(t+k*.13+U(0,.05),.12,x=>f,x=>ex(-x*32),-27+g,p)},
 bigbell:(t,g,p)=>smp('bigbell',t,-13+g,{pan:p}), bigbell2:(t,g,p)=>smp('bigbell2',t,-14+g,{pan:p}),
 flash:(t,g,p)=>{F.click(t,g,p);noise(t+.02,.5,()=>6000,.6,x=>(1-x)**3,-17+g,p)}, ring:(t,g,p)=>smp('ring',t,-16+g,{pan:p}), ring2:(t,g,p)=>smp('ring2',t,-18+g,{pan:p}),
 alarm:(t,g,p)=>{for(let k=0;k<22;k++){const T=t+k*.05;for(const[f,a]of[[k%2?2350:2090,1],[k%2?4980:4470,.4]])tone(T,.09,x=>f,x=>a*ex(-x*38)*Math.min(1,x*900),-13+g,p)}},
 curtain:(t,g,p)=>{noise(t,.5,x=>900+2300*x,.8,hump(.6),-11+g,-.6,.6);F.sticks(t+.05,g-6,0)}, yawn:(t,g,p)=>F.hum(t,g,p), zip:(t,g,p)=>noise(t,.3,x=>900+4200*x,5,x=>(.4+.6*Math.abs(Math.sin(x*70)))*Math.min(1,(1-x)*9),-14+g,p),
 thunder:(t,g,p)=>{smp('thunder',t,-7+g,{pan:p,r:.9});noise(t,.12,()=>2800,.7,x=>(1-x)**2,-15+g,p)}, gust:(t,g,p)=>noise(t,2.4,x=>350+500*Math.sin(Math.PI*x),2.2,hump(.9),-16+g,-.6,.6), poof:(t,g,p)=>noise(t,.7,x=>1300-900*x,.7,x=>Math.min(1,x*18)*(1-x)**2,-13+g,p),
 wave:(t,g,p)=>noise(t,3,x=>500+900*Math.sin(Math.PI*x),.6,hump(.7),-17+g,p-.4,p+.4), heart:(t,g,p)=>{for(const x of[0,.24])tone(t+x,.2,()=>52,y=>Math.min(1,y*80)*ex(-y*14),-9+g,p)},
 fan:(t,g,p)=>smp('fan',t,-12+g,{pan:p}), tub:(t,g,p)=>smp('tub',t,-10+g,{pan:p}), wah:(t,g,p)=>smp('wahwah',t,-13+g,{pan:p}), koto:(t,g,p)=>smp('koto1',t,-15+g,{pan:p}), engine:(t,g,p)=>smp('engine',t,-20+g,{pan:p,fi:.3,fo:.8}), brake:(t,g,p)=>{noise(t,1.3,x=>3300-900*x,7,x=>Math.min(1,x*8)*(1-x),-17+g,p);F.steam(t+.8,g-3,p)}, scream:(t,g,p)=>smp('scream',t,-22+g,{pan:p,d:.9,fo:.3}),
 low:(t,g)=>{tone(t,3.4,()=>46,x=>Math.min(1,x*1.5)*Math.min(1,(3.4-x)*.7),-10+g);tone(t,3.4,()=>69,x=>Math.min(1,x*1.5)*Math.min(1,(3.4-x)*.7),-17+g)},
 bad1:(t,g,p)=>smp('bad1',t,-10+g,{pan:p}), bad2:(t,g,p)=>smp('bad2',t,-10+g,{pan:p}), four:(t,g,p)=>smp('four',t,-9+g,{pan:p}), toot4:(t,g,p)=>smp('toot4',t,-13+g,{pan:p}), blues:(t,g)=>smp('blues',t,-5+g,{fo:.4}),
};
// a babble of made-up voices: no words, just a crowd
function walla(buf,a,b,g,pit=1,nv=12,fi=1,fo=1){const G=db(g)/Math.sqrt(nv);const VW=[[730,1090],[530,1840],[390,1990],[570,840],[440,1020],[660,1720],[300,870]];for(let v=0;v<nv;v++){const p=U(-.85,.85),l=Math.cos((p+1)*Math.PI/4)*1.41*G,q=Math.sin((p+1)*Math.PI/4)*1.41*G,f0=(v%2?U(95,140):U(170,240))*pit,sc=v%2?1:1.15;let ph=0,seg=0,en=0,et=0,F1=600,F2=1300,t1=600,t2=1300,ft=f0,f=f0,lo1=0,b1=0,lo2=0,b2=0;const i0=Math.round(a*R),L=(b-a)*R|0;for(let i=0;i<L;i++){if(--seg<=0){seg=U(.09,.24)*R;const w=VW[Math.floor(U(0,6.99))];t1=w[0]*sc;t2=w[1]*sc;ft=f0*U(.85,1.22);et=U(0,1)<.24?0:U(.5,1)}F1+=(t1-F1)*.0006;F2+=(t2-F2)*.0006;f+=(ft-f)*.0004;en+=(et-en)*.0012;ph+=f/R;ph-=Math.floor(ph);const s=(ph<.4?Math.sin(Math.PI*ph/.4)**2:0)-.2+rnd()*.03;const c1=2*Math.sin(Math.PI*F1/R),c2=2*Math.sin(Math.PI*F2/R);let h=s-lo1-b1*.13;b1+=c1*h;lo1+=c1*b1;h=s-lo2-b2*.1;b2+=c2*h;lo2+=c2*b2;const j=i0+i;if(j<0||j>=N)continue;const x=i/R,o=(b1+.6*b2)*en*Math.min(1,x/fi)*Math.min(1,(b-a-x)/fo)*.5;buf[0][j]+=o*l;buf[1][j]+=o*q}}}
// long backgrounds, looped with overlapping fades
const bed=(n,a,b,g,o={})=>{const s=lib(n),D=s.length/2/R/(o.r||1)-.2,st=o.skip||.6;let t=a;while(t<b){const d=Math.min(D-st,b-t+1.2);smp(n,t,g,{...o,s:st*(o.r||1),d,fi:t==a?(o.in||1.2):1.2,fo:1.2});t+=d-1.2;if(d<2.6)break}};
const ev=fs.readFileSync('events.txt','utf8').split('\n'),SH=Object.fromEntries(JSON.parse(fs.readFileSync('../v6/shots_x.json')).map(s=>[s[0],s])),ON=JSON.parse(fs.readFileSync('onsets.json'));
const log=[];let snap=0;const LV={tick:9,sticks:7,tap:4,tap2:4,click:4,type:3,type2:3,scratch:3,scratchL:3,rub:3,gull:4,munch:3,step:3,steps:3,chain:4,poof:4,plates:3,rustle:2,creak:1,spark2:3,laugh:3,chuckle:3,thud:-2,stamp:-1,zip:-3,four:-4,blues:-4,hum:-3,mutter:2,bubble:3,sizzle:3,pour:4,fan:3};
for(const l0 of ev){const l=l0.trim();if(!l||l[0]=='#')continue;
 if(l[0]=='~'){const[,n,a,b,g,...o]=l.split(/\s+/);const O=Object.fromEntries(o.map(x=>x.split('=')).map(([k,v])=>[k,+v]));B=AM;const s=SH[a]?SH[a][1]:+a,e=SH[b]?SH[b][1]:+b;if(!(e>s))throw Error('bed '+l);
  if(n=='walla')walla(AM,s,e,+g,O.pit||1,O.nv||14,O.in||.8,O.out||.8);
  else if(n=='crickets'){for(let t=s;t<e;t+=.62)for(let k=0;k<3;k++)tone(t+k*.045,.035,x=>4300,x=>Math.sin(Math.PI*x/.035),+g+U(-4,0),.5*Math.sin(t))}
  else if(n=='clack'){for(let t=s;t<e;t+=.98)for(const k of[0,.16])noise(t+k,.06,()=>420,1.2,x=>(1-x)**2,+g,0)}
  else if(n=='ticks'){let k=0;for(let t=s;t<e;t+=O.p||1){F[k++%2?'tick':'tick'](t,+g,0)}}
  else if(n=='hum'){let ph=0;syn(s,e-s,x=>{ph+=110/R;return(.5*Math.sin(W*ph)+.3*Math.sin(2*W*ph)+.1*Math.sin(6*W*ph))*Math.min(1,x)*Math.min(1,e-s-x)},+g)}
  else if(n=='gulls'){for(let t=s+U(.4,2);t<e-1;t+=U(3,7))F.gull(t,+g,U(-.8,.8))}
  else if(n=='birds'){for(let t=s+U(.2,1);t<e-1;t+=U(2.5,6))F[U(0,1)<.5?'bird':'bird2'](t,+g,U(-.8,.8))}
  else bed(n,s,e,+g,O);continue}
 const[id,rest]=[l.slice(0,l.indexOf(' ')),l.slice(l.indexOf(' ')+1)];if(!SH[id])throw Error('no shot '+l);B=FX;const[,a,b]=SH[id];
 for(const e of rest.split(';')){const[t0,n,g,p]=e.trim().split(/\s+/);if(!F[n])throw Error('no sound '+n+' in '+l);let t=parseFloat(t0);const s=t0.endsWith('=')?null:(ON[id]||[]).map(o=>o[0]).filter(x=>Math.abs(x-t)<=.3).sort((x,y)=>Math.abs(x-t)-Math.abs(y-t))[0];if(s!=null){t=s;snap++}if(t>b-a+.3)throw Error('late '+l);F[n](a+t,+(g||0)+(LV[n]||0),+(p||0));log.push([+(a+t).toFixed(3),n,id])}}
log.sort((x,y)=>x[0]-y[0]);fs.writeFileSync('log.json',JSON.stringify(log));
const wr=(f,b)=>{const o=Buffer.alloc(0),h=fs.openSync(f,'w'),C=1<<20;let pk=0;for(let i=0;i<N;i+=C){const m=Math.min(C,N-i),x=new Float32Array(m*2);for(let j=0;j<m;j++){const l=b[0][i+j],r=b[1][i+j];x[2*j]=l;x[2*j+1]=r;pk=Math.max(pk,Math.abs(l),Math.abs(r))}fs.writeSync(h,Buffer.from(x.buffer))}fs.closeSync(h);return pk.toFixed(2)};
console.log('events',log.length,'snapped to motion',snap,'peak fx',wr('fx.f32',FX),'amb',wr('amb.f32',AM));
const sh=new Set(log.map(x=>x[2]));console.log('shots with no effect:',Object.keys(SH).filter(s=>!sh.has(s)).join(' '));
