import{THREE,setup,tex,inst,put,mesh,rng,ss,lerp,clamp,label}from'./lib.js';
import{RoundedBoxGeometry}from'three/addons/geometries/RoundedBoxGeometry.js';
await document.fonts.load('800 40px B');await document.fonts.load('500 40px B');
const S=setup({bg:'#07090c',exposure:1.05,env:.38,bloom:[.26,.45,.95],dof:.00016}),{scene,cam}=S,R=rng(7);
scene.fog=new THREE.Fog('#07090c',55,110);
const M=(c,r=.5,m=0,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,...o});
const key=new THREE.DirectionalLight('#ffe2c4',2.7);key.position.set(-16,30,14);key.castShadow=true;key.shadow.mapSize.set(4096,4096);Object.assign(key.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:90});key.shadow.bias=-.0004;key.shadow.radius=3;scene.add(key);
const rim=new THREE.DirectionalLight('#6fa8ff',1.3);rim.position.set(18,12,-22);scene.add(rim);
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
mesh(scene,new THREE.BoxGeometry(B,.35,B),[0,0,1,0,0,0].map(k=>k?new THREE.MeshPhysicalMaterial({map:bT,roughnessMap:bR,roughness:.75,metalness:.25,clearcoat:.5,clearcoatRoughness:.35}):M('#13201b')),0,-.175,0);
// ---- components
const box=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(.5,.5,1,28),rb=new RoundedBoxGeometry(1,1,1,3,.08);
const free=(x,z,p=0)=>!(Math.abs(x)<7.3+p&&Math.abs(z)<7.3+p)&&!(x>8.6&&x<19.5&&Math.abs(z)<15)&&!(z<-7.2&&z>-15.5&&Math.abs(x)<8);
const sm=[],se=[],ic=[],il=[];for(let i=0;i<2400;i++){const x=(R()-.5)*46,z=(R()-.5)*46;if(!free(x,z))continue;const v=R()<.5,l=.36,w=.19,c=['#2b2622','#6d5a44','#15161a'][i%3];sm.push([x,.09,z,v?l:w,.16,v?w:l,0,c]);for(const s of[-1,1])se.push([x+(v?s*.18:0),.09,z+(v?0:s*.18),v?.09:.2,.175,v?.2:.09])}
inst(scene,box,M('#fff',.6),sm);inst(scene,box,M('#d8dadd',.25,1),se);
for(let i=0;i<60;i++){const x=(R()-.5)*44,z=(R()-.5)*44;if(!free(x,z,1.2))continue;const s=.9+R()*1.7;ic.push([x,.19,z,s,.3,s]);const n=Math.floor(s/.17);for(let k=0;k<n;k++)for(const q of[-1,1]){const o=-s/2+.12+k*.17;il.push([x+q*(s/2+.09),.08,z+o,.2,.05,.08]);il.push([x+o,.08,z+q*(s/2+.09),.08,.05,.2])}}
inst(scene,rb,M('#101114',.55),ic);inst(scene,box,M('#cfd2d6',.25,1),il);
const cp=[],ct=[],ch=[],mf=[];for(let i=0;i<9;i++){ch.push([-9.1,.62,-6.6+i*1.65,1.35,1.2,1.35]);mf.push([-10.6,.18,-6.6+i*1.65,.9,.3,1]);cp.push([-12,.75,-6.6+i*1.65,.95,1.5,.95]);ct.push([-12,1.51,-6.6+i*1.65,.88,.03,.88])}
for(let i=0;i<9;i++){cp.push([-6.6+i*1.65,.75,9.2,.95,1.5,.95]);ct.push([-6.6+i*1.65,1.51,9.2,.88,.03,.88]);ch.push([-6.6+i*1.65,.62,11,1.35,1.2,1.35])}
inst(scene,cyl,M('#17191f',.4,.2),cp);inst(scene,cyl,M('#dadde2',.22,1),ct);inst(scene,rb,M('#4b4f57',.42,.75),ch);inst(scene,rb,M('#0c0d10',.5),mf);
// VRM heatsink
const fin=[];for(let i=0;i<34;i++)fin.push([-7.4+i*.45,1.9,-11.3,.16,3.2,6]);inst(scene,box,M('#2a2e36',.33,.9),fin);mesh(scene,new RoundedBoxGeometry(15.6,.8,6.4,3,.1),M('#1b1e24',.4,.85),0,.45,-11.3);
// heatpipes
for(const z of[-12.6,-11.3,-10]){const h=mesh(scene,new THREE.CylinderGeometry(.28,.28,16.4,24),M('#c77b4a',.2,1),0,1.6,z);h.rotation.z=Math.PI/2}
// RAM
const slot=[],pcb=[],chips=[],gold=[],clip=[];for(let i=0;i<4;i++){const x=10+i*2.35;slot.push([x,.45,0,.75,.9,27]);clip.push([x,.8,-13.9,.8,1.6,.7],[x,.8,13.9,.8,1.6,.7]);if(i%2==0||1){pcb.push([x,2.9,0,.14,4.4,26]);for(let k=0;k<8;k++)for(const s of[-1,1])chips.push([x+s*.15,3.3,-11.3+k*3.05+(k>3?1.2:0),.16,2.1,2.1]);for(let k=0;k<70;k++)gold.push([x,1,-12.6+k*.365,.17,.5,.2])}}
inst(scene,box,M('#0f1013',.5),slot);inst(scene,box,M('#e8e8ea',.5),clip);inst(scene,box,M('#0e2c22',.45,.1,{clearcoat:.6}),pcb);inst(scene,rb,M('#0b0c0e',.45),chips);inst(scene,box,M('#d9a441',.25,1),gold);
// ---- socket + pins
const fr=M('#0d0e11',.5);for(const[a,b,c,d]of[[0,-5.3,11.6,1],[0,5.3,11.6,1],[-5.3,0,1,11.6],[5.3,0,1,11.6]])mesh(scene,new RoundedBoxGeometry(c,.8,d,3,.1),fr,a,.4,b);
const lev=mesh(scene,new THREE.CylinderGeometry(.13,.13,11,16),M('#c9ccd1',.2,1),6.2,.75,0);lev.rotation.x=Math.PI/2;
mesh(scene,new THREE.BoxGeometry(9.6,.2,9.6),M('#191b20',.7),0,.1,0);
const pins=[];for(let i=0;i<44;i++)for(let j=0;j<44;j++){if(Math.abs(i-21.5)<6&&Math.abs(j-21.5)<6)continue;pins.push([(i-21.5)*.206,.33,(j-21.5)*.206,.085,.3,.085])}
const pinM=M('#e8b04a',.22,1);inst(scene,box,pinM,pins,{cast:false});
// ---- substrate
const cpu=new THREE.Group();scene.add(cpu);const G=()=>{const g=new THREE.Group();cpu.add(g);return g};
const sub=G(),die=G(),cap=G();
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
mesh(cap,new RoundedBoxGeometry(8.7,.26,8.7,4,.12),M('#a9adb4',.3,1),0,.25,0);const lid=mesh(cap,new RoundedBoxGeometry(7.5,.42,7.5,4,.16),M('#b9bdc4',.28,1),0,.56,0);const lt=mesh(cap,new THREE.PlaneGeometry(7.1,7.1),M('#fff',.34,.95,{map:ihsT}),0,.775,0,false);lt.rotation.x=-Math.PI/2;
// ---- signals running along traces into the socket
const paths=traces.filter((_,i)=>i%5==0).map(p=>{const v=p.map(([x,z])=>new THREE.Vector3(x,.05,z)).reverse();const c=new THREE.CurvePath();for(let i=1;i<v.length;i++)c.add(new THREE.LineCurve3(v[i-1],v[i]));return c});
const NT=14,sig=inst(scene,box,new THREE.MeshBasicMaterial({color:new THREE.Color('#ff8a45').multiplyScalar(3.2)}),Array.from({length:paths.length*NT},()=>[0,-9,0]),{cast:false,recv:false});
const rise=inst(scene,box,new THREE.MeshBasicMaterial({color:new THREE.Color('#ff9a55').multiplyScalar(3)}),Array.from({length:180},()=>[0,-9,0]),{cast:false,recv:false});
const rs=rng(4),rp=Array.from({length:180},()=>[(rs()-.5)*3.8,(rs()-.5)*5.2,rs(),.6+rs()*.8]);
const core=new THREE.PointLight('#ff7a3d',0,16,1.6);scene.add(core);
const L=[label('Nắp kim loại','dẫn nhiệt ra ngoài','R',420),label('Die silicon','nơi tính toán','L',850),label('Đế mạch','nối die với bo mạch','R',1130),label('Chân tiếp xúc','gần 1.800 cái trong mô hình','L',1270)];
const cap$=document.getElementById('cap');
window.renderAt=t=>{const e=ss(.9,2.9,t),br=Math.sin(t*1.6)*.05*e;
 sub.position.y=lerp(.62,3.5,e)+br;die.position.y=lerp(.88,6.6,e)+br*1.6;cap.position.y=lerp(.72,11.2,e)+br*2.2;cap.rotation.y=e*.16;
 const a=lerp(.55,-.42,ss(0,6.4,t)*.6+t/6.4*.4),d=lerp(30,60,ss(.4,3,t)),el=lerp(.62,.47,ss(.4,3.2,t)),ty=lerp(.6,4.6,ss(.5,3,t));
 cam.position.set(Math.sin(a)*Math.cos(el)*d,ty+Math.sin(el)*d,Math.cos(a)*Math.cos(el)*d);cam.lookAt(0,ty,0);cam.updateMatrixWorld();
 let k=0;paths.forEach((p,i)=>{const s=(t*.62+i*.137)%1.25;for(let q=0;q<NT;q++,k++){const u=s-q*.008;if(u<0||u>1){put(sig,k,0,-9,0);continue}const v=p.getPointAt(clamp(u));const z=.13*(1-q/NT)+.03;put(sig,k,v.x,.06,v.z,z,.05,z)}});
 const on=ss(1.7,2.8,t);rp.forEach(([x,z,o,sp],i)=>{const u=(t*sp*.8+o)%1,y=lerp(.4,die.position.y-.15,u);const kx=lerp(2.1,1,u);on>.05?put(rise,i,x*kx,y,z*lerp(1.6,1,u),.035,.32*on,.035):put(rise,i,0,-9,0)});
 dieM.emissiveIntensity=on*.35;glow.forEach((m,i)=>{const s=Math.sin(t*7.3+i*2.4)*Math.sin(t*3.1+i*5.1);m.opacity=on*(.05+.5*clamp(s*1.6))});core.position.set(0,die.position.y-1.1,0);core.intensity=on*9;
 const v=(o,x,z,y=0)=>new THREE.Vector3(x,o.position.y+y,z);const A=i=>ss(2.6+i*.28,3.3+i*.28,t);
 L[0](v(cap,3.7,1,.6),cam,A(0));L[1](v(die,-1.6,1.6,.12),cam,A(1));L[2](v(sub,4.2,1.5,.1),cam,A(2));L[3](new THREE.Vector3(-3.6,.45,3.2),cam,A(3));
 cap$.textContent=t<2?'Tín hiệu chạy qua hàng trăm đường mạch':'rồi lên con chip, các nhân thay nhau xử lý';
 S.draw(cam.position.distanceTo(new THREE.Vector3(0,ty+.6,2)))};
window.renderAt(0);window.ready=true;
