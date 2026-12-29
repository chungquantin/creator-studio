import{THREE,setup,tex,inst,put,mesh,rng,ss,lerp,clamp,label}from'./lib.js';
import{captions,tag,keys,show,LEAD}from'./cap.js';
import{RoundedBoxGeometry}from'three/addons/geometries/RoundedBoxGeometry.js';
await document.fonts.load('800 40px B');await document.fonts.load('500 40px B');
const S=setup({bg:'#07090c',exposure:1.05,env:.38,bloom:[.26,.45,.95],dof:.00016}),{scene,cam}=S,R=rng(7);
scene.fog=new THREE.Fog('#07090c',55,110);
const M=(c,r=.5,m=0,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,...o});
const key=new THREE.DirectionalLight('#ffe2c4',2.7);key.position.set(-16,30,14);key.castShadow=true;key.shadow.mapSize.set(4096,4096);Object.assign(key.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:90});key.shadow.bias=-.0004;key.shadow.radius=3;scene.add(key);
const rim=new THREE.DirectionalLight('#6fa8ff',1.3);rim.position.set(18,12,-22);scene.add(rim);
const BD=new THREE.Group();scene.add(BD);
// ---- board texture with routed traces
const N=4096,B=48,px=u=>(u+B/2)/B*N;
const traces=[];
for(let g=0;g<46;g++){const a=Math.floor(R()*4),n=3+Math.floor(R()*9),off=(R()-.5)*8.4;let d=6+R()*15,sh=(R()-.5)*16;for(let i=0;i<n;i++){const o=off+i*.17,d1=5.2+R()*.2+Math.abs(sh)*0+i*.17*Math.sign(sh);const p=[[5,o],[d1+1.5,o],[d1+1.5+Math.abs(sh),o+sh],[d1+1.5+Math.abs(sh)+d,o+sh]];traces.push(p.map(([x,y])=>a==0?[x,y]:a==1?[-x,y]:a==2?[y,x]:[y,-x]))}}
function boardDraw(c,mono){c.fillStyle=mono?'#b0b0b0':'#0c1512';c.fillRect(0,0,N,N);
 if(!mono){for(let i=0;i<2600;i++){c.fillStyle=`rgba(${20+R()*20},${50+R()*30},${42+R()*20},.10)`;c.fillRect(R()*N,R()*N,20+R()*160,20+R()*160)}}
 c.lineJoin='round';c.lineWidth=6;c.strokeStyle=mono?'#4a4a4a':'#2c5a4a';for(const p of traces){c.beginPath();p.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](px(x),px(y)));c.stroke();const e=p.at(-1);c.beginPath();c.arc(px(e[0]),px(e[1]),9,0,7);c.fillStyle=mono?'#303030':'#c79a4a';c.fill()}
 const r2=rng(21);for(let i=0;i<2600;i++){const x=r2()*N,y=r2()*N;c.fillStyle=mono?'#333':'#b98d43';c.beginPath();c.arc(x,y,5,0,7);c.fill();c.fillStyle='#050807';c.beginPath();c.arc(x,y,2.3,0,7);c.fill()}
 if(!mono){c.fillStyle='#cfd8d2';c.font='500 26px B';for(let i=0;i<260;i++)c.fillText('RCUL'[i%4]+(100+i),r2()*N,r2()*N);c.strokeStyle='#cfd8d2';c.lineWidth=5;c.strokeRect(px(-6.4),px(-6.4),px(6.4)-px(-6.4),px(6.4)-px(-6.4))}}
