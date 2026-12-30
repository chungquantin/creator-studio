const fs=require('fs'),R=48000,E=JSON.parse(fs.readFileSync('edl.json')),N=E.FR*2000;
const rd=f=>{const b=fs.readFileSync(f);return new Float32Array(b.buffer,b.byteOffset,b.length/4)};
const go=(src,out,mu)=>{const s=rd(src),o=new Float32Array(N*2);E.P.forEach(([k,a,L,n],i)=>{const card=k=='card',s0=card?(1428+a*4)*R:a*2000,len=L*2000,nx=E.P[i+1],pv=E.P[i-1],toC=nx&&nx[0]=='card';
 let post=0,fo=0,fi=0;if(nx){if(card){post=.6*R;fo=.6*R}else if(toC){fo=(mu?.35:.06)*R}else{post=(mu?.3:.02)*R;fo=post}}if(pv)fi=card?48:(mu?(pv[0]=='card'?.05:.3):.004)*R;
 const end=len+post;for(let j=0;j<end;j++){const d=n*2000+j;if(d>=N)break;let g=1;if(j<fi)g*=Math.sin(j/fi*Math.PI/2);if(fo&&j>end-fo)g*=Math.cos((j-end+fo)/fo*Math.PI/2);const q=(s0+j)*2;if(q+1<s.length){o[2*d]+=s[q]*g;o[2*d+1]+=s[q+1]*g}}});
 fs.writeFileSync(out,Buffer.from(o.buffer));return o};
const m=go('../snd/mu_d.f32','mu.f32',1),x=go('../snd/fxa.f32','fx.f32',0);for(let i=0;i<m.length;i++)m[i]+=x[i];fs.writeFileSync('mix.f32',Buffer.from(m.buffer));console.log('spliced',(N/R).toFixed(2));
