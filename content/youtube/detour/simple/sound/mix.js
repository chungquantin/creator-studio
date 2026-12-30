const fs=require('fs'),cp=require('child_process'),R=48000,N=Math.round(1482*R),db=x=>Math.pow(10,x/20);
const rd=f=>{const b=fs.readFileSync(f);return new Float32Array(b.buffer,b.byteOffset,b.length/4)};
const FX=rd('fx.f32'),AM=rd('amb.f32'),MU=new Float32Array(N*2),C=JSON.parse(fs.readFileSync('cues_m.json'));
for(const c of C){const s=new Float32Array(cp.execFileSync('ffmpeg',['-v','error','-i',`c_${c.n}.wav`,'-af','treble=g=2.5:f=3500,bass=g=-1.5:f=90','-f','f32le','-ac','2','-ar','48000','-'],{maxBuffer:1e9}).buffer.slice(0));const g=db(c.lufs-c.I),L=s.length/2,o=Math.round(c.a*R),D=(c.b-c.a)*R,fi=c.fin*R,ft=c.fout*R,end=Math.min(L,D+c.tail*R);
 for(let i=0;i<end;i++){const j=o+i;if(j>=N)break;let e=Math.min(1,(i+1)/fi);const x=i-(D-ft);if(x>0)e*=Math.pow(Math.max(0,1-x/(end-(D-ft))),1.6);MU[2*j]+=s[2*i]*g*e;MU[2*j+1]+=s[2*i+1]*g*e}}
// music steps back a little under each effect
let env=0,gr=0;const A=1-Math.exp(-1/(.012*R)),Rl=1-Math.exp(-1/(.35*R)),MIX=new Float32Array(N*2);const GF=db(+process.argv[2]||0),GA=db(+process.argv[3]||0);let rm=0,cn=0;
for(let i=0;i<N;i++){const p=Math.max(Math.abs(FX[2*i]),Math.abs(FX[2*i+1]))*GF;env+=(p>env?A:Rl)*(p-env);const over=20*Math.log10(env+1e-6)+27,r=Math.min(6,Math.max(0,over*.4)),g=db(-r);rm+=r;if(r>.5)cn++;for(const k of[0,1]){const m=MU[2*i+k]*=g;FX[2*i+k]=FX[2*i+k]*GF+AM[2*i+k]*GA;MIX[2*i+k]=m+FX[2*i+k]}}
const w=(f,b)=>fs.writeFileSync(f,Buffer.from(b.buffer));w('mu_d.f32',MU);w('fxa.f32',FX);w('mix.f32',MIX);console.log('average duck dB',(rm/N).toFixed(2),'time ducked',(cn/N*100).toFixed(0)+'%');