const bT=tex(N,N,c=>boardDraw(c,false)),bR=tex(N,N,c=>boardDraw(c,true),false);
mesh(BD,new THREE.BoxGeometry(B,.35,B),[0,0,1,0,0,0].map(k=>k?new THREE.MeshPhysicalMaterial({map:bT,roughnessMap:bR,roughness:.75,metalness:.25,clearcoat:.5,clearcoatRoughness:.35}):M('#13201b')),0,-.175,0);
// ---- components
const box=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(.5,.5,1,28),rb=new RoundedBoxGeometry(1,1,1,3,.08);
const free=(x,z,p=0)=>!(Math.abs(x)<7.3+p&&Math.abs(z)<7.3+p)&&!(x>8.6&&x<19.5&&Math.abs(z)<15)&&!(z<-7.2&&z>-15.5&&Math.abs(x)<8);
const sm=[],se=[],ic=[],il=[];for(let i=0;i<2400;i++){const x=(R()-.5)*46,z=(R()-.5)*46;if(!free(x,z))continue;const v=R()<.5,l=.36,w=.19,c=['#2b2622','#6d5a44','#15161a'][i%3];sm.push([x,.09,z,v?l:w,.16,v?w:l,0,c]);for(const s of[-1,1])se.push([x+(v?s*.18:0),.09,z+(v?0:s*.18),v?.09:.2,.175,v?.2:.09])}
inst(BD,box,M('#fff',.6),sm);inst(BD,box,M('#d8dadd',.25,1),se);
for(let i=0;i<60;i++){const x=(R()-.5)*44,z=(R()-.5)*44;if(!free(x,z,1.2))continue;const s=.9+R()*1.7;ic.push([x,.19,z,s,.3,s]);const n=Math.floor(s/.17);for(let k=0;k<n;k++)for(const q of[-1,1]){const o=-s/2+.12+k*.17;il.push([x+q*(s/2+.09),.08,z+o,.2,.05,.08]);il.push([x+o,.08,z+q*(s/2+.09),.08,.05,.2])}}
inst(BD,rb,M('#101114',.55),ic);inst(BD,box,M('#cfd2d6',.25,1),il);
const cp=[],ct=[],ch=[],mf=[];for(let i=0;i<9;i++){ch.push([-9.1,.62,-6.6+i*1.65,1.35,1.2,1.35]);mf.push([-10.6,.18,-6.6+i*1.65,.9,.3,1]);cp.push([-12,.75,-6.6+i*1.65,.95,1.5,.95]);ct.push([-12,1.51,-6.6+i*1.65,.88,.03,.88])}
for(let i=0;i<9;i++){cp.push([-6.6+i*1.65,.75,9.2,.95,1.5,.95]);ct.push([-6.6+i*1.65,1.51,9.2,.88,.03,.88]);ch.push([-6.6+i*1.65,.62,11,1.35,1.2,1.35])}
inst(BD,cyl,M('#17191f',.4,.2),cp);inst(BD,cyl,M('#dadde2',.22,1),ct);inst(BD,rb,M('#4b4f57',.42,.75),ch);inst(BD,rb,M('#0c0d10',.5),mf);
// VRM heatsink
const fin=[];for(let i=0;i<34;i++)fin.push([-7.4+i*.45,1.9,-11.3,.16,3.2,6]);inst(BD,box,M('#2a2e36',.33,.9),fin);mesh(BD,new RoundedBoxGeometry(15.6,.8,6.4,3,.1),M('#1b1e24',.4,.85),0,.45,-11.3);
// heatpipes
for(const z of[-12.6,-11.3,-10]){const h=mesh(BD,new THREE.CylinderGeometry(.28,.28,16.4,24),M('#c77b4a',.2,1),0,1.6,z);h.rotation.z=Math.PI/2}
// RAM
const slot=[],pcb=[],chips=[],gold=[],clip=[];for(let i=0;i<4;i++){const x=10+i*2.35;slot.push([x,.45,0,.75,.9,27]);clip.push([x,.8,-13.9,.8,1.6,.7],[x,.8,13.9,.8,1.6,.7]);if(i%2==0||1){pcb.push([x,2.9,0,.14,4.4,26]);for(let k=0;k<8;k++)for(const s of[-1,1])chips.push([x+s*.15,3.3,-11.3+k*3.05+(k>3?1.2:0),.16,2.1,2.1]);for(let k=0;k<70;k++)gold.push([x,1,-12.6+k*.365,.17,.5,.2])}}
inst(BD,box,M('#0f1013',.5),slot);inst(BD,box,M('#e8e8ea',.5),clip);inst(BD,box,M('#0e2c22',.45,.1,{clearcoat:.6}),pcb);inst(BD,rb,M('#0b0c0e',.45),chips);inst(BD,box,M('#d9a441',.25,1),gold);
// ---- socket + pins
const fr=M('#0d0e11',.5);for(const[a,b,c,d]of[[0,-5.3,11.6,1],[0,5.3,11.6,1],[-5.3,0,1,11.6],[5.3,0,1,11.6]])mesh(BD,new RoundedBoxGeometry(c,.8,d,3,.1),fr,a,.4,b);
const lev=mesh(BD,new THREE.CylinderGeometry(.13,.13,11,16),M('#c9ccd1',.2,1),6.2,.75,0);lev.rotation.x=Math.PI/2;
mesh(BD,new THREE.BoxGeometry(9.6,.2,9.6),M('#191b20',.7),0,.1,0);
const pins=[];for(let i=0;i<44;i++)for(let j=0;j<44;j++){if(Math.abs(i-21.5)<6&&Math.abs(j-21.5)<6)continue;pins.push([(i-21.5)*.206,.33,(j-21.5)*.206,.085,.3,.085])}
const pinM=M('#e8b04a',.22,1);inst(BD,box,pinM,pins,{cast:false});
// ---- substrate
const cpu=new THREE.Group();BD.add(cpu);const G=()=>{const g=new THREE.Group();cpu.add(g);return g};
const sub=G(),die=G(),cap3=G();
const subT=tex(2048,2048,(c,w)=>{c.fillStyle='#123c2c';c.fillRect(0,0,w,w);const r=rng(5);c.lineWidth=3;for(let i=0;i<520;i++){const a=i/520*Math.PI*2,x=Math.cos(a),y=Math.sin(a),k=1/Math.max(Math.abs(x),Math.abs(y)),r1=500,r2=760+r()*210;c.strokeStyle=`rgba(${90+r()*60},${160+r()*50},120,.55)`;c.beginPath();c.moveTo(1024+x*k*r1*.75,1024+y*k*r1);const m=(r1+r2)/2;c.lineTo(1024+x*k*m*.9,1024+y*k*m);c.lineTo(1024+x*k*r2,1024+y*k*r2);c.stroke();c.fillStyle='#d9a441';c.beginPath();c.arc(1024+x*k*r2,1024+y*k*r2,5,0,7);c.fill()}
 c.fillStyle='#d9a441';c.beginPath();c.moveTo(60,1990);c.lineTo(60,1880);c.lineTo(170,1990);c.fill()});
