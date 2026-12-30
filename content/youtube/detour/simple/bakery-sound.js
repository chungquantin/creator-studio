// Every sound in the bakery shot, made from scratch. node bakery-sound.js out.wav
const fs=require('fs'),R=48000,LEN=25.6,N=Math.round(R*LEN),L=new Float32Array(N),Q=new Float32Array(N);let sd=7;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/2147483648-1};
const add=(t,d,f,g=1,pan=0)=>{const a=Math.round(t*R),m=Math.round(d*R),l=Math.cos((pan+1)*Math.PI/4)*g,r=Math.sin((pan+1)*Math.PI/4)*g;for(let i=0;i<m&&a+i<N;i++)if(a+i>=0){const v=f(i/R,i);L[a+i]+=v*l;Q[a+i]+=v*r}};
const S=(f,t)=>Math.sin(2*Math.PI*f*t),mid=m=>440*Math.pow(2,(m-69)/12);
const pluck=(t,m,g=.2,pan=0)=>{const f=mid(m);add(t,1.1,x=>(S(f,x)*Math.exp(-x*6)+.35*S(f*2,x)*Math.exp(-x*10)+.18*S(f*3.98,x)*Math.exp(-x*22))*Math.min(1,x*400),g,pan)};
const bass=(t,m,g=.26)=>{const f=mid(m);add(t,.6,x=>(S(f,x)+.4*S(f*2,x)*Math.exp(-x*8))*Math.exp(-x*5.5)*Math.min(1,x*250),g)};
const noise=(t,d,env,lp,g,pan=0,hp=0)=>{let a=0,b=0;add(t,d,x=>{const w=rnd();const k=typeof lp=='function'?lp(x):lp;a+=(w-a)*k;b+=(a-b)*hp;return(hp?a-b:a)*env(x)},g,pan)};
const beep=(t,f,d,g,pan=-.1)=>add(t,d,x=>(S(f,x)+.25*S(f*2,x))*Math.min(1,x*300)*Math.min(1,(d-x)*200),g,pan);
// the shop: quiet air and a sleeping cat
noise(0,LEN,()=>1,.02,.10);noise(0,LEN,()=>1,.3,.004);
add(0,5.8,x=>{const c=(x/2.9)%1;return S(27,x)*S(54,x)*(c<.5?1:.7)*Math.min(1,x*2)},.02,-.6);
// music 1: hopeful, until the smile goes
const b=60/112,ch=[[48,64,67,72],[45,60,64,72],[53,65,69,72],[43,62,67,71]];
for(let i=0;i*b<9.3;i++){const c=ch[(i>>2)%4],t=i*b+.02;if(i%2==0)bass(t,c[0]);else{pluck(t,c[1],.1,-.25);pluck(t,c[2],.1,.2)}if([0,3,6].includes(i%8))pluck(t+(i%8==3?b/2:0),c[3]+(i%8==6?4:0),.13,.1)}
// card, tap, and the question leaving
[0,.07,.14].forEach((d,i)=>pluck(2.95+d,84+i*4,.07,.1));beep(5.72,1180,.09,.16);beep(5.83,1570,.12,.14);
const fly=(t,d,f0,f1,g,p0,p1)=>{let ph=0;const a=Math.round(t*R),m=Math.round(d*R);let lo=0;for(let i=0;i<m&&a+i<N;i++){const x=i/m,e=Math.sin(Math.PI*Math.pow(x,.7)),f=f0*Math.pow(f1/f0,x);ph+=f/R;lo+=(rnd()-lo)*(.05+.2*x);const v=(Math.sin(2*Math.PI*ph)*.35+Math.sin(4.02*Math.PI*ph)*.18+lo*.9)*e*g,p=p0+(p1-p0)*x;L[a+i]+=v*Math.cos((p+1)*Math.PI/4);Q[a+i]+=v*Math.sin((p+1)*Math.PI/4)}};
fly(6.07,1.9,420,1500,.13,-.1,.6);
// the machine asks, and nobody answers
for(const t of[7.3,9.5,13.9]){beep(t,740,.09,.07);beep(t+.16,740,.09,.07)}
// feet, cane, watch
for(let k=0;;k++){const t=(k+.5)/2.2;if(t>14.35)break;if(t>10.5){noise(t,.07,x=>Math.exp(-x*70),.35,.34,.35);add(t,.08,x=>S(150-500*x,x)*Math.exp(-x*50),.16,.35)}}
for(let k=0;;k++){const t=.1+(k+.5)/1.1;if(t>12.95)break;if(t>10.5){add(t,.14,x=>S(210,x)*Math.exp(-x*45)+.5*S(640,x)*Math.exp(-x*70),.28,.05);noise(t,.03,x=>Math.exp(-x*150),.6,.2,.05)}}
for(let t=11.9,i=0;t<14.3;t+=.25,i++)add(t,.03,x=>S(i%2?2600:3100,x)*Math.exp(-x*220),.09,.4);
noise(12.65,1.2,x=>Math.sin(Math.PI*x/1.2)**2,x=>.05+.05*Math.sin(x*3),.16,.6,.02);
// music 2: everybody asks at once
const mch=[[45,60,64,69],[41,60,65,69],[38,62,65,69],[40,59,64,68]];for(let i=0;i*b/2<6.7;i++){const t=14.45+i*b/2,c=mch[(i>>3)%4],g=.045+.055*i/25;if(i%4==0)bass(t,c[0],.24);pluck(t,c[1+i%3]+(i%8>3?12:0),g,i%2?-.3:.3)}
[15,15.8,16.6].forEach((t,i)=>{beep(t,1180+i*120,.08,.1,.3+i*.2);fly(t+.05,1,520+i*90,1700,.07,.3+i*.2,.35)});[17.5,17.9,18.2,18.6].forEach((t,i)=>fly(t,1,600+i*70,1900,.055,.95,.35));for(let i=0;i<8;i++)pluck(18.4+i*.22,[76,79,81,84,88,91,93,96][i],.05,.5);
// silence, then chalk
for(let i=0;i<2;i++)noise(22.9+i*.36,.34,x=>.55+.45*Math.sin(x*190),.75,.11,-.1,.35);
bass(23.75,41,.3);pluck(23.75,65,.13);pluck(24.05,64,.13);beep(24.75,740,.09,.05);beep(24.91,740,.09,.05);
// small room
for(const[d,g]of[[.031,.16],[.047,.13],[.083,.09]]){const k=Math.round(d*R);for(let i=k;i<N;i++){L[i]+=Q[i-k]*g;Q[i]+=L[i-k]*g}}
for(let i=0;i<N;i++){const f=Math.min(1,(N-i)/(R*.4),i/(R*.05));L[i]*=f;Q[i]*=f}
const B=Buffer.alloc(44+N*4);B.write('RIFF',0);B.writeUInt32LE(36+N*4,4);B.write('WAVEfmt ',8);B.writeUInt32LE(16,16);B.writeUInt16LE(1,20);B.writeUInt16LE(2,22);B.writeUInt32LE(R,24);B.writeUInt32LE(R*4,28);B.writeUInt16LE(4,32);B.writeUInt16LE(16,34);B.write('data',36);B.writeUInt32LE(N*4,40);let pk=0;for(let i=0;i<N;i++){pk=Math.max(pk,Math.abs(L[i]),Math.abs(Q[i]))}for(let i=0;i<N;i++){B.writeInt16LE(L[i]/pk*30000|0,44+i*4);B.writeInt16LE(Q[i]/pk*30000|0,46+i*4)}fs.writeFileSync(process.argv[2],B);console.log('peak before level',pk.toFixed(2));