mesh(sub,new THREE.BoxGeometry(9.3,.28,9.3),[0,0,1,0,0,0].map(k=>k?M('#fff',.4,.1,{map:subT,clearcoat:.7}):M('#1d4a37',.6)));
const pad=[],dc=[],de=[];for(let i=0;i<44;i+=1)for(let j=0;j<44;j+=1){if(Math.abs(i-21.5)<6&&Math.abs(j-21.5)<6)continue;pad.push([(i-21.5)*.206,-.15,(j-21.5)*.206,.13,.03,.13])}inst(sub,box,pinM,pad,{cast:false});
for(let i=0;i<22;i++)for(const s of[-1,1]){dc.push([s*3.75,.22,-3.4+i*.32,.32,.16,.17]);de.push([s*3.75-.13,.22,-3.4+i*.32,.07,.175,.18],[s*3.75+.13,.22,-3.4+i*.32,.07,.175,.18])}inst(sub,box,M('#7a6650',.6),dc);inst(sub,box,M('#dfe1e4',.25,1),de);
// ---- die floorplan
const cores=[];for(let j=0;j<4;j++)for(const i of[0,1])cores.push([i,j]);const DW=1536,DH=2048;
function plan(c,emi){const r=rng(99);c.fillStyle=emi?'#000':'#1b2230';c.fillRect(0,0,DW,DH);
 const cell=(x,y,w,h,n,hue,sat)=>{for(let k=0;k<n;k++){const bw=6+r()*w*.16,bh=5+r()*h*.09,bx=x+r()*(w-bw),by=y+r()*(h-bh);c.fillStyle=emi?`hsla(${hue},90%,60%,${r()*.5})`:`hsla(${hue+r()*50-25},${sat}%,${28+r()*38}%,.75)`;c.fillRect(bx,by,bw,bh)}};
 const sram=(x,y,w,h,hue)=>{c.fillStyle=emi?'#000':`hsl(${hue},35%,26%)`;c.fillRect(x,y,w,h);const nx=Math.round(w/52),ny=Math.round(h/40);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const X=x+i*w/nx+3,Y=y+j*h/ny+3,ww=w/nx-6,hh=h/ny-6;c.fillStyle=emi?'#000':`hsl(${hue+r()*14},42%,${40+r()*12}%)`;c.fillRect(X,Y,ww,hh);if(!emi){c.strokeStyle='rgba(10,14,24,.55)';c.lineWidth=1;for(let q=4;q<hh;q+=4){c.beginPath();c.moveTo(X,Y+q);c.lineTo(X+ww,Y+q);c.stroke()}}}};
 cores.forEach(([i,j])=>{const x=i?1000:60,y=70+j*395,w=476,h=370;c.fillStyle=emi?'#000':'#26304a';c.fillRect(x,y,w,h);cell(x+8,y+8,w*.62,h-16,950,28,60);sram(x+w*.66,y+10,w*.31,h*.46,205);cell(x+w*.66,y+h*.52,w*.31,h*.44,320,265,45);if(!emi){c.strokeStyle='#0a0e16';c.lineWidth=8;c.strokeRect(x,y,w,h)}});
 sram(560,70,416,1555,190);cell(60,1665,1416,310,1700,155,40);if(!emi)for(let q=0;q<26;q++){c.fillStyle='#c9a15a';c.fillRect(60+q*55,1988,36,34)}}
const dT=tex(DW,DH,c=>plan(c,false)),dE=tex(DW,DH,c=>plan(c,true));
const dieM=M('#ffffff',.22,.55,{map:dT,emissiveMap:dE,emissive:'#ffffff',emissiveIntensity:0,iridescence:.75,iridescenceIOR:1.6,clearcoat:1,clearcoatRoughness:.08});
mesh(die,new THREE.BoxGeometry(4.35,.2,5.8),[0,0,1,0,0,0].map(k=>k?dieM:M('#5b6270',.25,.8)));
const bump=[];for(let i=0;i<34;i++)for(let j=0;j<46;j++)bump.push([(i-16.5)*.122,-.13,(j-22.5)*.122,.07,.07,.07]);inst(die,new THREE.SphereGeometry(.5,8,6),M('#d5d8dc',.25,1),bump,{cast:false});
const glow=cores.map(([i,j])=>{const x=(i?1000:60)+238,y=70+j*395+185;const m=new THREE.MeshBasicMaterial({color:'#ff7a3d',transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});const o=mesh(die,new THREE.PlaneGeometry(476/DW*4.35,370/DH*5.8),m,(x/DW-.5)*4.35,.112,(y/DH-.5)*5.8,false);o.rotation.x=-Math.PI/2;o.receiveShadow=false;return m});
// ---- heat spreader
const ihsT=tex(1024,1024,(c,w)=>{c.fillStyle='#c4c8ce';c.fillRect(0,0,w,w);const r=rng(3);for(let i=0;i<5000;i++){c.fillStyle=`rgba(${r()<.5?255:90},${r()<.5?255:95},${r()<.5?255:100},.05)`;c.fillRect(0,r()*w,w,1)}c.fillStyle='#4d525a';c.textAlign='center';c.font='800 92px B';c.fillText('CHUNGGTIN',512,430);c.font='500 50px B';c.fillText('8 nhân · mẫu minh hoạ',512,520);c.font='500 34px B';c.fillText('LOT 2612-28 · MADE FOR TIKTOK',512,600)});
mesh(cap3,new RoundedBoxGeometry(8.7,.26,8.7,4,.12),M('#a9adb4',.3,1),0,.25,0);const lid=mesh(cap3,new RoundedBoxGeometry(7.5,.42,7.5,4,.16),M('#b9bdc4',.28,1),0,.56,0);const lt=mesh(cap3,new THREE.PlaneGeometry(7.1,7.1),M('#fff',.34,.95,{map:ihsT}),0,.775,0,false);lt.rotation.x=-Math.PI/2;
// ---- signals running along traces into the socket
const paths=traces.filter((_,i)=>i%5==0).map(p=>{const v=p.map(([x,z])=>new THREE.Vector3(x,.05,z)).reverse();const c=new THREE.CurvePath();for(let i=1;i<v.length;i++)c.add(new THREE.LineCurve3(v[i-1],v[i]));return c});
const NT=14,sig=inst(BD,box,new THREE.MeshBasicMaterial({color:new THREE.Color('#ff8a45').multiplyScalar(3.2)}),Array.from({length:paths.length*NT},()=>[0,-9,0]),{cast:false,recv:false});
const rise=inst(BD,box,new THREE.MeshBasicMaterial({color:new THREE.Color('#ff9a55').multiplyScalar(3)}),Array.from({length:180},()=>[0,-9,0]),{cast:false,recv:false});
const rs=rng(4),rp=Array.from({length:180},()=>[(rs()-.5)*3.8,(rs()-.5)*5.2,rs(),.6+rs()*.8]);
const core=new THREE.PointLight('#ff7a3d',0,16,1.6);BD.add(core);

// ================= desk world: keyboard, monitor, PC
const DK=new THREE.Group();scene.add(DK);
const deskT=tex(1024,1024,(c,w)=>{c.fillStyle='#1a1512';c.fillRect(0,0,w,w);const r=rng(8);for(let i=0;i<900;i++){c.fillStyle=`rgba(${120+r()*60},${80+r()*40},${50+r()*30},${r()*.08})`;c.fillRect(0,r()*w,w,1+r()*3)}});
mesh(DK,new THREE.BoxGeometry(70,.6,60),M('#fff',.55,0,{map:deskT,clearcoat:.3,clearcoatRoughness:.4}),0,-.3,-10,false);
const ROWS=[[['Esc',1],...'1234567890-='.split('').map(k=>[k,1]),['⌫',2]],[['Tab',1.5],...'QWERTYUIOP[]'.split('').map(k=>[k,1]),['\\',1.5]],[['Caps',1.75],...'ASDFGHJKL;\''.split('').map(k=>[k,1]),['Enter',2.25]],[['Shift',2.25],...'ZXCVBNM,./'.split('').map(k=>[k,1]),['Shift',2.75]],[['Ctrl',1.25],['Fn',1.25],['Alt',1.25],['',6.25],['Alt',1.25],['Fn',1.25],['Ctrl',1.25],['▸',1.25]]];
const KS=[];ROWS.forEach((row,j)=>{let x=-7.5;for(const[k,w]of row){KS.push({k,w,x:x+w/2,z:j-2});x+=w}});const KA=KS.find(o=>o.k=='A');
const kb=new THREE.Group();DK.add(kb);const caps=new THREE.Group(),sw=new THREE.Group(),pc=new THREE.Group();kb.add(caps,sw,pc);
const caseM=M('#16181d',.38,.7);mesh(pc,new RoundedBoxGeometry(16.4,.5,6.4,4,.2),caseM,0,.25,0);for(const s of[-1,1]){mesh(pc,new RoundedBoxGeometry(16.4,.95,.55,4,.14),caseM,0,.6,s*2.95);mesh(pc,new RoundedBoxGeometry(.55,.95,6.4,4,.14),caseM,s*7.95,.6,0)}
// printed circuit with the wire grid
const cols=[...Array(15)].map((_,i)=>-7+i),cA=Math.round(KA.x+7);
const pT=tex(3000,1000,(c,w,h)=>{c.fillStyle='#0d2a20';c.fillRect(0,0,w,h);const X=x=>(x+7.5)*200,Z=z=>(z+2.5)*200;const r=rng(2);for(let i=0;i<500;i++){c.fillStyle='rgba(120,200,160,.05)';c.fillRect(r()*w,r()*h,30+r()*90,6)}
 c.strokeStyle='#4d8f74';c.lineWidth=9;for(const x of cols){c.beginPath();c.moveTo(X(x),0);c.lineTo(X(x),h);c.stroke()}c.strokeStyle='#9c7b3c';for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(0,Z(j+.32));c.lineTo(w,Z(j+.32));c.stroke()}
 for(const o of KS){const ci=cols.reduce((a,b)=>Math.abs(b-o.x)<Math.abs(a-o.x)?b:a);c.strokeStyle='#4d8f74';c.lineWidth=7;c.beginPath();c.moveTo(X(o.x),Z(o.z));c.lineTo(X(ci),Z(o.z)-40);c.stroke();c.fillStyle='#d9a441';for(const[a,b,q]of[[0,0,26],[-50,-24,13],[36,-46,13]]){c.beginPath();c.arc(X(o.x)+a,Z(o.z)+b,q,0,7);c.fill()}c.fillStyle='#06130e';c.beginPath();c.arc(X(o.x),Z(o.z),14,0,7);c.fill();c.fillStyle='#cfd8d2';c.font='500 24px B';c.fillText('SW_'+(o.k||'SPC'),X(o.x)-30,Z(o.z)+86)}});
mesh(pc,new THREE.BoxGeometry(15.1,.12,5.1),[0,0,1,0,0,0].map(k=>k?M('#fff',.45,.15,{map:pT,clearcoat:.6}):M('#123c2c',.6)),0,.56,0);
const mcu=mesh(pc,new RoundedBoxGeometry(.8,.16,.8,3,.04),M('#0b0c0e',.4),.5,.72,-2.05);const ml=[];for(let i=0;i<8;i++)for(const s of[-1,1])ml.push([.5+s*.46,.65,-2.38+i*.095,.14,.04,.05]);inst(pc,box,M('#d8dadd',.25,1),ml);
const smk=[];const r7=rng(12);for(const o of KS)smk.push([o.x+.36,.65,o.z-.36,.16,.07,.09,0,['#6d5a44','#2b2622'][KS.indexOf(o)%2]]);inst(pc,box,M('#fff',.6),smk);
const hotM=new THREE.MeshBasicMaterial({color:new THREE.Color('#ff8a45').multiplyScalar(2.2)}),dimM=new THREE.MeshBasicMaterial({color:new THREE.Color('#7fd8ff').multiplyScalar(1.3)});
const colB=mesh(pc,box,dimM,0,.64,0,false),rowB=mesh(pc,box,hotM,0,.645,KA.z+.32,false),colA=mesh(pc,box,hotM,cols[cA],.645,0,false);colB.scale.set(.07,.03,5);rowB.scale.set(15,.03,.07);colA.scale.set(.07,.03,5);const dot=mesh(pc,new THREE.SphereGeometry(.19,20,14),hotM,KA.x,.72,KA.z,false);
// plate + switches
mesh(sw,new THREE.BoxGeometry(15.3,.1,5.3),M('#3a3f49',.35,.9),0,.98,0);const sb=[],st=[],s1=[],s2=[];for(const o of KS){sb.push([o.x,.86,o.z,.7,.5,.7]);st.push([o.x,1.14,o.z,.62,.24,.62]);s1.push([o.x,1.34,o.z,.3,.24,.09]);s2.push([o.x,1.34,o.z,.09,.24,.3])}
inst(sw,rb,M('#0e0f12',.5),sb);inst(sw,rb,M('#23262d',.3,0,{transparent:true,opacity:.92}),st);const stemM=M('#e8622a',.4);inst(sw,box,stemM,s1);inst(sw,box,stemM,s2);
// caps
const capG=new RoundedBoxGeometry(1,1,1,4,.13),lay=(c,o,W2,H2)=>{c.fillStyle=o==KA?'#1b0a03':'#e9e6df';c.font=(o.k.length>1?'500 44px':'800 84px')+' B';c.textAlign='center';c.textBaseline='middle';c.fillText(o.k,W2,H2)};
inst(caps,capG,M('#fff',.55,0,{clearcoat:.15}),KS.filter(o=>o!=KA).map(o=>[o.x,1.62,o.z,o.w-.09,.62,.91,0,o.w>1?'#343a46':'#22262e']));inst(caps,capG,M('#fff',.55),KS.filter(o=>o!=KA).map(o=>[o.x,1.86,o.z-.02,o.w-.26,.2,.74,0,o.w>1?'#3d4451':'#2a2f39']));
const lT=tex(3000,1000,c=>{for(const o of KS)if(o!=KA)lay(c,o,(o.x+7.5)*200,(o.z+2.5)*200)});const lp=mesh(caps,new THREE.PlaneGeometry(15,5),M('#fff',.6,0,{map:lT,transparent:true}),0,1.965,-.02,false);lp.rotation.x=-Math.PI/2;
const kA=new THREE.Group();caps.add(kA);const aM=M('#ee6a2c',.42,0,{clearcoat:.4,emissive:'#c23a00',emissiveIntensity:.1});let o1=mesh(kA,capG,aM,KA.x,1.62,KA.z);o1.scale.set(.91,.62,.91);o1=mesh(kA,capG,aM,KA.x,1.86,KA.z-.02);o1.scale.set(.74,.2,.74);const aT=tex(200,200,c=>lay(c,KA,100,100));const ap=mesh(kA,new THREE.PlaneGeometry(1,1),M('#fff',.6,0,{map:aT,transparent:true}),KA.x,1.968,KA.z-.02,false);ap.rotation.x=-Math.PI/2;
const under=new THREE.PointLight('#ff7a3d',10,9,1.6);under.position.set(KA.x,2.4,KA.z+.4);DK.add(under);
// monitor
const mon=new THREE.Group();mon.position.set(0,0,-9);DK.add(mon);mesh(mon,new RoundedBoxGeometry(19,11.6,.7,5,.25),M('#14161a',.4,.6),0,8,0);mesh(mon,new RoundedBoxGeometry(2,4,.8,4,.2),M('#3a3f48',.35,.8),0,2,-.6);mesh(mon,new RoundedBoxGeometry(7,.35,4.4,4,.15),M('#3a3f48',.35,.8),0,.18,-.4);
const SW=1824,SH=1104,sc=document.createElement('canvas');sc.width=SW;sc.height=SH;const sx=sc.getContext('2d'),sT=new THREE.CanvasTexture(sc);sT.colorSpace=THREE.SRGBColorSpace;sT.anisotropy=16;mesh(mon,new THREE.PlaneGeometry(18.24,11.04),new THREE.MeshBasicMaterial({map:sT,toneMapped:false}),0,8,.36,false);
const glyph=(()=>{const c=document.createElement('canvas');c.width=76;c.height=46;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,76,46);x.fillStyle='#fff';x.font='800 38px B';x.textAlign='center';x.textBaseline='middle';x.fillText('A',38,25);return x.getImageData(0,0,76,46).data})();
function screen(mode,p,q=0){ // 'text': p = A visible; 'draw': p outline, q pixels; 'scan': p scanline
 sx.fillStyle='#0e1116';sx.fillRect(0,0,SW,SH);
 if(mode=='text'){sx.fillStyle='#1b212b';sx.fillRect(0,0,SW,74);['#ff5f57','#febc2e','#28c840'].forEach((c,i)=>{sx.fillStyle=c;sx.beginPath();sx.arc(48+i*46,37,13,0,7);sx.fill()});sx.fillStyle='#8c95a5';sx.font='500 34px B';sx.fillText('ghi-chu.txt',220,49);sx.fillStyle='#b9bfc9';sx.font='800 620px B';sx.textAlign='center';if(p)sx.fillText('A',SW/2,SH/2+290);sx.textAlign='left';if(q){sx.fillStyle='#ff7a3d';sx.fillRect(SW/2+(p?250:-20),SH/2-190,22,500)}}
 else for(let y=0;y<46;y++)for(let x=0;x<76;x++){const v=glyph[(y*76+x)*4]/255,X=x*24,Y=y*24;if(mode=='draw'){const on=v>.05&&((x*7+y*13)%97)/97<q;sx.fillStyle=on?`rgba(255,255,255,${v})`:'#171c25';sx.fillRect(X+1,Y+1,22,22)}else{const lit=y/46<p,k=lit?.12+.88*v:.1;[[255,70,60],[70,255,110],[70,120,255]].forEach((c,i)=>{sx.fillStyle=`rgb(${c.map(n=>n*k|0)})`;sx.fillRect(X+1+i*7.6,Y+1.5,6,21)});if(lit&&y/46>p-.05){sx.fillStyle='rgba(255,255,255,.35)';sx.fillRect(X,Y,24,24)}}}
 if(mode=='draw'&&p>0){const pts=[[912,150],[1230,985],[1050,985],[985,800],[838,800],[773,985],[594,985]];sx.strokeStyle='#ff7a3d';sx.lineWidth=9;sx.setLineDash([3400*p,9999]);sx.beginPath();pts.forEach((a,i)=>sx[i?'lineTo':'moveTo'](...a));sx.closePath();sx.moveTo(912,390);sx.lineTo(1000,650);sx.lineTo(826,650);sx.closePath();sx.stroke();sx.setLineDash([]);pts.slice(0,Math.ceil(p*7)).forEach(([a,b])=>{sx.fillStyle='#fff';sx.fillRect(a-15,b-15,30,30);sx.strokeRect(a-15,b-15,30,30)})}
 sT.needsUpdate=true}
// PC tower + cable
const tw=new THREE.Group();tw.position.set(2.2,0,-15.5);DK.add(tw);mesh(tw,new RoundedBoxGeometry(8,13,12,5,.25),M('#17191f',.35,.7),0,6.5,0);const mh=[];for(let i=0;i<22;i++)for(let j=0;j<30;j++)mh.push([-3.3+i*.31+(j%2)*.15,2.3+j*.34,6.02,.2,.2,.04]);inst(tw,cyl,M('#050608',.9),mh.map(a=>[a[0],a[1],a[2],a[3],.05,.2]));
inst(tw,rb,M('#07080a',.7),mh);for(const y of[4.4,8.6]){const f=mesh(tw,new THREE.TorusGeometry(1.75,.09,12,60),new THREE.MeshBasicMaterial({color:new THREE.Color('#ff8a45').multiplyScalar(1.5)}),0,y,6.08,false)}
mesh(tw,new RoundedBoxGeometry(1.5,.75,.12,3,.05),M('#c9ccd1',.25,1),-2.2,1.2,6.03);mesh(tw,box,M('#1c6fd0',.5),-2.2,1.3,6.12).scale.set(1.1,.22,.06);
const cur=new THREE.CatmullRomCurve3([[.5,.6,-3.1],[.5,.35,-4.2],[-1.6,.3,-5.6],[-2.6,.3,-7],[-.8,.45,-8.2],[0,1.2,-8.7],[0,1.2,-9.45]].map(a=>new THREE.Vector3(...a)));mesh(DK,new THREE.TubeGeometry(cur,160,.15,14),M('#2a2e36',.6),0,0,0);mesh(DK,new RoundedBoxGeometry(1,.55,1.1,3,.08),M('#30353f',.4,.3),0,1.2,-9);
const pq=inst(DK,new THREE.SphereGeometry(.5,14,10),dimM,Array.from({length:24},()=>[0,-9,0]),{cast:false,recv:false}),pa=inst(DK,new THREE.SphereGeometry(.5,14,10),hotM,Array.from({length:24},()=>[0,-9,0]),{cast:false,recv:false});
// ================= story
const L=[label('Lưới dây','mỗi phím nằm ở một giao điểm','R',1150),label('Chip quét','dò từng cột, liên tục','R',470),label('Phím A','tìm thấy rồi','L',560,'#ff7a3d')];
const LB2=[label('Nắp kim loại','dẫn nhiệt ra ngoài','R',330),label('Die silicon','nơi tính toán','L',640),label('Đế mạch','nối die với bo mạch','R',1080)];
const ask=tag('Có gì mới không?','#bfeaff','#06222e'),no=tag('Chưa','#ff7a3d','#160a03'),work=tag('Nhân này tạm dừng việc','#ff7a3d','#160a03');
const cap=await captions(2),$=i=>document.getElementById(i);
const V=(...p)=>new THREE.Vector3(...p);
const cam$=keys([[0,-.32,.62,19,-3.6,2.4,-.6],[1.1,-.26,.5,23,-3,3.2,-2],[3.4,-.1,.27,40,-.4,5.4,-5],[7.04,.02,.24,46,0,5.4,-5],
 [7.04,-.5,.72,28,-.6,2.6,0],[9,-.34,.7,31,-1.2,2.6,0],[13.2,-.12,.8,25,-2.6,1.4,.3],
 [13.2,-.5,.42,42,0,3.6,-7],[22.4,-.12,.5,38,0,2.8,-6.4],
 [22.4,.55,.62,30,0,.6,0],[26,.42,.62,31,0,.8,0],[28.6,.0,.47,56,0,3.4,0],[30,-.1,.47,54,0,4,0],
 [30,.5,.8,16,0,6.2,0],[36.4,-.15,.95,13,.1,6.2,.2],
 [36.4,.12,.04,13,0,8,-9],[39.6,-.06,.03,19,0,7.7,-9],[39.6,.1,.02,7.5,.2,8.6,-9],[41.9,0,.1,27,0,6.8,-8],
 [41.9,-.1,.24,42,-.2,5.4,-5],[46.9,-.26,.36,33,-2.2,5.4,-3]]);
let sk='';const scr=(k,f)=>{if(sk!=k){f();sk=k}};
const ticks=(n,on)=>`<svg width=908 height=56>${Array.from({length:n},(_,i)=>{const x=6+i*(896/n);return`<rect x=${x} y=0 width=${n>10?7:14} height=56 rx=3 fill="${x/908<on?(n>10?'#ff7a3d':'#8fdcff'):'#2b313c'}"/>`}).join('')}</svg>`;
window.renderAt=T=>{const t=T-LEAD,bd=t>=22.4&&t<36.4,s3=t>=13.2&&t<22.4,s6=t>=36.4&&t<41.9;
 BD.visible=bd;DK.visible=!bd;tw.visible=s3;mon.visible=!s3&&!(t>=7.04&&t<13.2);kb.visible=!s6;scene.fog.near=bd?55:45;
 const press=Math.max(ss(.5,.62,t)*(1-ss(.95,1.15,t)),ss(11.4,11.6,t)*(t<13.2?1:0),ss(44.9,45.05,t)*(1-ss(45.4,45.6,t)));kA.position.y=-.27*press;under.intensity=2.2+2.5*press;
 if(!bd){const ex=t>=7.04&&t<13.2?ss(7.3,8.7,t):0;caps.position.y=ex*4.6;caps.position.z=-ex*4.4;sw.position.y=ex*2.5;sw.position.z=-ex*3.6;
  const sc2=t>8.9&&t<13.2,found=t>11.5&&t<13.2,ci=Math.floor((t-9)*11)%15;colB.visible=sc2&&!found;colB.position.x=cols[(ci+15)%15];rowB.visible=colA.visible=dot.visible=found;dot.scale.setScalar(1+.35*Math.sin(t*16));}
 if(!bd){if(s6){if(t<39.6)scr('d'+t,()=>screen('draw',ss(36.7,37.9,t),ss(38,39.3,t)));else scr('s'+t,()=>screen('scan',clamp((t-39.55)/1.05)))}
  else{const A=(t>1.35&&t<41.9)||t>45.05,bl=Math.floor(t*2.2)%2;scr('t'+A+bl,()=>screen('text',A,bl))}}
 // polling pulses: question goes down the cable, answer comes back
 for(let i=0;i<24;i++){put(pq,i,0,-9,0);put(pa,i,0,-9,0)}
 let pA=0,pB=0,vp=V(0,0,0);if(s3){const cyc=1.5,u=((t-13.4)%cyc)/cyc,go=u<.45,w=go?1-u/.45:(u-.5)/.45;if(t>13.4&&w>=0&&w<=1){for(let j=0;j<10;j++){const x=clamp(w+(go?1:-1)*j*.014);const p=cur.getPointAt(x);put(go?pq:pa,j,p.x,p.y+.05,p.z,.5-j*.035)}vp=cur.getPointAt(clamp(w)).clone();vp.y+=1;go?pA=1:pB=1}}
 ask(vp,cam,pA);no(vp,cam,pB,t>20.9?'Phím A!':'Chưa');
 // board
 const e=bd?ss(26.4,28.6,t):0,br=Math.sin(t*1.6)*.05*e;
 if(bd){sub.position.y=lerp(.62,3.5,e)+br;die.position.y=lerp(.88,6.6,e)+br*1.6;cap3.position.y=lerp(.72,11.2,e)+br*2.2;cap3.rotation.y=e*.16;cap3.visible=t<30;
  let k=0;paths.forEach((p,i)=>{const s=((t-22.4)*.5+i*.137)%1.25;for(let q=0;q<NT;q++,k++){const u=s-q*.008;if(u<0||u>1){put(sig,k,0,-9,0);continue}const v=p.getPointAt(clamp(u)),z=.13*(1-q/NT)+.03;put(sig,k,v.x,.06,v.z,z,.05,z)}});
  const on=ss(27.4,28.4,t);rp.forEach(([x,z,o,sp],i)=>{const u=(t*sp*.8+o)%1,y=lerp(.4,die.position.y-.15,u),kx=lerp(2.1,1,u);on>.05?put(rise,i,x*kx,y,z*lerp(1.6,1,u),.035,.32*on,.035):put(rise,i,0,-9,0)});
  const pk=ss(30.6,31,t);dieM.emissiveIntensity=on*lerp(.35,.12,pk);glow.forEach((m,i)=>{const s=Math.sin(t*7.3+i*2.4)*Math.sin(t*3.1+i*5.1),w=on*(.05+.5*clamp(s*1.6));m.opacity=i==4?lerp(w,t<32?.04+.1*(Math.sin(t*20)>0):.62+.2*Math.sin(t*9),pk):lerp(w,w*.35,pk)});core.position.set(0,die.position.y-1.1,0);core.intensity=on*(t<30?9:3)}
 const[a,el,d,tx,ty,tz]=cam$(t);cam.position.set(tx+Math.sin(a)*Math.cos(el)*d,ty+Math.sin(el)*d,tz+Math.cos(a)*Math.cos(el)*d);cam.lookAt(tx,ty,tz);cam.updateMatrixWorld();
 const lb=(o,x,y,p)=>o(p,cam,ss(x,x+.6,t)*(1-ss(y-.25,y,t)));
 lb(L[0],8.3,11.4,V(4,.65,.32));lb(L[1],9.6,11.4,V(.7,.8,-2.05));lb(L[2],11.6,13.2,V(KA.x,.8,KA.z));
 lb(LB2[0],27.4,30,V(3.6,(bd?cap3.position.y:0)+.6,1));lb(LB2[1],28,30,V(-1.6,die.position.y+.12,1.6));lb(LB2[2],28.4,30,V(4.2,sub.position.y+.1,1.5));
 work(V(-1.35,die.position.y+.2,.45),cam,t>31&&t<33?1:0);
 show('ti',1-ss(5.6,6.1,t));show('poll',t>16.4&&t<22.4?1:0);if(s3){const u=clamp((t-16.7)/5.2),g=t>20;$('poll').innerHTML=`<div>Phím thường <i>125 lần/giây, 8 mili giây hỏi một lần</i></div>${ticks(5,u)}`+(g?`<div>Phím gaming <i>1.000 lần/giây, mỗi mili giây một lần</i></div>${ticks(40,u)}`:'')}
 show('step',t>30.3&&t<36.4?1:0);$('s1').className=t<33.5?'on':'';$('s2').className=t>=33.5&&t<34.9?'on':'';$('s3').className=t>=34.9?'on':'';
 show('big',s6?1:0);$('big').textContent=t<38?'App vẽ chữ':t<39.6?'Card đồ họa tô điểm ảnh':'Màn hình sáng lên';
 show('tl',t>42.2?1:0);const pr=clamp((t-42.4)/1.8);$('ms').textContent='khoảng '+Math.round(pr*100)+' mili giây';$('bar').style.width=pr*100+'%';
 cap(t);S.draw(cam.position.distanceTo(V(tx,ty,tz)))};
window.renderAt(0);window.ready=true;
