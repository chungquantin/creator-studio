import{THREE,W,H,inst,put,rng,ss,lerp,clamp,label}from'./lib.js';
import{LineSegments2}from'three/addons/lines/LineSegments2.js';import{LineSegmentsGeometry}from'three/addons/lines/LineSegmentsGeometry.js';import{LineMaterial}from'three/addons/lines/LineMaterial.js';
await document.fonts.load('800 40px B');
const PAP='#f4efe4',INK='#1d1b18',OR='#d9480f';
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);document.body.prepend(r.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(PAP);const cam=new THREE.OrthographicCamera(-1,1,1,-1,-600,900);
scene.add(new THREE.AmbientLight('#fff',2.35));const d1=new THREE.DirectionalLight('#fff',1.0);d1.position.set(-1,2.6,1.2);scene.add(d1);
const box=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(.5,.5,1,40);const AZ=Math.PI/4,EL=Math.atan(1/Math.SQRT2);
const fillM=new THREE.MeshLambertMaterial({color:'#f6f1e7',polygonOffset:true,polygonOffsetFactor:1.5,polygonOffsetUnits:2});
class Ink{constructor(w=2.1,color=INK){this.s=[];this.b=[];this.c=[];this.w=w;this.col=color}
 l(...p){this.s.push(...p);return this}
 bx(x,y,z,w,h,d,{hatch=0,col}={}){const X=[x-w/2,x+w/2],Y=[y,y+h],Z=[z-d/2,z+d/2];for(const a of X)for(const b of Y)this.l(a,b,Z[0],a,b,Z[1]);for(const a of X)for(const c of Z)this.l(a,Y[0],c,a,Y[1],c);for(const b of Y)for(const c of Z)this.l(X[0],b,c,X[1],b,c);this.b.push([x,y+h/2,z,w,h,d,0,col||'#ffffff']);
  if(hatch){const n=Math.floor((d+h)/hatch);for(let i=1;i<n;i++){const q=i*hatch;const z0=Z[1]-Math.min(q,d),y0=Y[0]+Math.max(0,q-d),z1=Z[1]-Math.max(0,q-h),y1=Y[0]+Math.min(q,h);this.l(X[1]+.002,y0,z0,X[1]+.002,y1,z1)}}return this}
 circ(x,y,z,rad,ax='y',n=28){for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=t=>ax=='y'?[x+Math.cos(t)*rad,y,z+Math.sin(t)*rad]:ax=='z'?[x+Math.cos(t)*rad,y+Math.sin(t)*rad,z]:[x,y+Math.cos(t)*rad,z+Math.sin(t)*rad];this.l(...p(a),...p(b))}return this}
 cy(x,y,z,rad,h,n=40,col){this.circ(x,y+h,z,rad,'y',n).circ(x,y,z,rad,'y',n);const c=Math.cos(-AZ+0)*rad,s=Math.sin(-AZ)*rad;this.l(x+c,y,z+s,x+c,y+h,z+s,x-c,y,z-s,x-c,y+h,z-s);this.c.push([x,y+h/2,z,rad*2,h,rad*2,0,col||'#ffffff']);return this}
 make(){const g=new THREE.Group();const lg=new LineSegmentsGeometry();lg.setPositions(this.s);this.m=new LineMaterial({color:this.col,linewidth:this.w,resolution:new THREE.Vector2(W,H)});this.L=new LineSegments2(lg,this.m);this.L.frustumCulled=false;this.n=this.s.length/6;g.add(this.L);if(this.b.length)this.B=inst(g,box,fillM,this.b);if(this.c.length)this.C=inst(g,cyl,fillM,this.c);scene.add(g);this.g=g;return this}
 show(k){this.g.visible=k>0;this.L.geometry.instanceCount=Math.max(1,Math.floor(this.n*clamp(k)));if(this.B)this.B.count=Math.ceil(this.b.length*clamp(k*1.02));if(this.C)this.C.count=Math.ceil(this.c.length*clamp(k*1.02))}}
const R=rng(5);
// ---- detailed open server: x width 11, z depth 18 (front = +z)
const A=new Ink(2.3),A2=new Ink(1.5),A3=new Ink(1.7);
A.bx(0,0,0,11.4,.18,18.4);for(const s of[-1,1])A.bx(s*5.6,.18,0,.16,2,18.4);A.bx(0,.18,-9.1,11,2,.16);
// board + traces
A.bx(0,.2,-1.6,10.6,.12,14.4,{col:'#fff6e6'});for(let i=0;i<120;i++){let x=(R()-.5)*10,z=-1.6+(R()-.5)*13.6;const s=R()<.5?-1:1,a=.4+R()*1.6,b=.2+R()*.6;A2.l(x,.33,z,x,.33,z+a,x,.33,z+a,x+b*s,.33,z+a+b,x+b*s,.33,z+a+b,x+b*s,.33,z+a+b+R()*1.2)}
// front drive bays
for(let i=0;i<8;i++){const x=-4.7+i*1.34;A.bx(x,.25,8.1,1.22,1.75,2.1);A2.bx(x,.45,9.18,.9,1.1,.06);for(let k=0;k<7;k++)A2.l(x-.36,.6+k*.13,9.23,x+.36,.6+k*.13,9.23);A2.circ(x+.32,1.72,9.2,.07,'z',10)}
// fans
for(let i=0;i<6;i++){const x=-4.5+i*1.8;A.bx(x,.3,5.7,1.66,1.75,.95);A3.circ(x,1.18,6.19,.72,'z',30).circ(x,1.18,6.19,.22,'z',16);for(let k=0;k<9;k++){const a=k/9*6.283;A3.l(x+Math.cos(a)*.22,1.18+Math.sin(a)*.22,6.19,x+Math.cos(a+.6)*.7,1.18+Math.sin(a+.6)*.7,6.19)}}
// 2 CPU heatsinks with fins, RAM either side
for(const s of[-1,1]){const x=s*2.65;A.bx(x,.32,1.9,2.3,.35,3);for(let k=0;k<17;k++)A3.bx(x-1.05+k*.131,.67,1.9,.05,1.15,2.9);for(const q of[-1,1])for(const w of[-1,1])A3.circ(x+q*1.02,.7,1.9+w*1.35,.12,'y',12);
 for(const q of[-1,1])for(let k=0;k<4;k++){const X=x+q*(1.42+k*.27);A3.bx(X,.32,1.9,.09,1.3,3.9);for(let c=0;c<8;c++)A2.bx(X+.06,.72,.32+c*.45,.04,.62,.34)}}
// chipset, cards, psu, caps
A.bx(-3.2,.32,-3.4,1.9,.5,1.9,{hatch:.16});for(let k=0;k<9;k++)A3.bx(-4+k*.2,.82,-3.4,.07,.4,1.7);
for(let i=0;i<4;i++){const x=-.6+i*.95;A.bx(x,.32,-5.1,.12,1.6,5.4);A3.bx(x+.13,.8,-4.4,.12,.7,1.3);A3.bx(x+.13,.7,-6.3,.12,.5,.8);for(let c=0;c<9;c++)A2.bx(x+.09,.45,-3+-c*.22,.05,.12,.1)}
for(const z of[-3.7,-7]){A.bx(4.3,.3,z-.1,2,1.65,3,{hatch:.22});A3.circ(4.3,1.96,z-.1,.7,'y',28).circ(4.3,1.96,z-.1,.45,'y',22).circ(4.3,1.96,z-.1,.2,'y',14)}
for(let i=0;i<34;i++){const x=-5+R()*4.3,z=-8.3+R()*3.8;A3.cy(x,.32,z,.13,.4+R()*.2,14)}for(let i=0;i<120;i++){const x=(R()-.5)*10,z=-8+R()*12.6;A2.bx(x,.32,z,.2,.08,.1)}
// lid floating above
const LID=new Ink(2.2);LID.bx(0,0,0,11.4,.14,16.5);for(let i=0;i<18;i++)for(let j=0;j<5;j++)LID.l(-3.6+i*.42,.15,-6.4+j*.55,-3.6+i*.42,.15,-6.05+j*.55);LID.bx(0,.14,2.5,2.2,.06,.7);
const V=new Ink(1.4,'#1d1b1899');for(const s of[-1,1])for(const q of[-1,1])for(let k=0;k<14;k++)V.l(s*5.6,2.3+k*.5,q*8.1,s*5.6,2.55+k*.5,q*8.1);
// ---- system around it (each rack 12x34x18)
const racks=[],K=[];const rackAt=(x,z)=>{const a=new Ink(2.0);a.bx(x,0,z,12.4,34,18,{hatch:1.1});a.bx(x,34,z,12.8,1,18.4);for(const q of[-1,1])for(const u of[-1,1])a.bx(x+q*5.4,-1,z+u*8,1,1,1);
 for(let i=0;i<15;i++){const y=1.2+i*2.15;a.l(...[[x-5.6,y],[x+5.6,y],[x+5.6,y],[x+5.6,y+1.8],[x+5.6,y+1.8],[x-5.6,y+1.8],[x-5.6,y+1.8],[x-5.6,y]].flatMap(([p,q])=>[p,q,z+9.03]));for(let k=0;k<6;k++){const X=x-5+k*1.2;a.l(X,y+.4,z+9.05,X,y+1.4,z+9.05,X+.8,y+.4,z+9.05,X+.8,y+1.4,z+9.05,X,y+.9,z+9.05,X+.8,y+.9,z+9.05)}a.circ(x+4.3,y+.9,z+9.05,.45,'z',12)}
 for(const q of[-1,0,1]){a.circ(x+q*3.8,35.02,z,1.7,'y',22).circ(x+q*3.8,35.02,z,.6,'y',12);for(let k=0;k<6;k++){const g=k/6*6.283;a.l(x+q*3.8+Math.cos(g)*.6,35.02,z+Math.sin(g)*.6,x+q*3.8+Math.cos(g+.7)*1.65,35.02,z+Math.sin(g+.7)*1.65)}}return a.make()};
const RX=[-54,-36,-18,18,36,54];const row=RX.map(x=>[rackAt(x,0),x]);
const LB=new Ink(2.2);LB.bx(0,0,58,30,3,16);LB.bx(0,3,58,26,9,12,{hatch:.9});for(let i=0;i<12;i++){LB.l(...[[-11.6+i*2,5],[-10.2+i*2,5],[-10.2+i*2,5],[-10.2+i*2,7],[-10.2+i*2,7],[-11.6+i*2,7],[-11.6+i*2,7],[-11.6+i*2,5]].flatMap(([p,q])=>[p,q,64.05]));LB.circ(-10.9+i*2,9.4,64.05,.3,'z',10)}for(let i=0;i<9;i++)LB.l(-9+i*2.2,12.02,54,-9+i*2.2,12.02,62);LB.make();
const DB=[];for(const[x,z,h]of[[-28,-62,3],[-5,-62,3],[18,-62,3]]){const a=new Ink(2.1);for(let k=0;k<h;k++){a.cy(x,k*8.4,z,10,7.4,48);for(let q=0;q<14;q++){const g=-AZ+Math.PI/2+(-.75+q*.115);a.l(x+Math.cos(g)*10.03,k*8.4+1.6,z+Math.sin(g)*10.03,x+Math.cos(g)*10.03,k*8.4+3.4,z+Math.sin(g)*10.03)}}a.circ(x,(h-1)*8.4+7.42,z,7,'y',40).circ(x,(h-1)*8.4+7.42,z,2.4,'y',24);DB.push(a.make())}
const CA=new Ink(2.1);for(let k=0;k<5;k++){CA.bx(-58,k*3.6,-62,20,2.6,20,{hatch:.8,col:k%2?'#ffe4cf':'#ffffff'})}for(let i=0;i<5;i++)for(let j=0;j<5;j++)CA.bx(-65+i*3.5,17,-69+j*3.5,2.4,.5,2.4);CA.make();
// users: many small phones, far front
const U=new Ink(1.7);const up=[];for(let j=0;j<7;j++)for(let i=0;i<17;i++){const x=-48+i*6+(R()-.5)*2,z=84+j*7.5+(R()-.5)*2;up.push([x,z]);U.bx(x,0,z,2.6,5,.5);U.l(x-1,1,z+.27,x+1,1,z+.27,x-1,4.2,z+.27,x+1,4.2,z+.27);U.circ(x,.55,z+.27,.18,'z',8)}U.make();
const GR=new Ink(1.1,'#1d1b1822');for(let i=-20;i<=20;i++){GR.l(i*9,-1.05,-110,i*9,-1.05,165,-180,-1.05,i*9,180,-1.05,i*9)}GR.make();
for(const a of[A,A2,A3,LID,V])a.make();
// ---- story
import{captions,tag,keys,show,LEAD}from'./cap.js';
const P=(...p)=>{const c=new THREE.CurvePath();const v=p.map(q=>new THREE.Vector3(...q));for(let i=1;i<v.length;i++)c.add(new THREE.LineCurve3(v[i-1],v[i]));return c};
const F=[],add=(c,on,off,o={})=>F.push({c,on,off,n:9,sz:1,sp:.42,...o});
const xs=[...RX,0],DX=[-28,-5,18];
add(P([0,.3,46],[0,.3,9.6]),.2,19.4,{near:1,n:22});                       // users straight into one machine
for(const x of xs)add(P([x*.2,.3,50],[x*.2,.3,32],[x,.3,32],[x,.3,11]),23.6,99);  // balancer -> servers
for(let i=0;i<17;i+=2)add(P([-48+i*6,.3,81],[-48+i*6,.3,75],[(i-8)*1.2,.3,75],[(i-8)*1.2,.3,67]),22.9,99);
for(const x of xs)add(P([x,.3,-10],[x,.3,-32],[DX[0],.3,-32],[DX[0],.3,-51]),26.4,31.2,{n:16,sp:.16});  // everyone asks one database
for(const x of xs){const d=DX[Math.abs(x)%3];add(P([x,.3,-10],[x,.3,-32],[d,.3,-32],[d,.3,-51]),31.2,99,{n:x==0?6:7})}
for(const x of[-54,-36,-18])add(P([x,.3,-10],[x,.3,-30],[-58,.3,-30],[-58,.3,-51]),35.3,99,{n:10,sp:.6});
const lines=F.map(f=>{const k=new Ink(2.6,'#d9480f88');for(const q of f.c.curves)k.l(q.v1.x,0,q.v1.z,q.v2.x,0,q.v2.z);k.make();return k});
const dm=inst(scene,box,new THREE.MeshBasicMaterial({color:'#d9480f'}),Array.from({length:F.reduce((a,f)=>a+f.n,0)},()=>[0,0,0,1e-5]));
const CE=new Ink(3,'#c23f0a');for(const s of[-1,1])for(let k=0;k<12;k++){CE.l(-13+k*2.2,0,s*20,-11.8+k*2.2,0,s*20)}for(const s of[-1,1])for(let k=0;k<18;k++)CE.l(s*13,0,-20+k*2.25,s*13,0,-18.8+k*2.25);CE.make();
const L=[label('CPU','chạy code','L',470,'#1d1b18'),label('Ổ đĩa','giữ dữ liệu','L',1210,'#1d1b18'),label('Card mạng','trả lời từng người','R',470,'#1d1b18')];
const Q=[label('Bộ chia tải','chia đều request','R',1190,'#c23f0a'),label('Database chính','nơi ghi dữ liệu','L',430,'#c23f0a'),label('Bản sao','chuyên để đọc','R',430,'#c23f0a'),label('Cache','câu hay bị hỏi lại','L',560,'#c23f0a')];
const lim=tag('Giới hạn của một máy','#c23f0a'),jam=tag('Nghẹt ở đây','#c23f0a'),cost=tag('Máy mạnh hơn','#1d1b18');
const cap=await captions(3),$=i=>document.getElementById(i);
row.sort((a,b)=>Math.abs(a[1])-Math.abs(b[1]));
// half-height, target x,y,z
const cam$=keys([[0,30,0,3,8],[5.9,24,0,3,4],[7,23,0,2.2,-1],[11.2,22,0,2.2,-1],[13,34,0,4,0],[16.4,37,0,6,0],[19.5,36,0,6,0],[21.6,112,0,0,14],[25.8,132,0,-10,30],[27.6,92,-10,-4,-28],[31,96,-6,-4,-28],[32.6,106,0,-4,-26],[34.6,110,-8,-4,-22],[37.4,122,-6,-6,-10],[40,150,0,-10,16],[46,143,0,-10,16]]);
const oc=new THREE.Color('#1d1b18'),rc=new THREE.Color('#c23f0a');
window.renderAt=T=>{const t=T-LEAD;
 const far=t>19.6,dead=t>17.72&&t<19.6;const grow=t<11.6||far?1:1+.95*ss(12.9,14.4,t);
 const shake=(t>4.6&&t<5.8?.12:0)+(t>16.8&&t<17.72?.18:0),sh=[Math.sin(t*61)*shake,0,Math.cos(t*53)*shake];
 for(const a of[A,A2,A3,LID,V]){a.show(1);a.g.scale.setScalar(grow);a.g.position.set(...sh)}V.show(0);
 const op=ss(6.4,7.6,t)*(1-ss(11,11.9,t));LID.g.position.set(sh[0],lerp(2.2,6.5,ss(0,.6,op))*grow,sh[2]+lerp(0,-14.5,op)*grow);
 const heat=Math.max(ss(4.2,5.2,t)*(1-ss(5.8,6.3,t)),ss(16.4,17.4,t)*(t<19.6?1:0));
 const z=ss(19.6,21.6,t);for(const a of[A,A2,A3,LID]){a.m.linewidth=a.w*lerp(1,.35,z);a.m.color.copy(oc).lerp(rc,heat)}
 CE.show(t>15.9&&t<19.6?ss(15.9,16.5,t):0);CE.g.position.y=6.4;
 let n=1;row.forEach(([a],i)=>{const k=ss(20.1+Math.floor(i/2)*.35,21+Math.floor(i/2)*.35,t);a.show(k);if(k>.6)n+=15});
 LB.show(ss(22.6,23.5,t));DB[0].show(ss(26.2,27,t));DB[1].show(ss(31.2,32,t));DB[2].show(ss(31.5,32.4,t));CA.show(ss(34.5,35.6,t));U.show(ss(21.2,22.8,t));GR.show(1);
 const jm=ss(27.2,27.8,t)*(1-ss(31,31.4,t));DB[0].m.color.copy(oc).lerp(rc,jm);
 const[hh,tx,ty,tz]=cam$(t),asp=W/H;cam.top=hh;cam.bottom=-hh;cam.left=-hh*asp;cam.right=hh*asp;cam.updateProjectionMatrix();cam.position.set(tx+Math.sin(AZ)*Math.cos(EL)*100,ty+Math.sin(EL)*100,tz+Math.cos(AZ)*Math.cos(EL)*100);cam.lookAt(tx,ty,tz);cam.updateMatrixWorld();
 let q=0;F.forEach((f,i)=>{const live=t>f.on&&t<f.off,a=live?ss(f.on,f.on+.8,t):0;lines[i].show(live?a:0);
  for(let j=0;j<f.n;j++,q++){let load=1;if(f.near)load=t<6?lerp(.25,1,ss(0,5,t)):t<11.6?.35:lerp(.4,1,ss(11.6,16,t));
   if(!live||dead&&f.near||j/f.n>a*load){put(dm,q,0,0,0,1e-5);continue}
   const u=((f.near?t*.55:t*f.sp)+j*.618+i*.071)%1,p=f.c.getPointAt(u),g=f.c.getTangentAt(u),s=(f.near?.62:hh/120),lx=Math.abs(g.x)>.5;put(dm,q,p.x,f.near?1:.7,p.z,(lx?2.5:1.1)*s,1.1*s,(lx?1.1:2.5)*s)}});
 const v=(...p)=>new THREE.Vector3(...p),lb=(o,on,off,p)=>o(p,cam,ss(on,on+.5,t)*(1-ss(off,off+.3,t)));
 lb(L[0],8.35,10.9,v(-2.9,1.85,1.2));lb(L[1],9.1,10.9,v(-2,1.2,9.2));lb(L[2],10,10.9,v(1.3,1.9,-5));
 lb(Q[0],22.9,25.7,v(13,8,58));lb(Q[1],30.2,32.8,v(-28,25,-62));lb(Q[2],31.7,32.8,v(18,25,-62));lb(Q[3],35.4,37.4,v(-58,18,-62));
 cost(v(0,8,0),cam,(t>13.4&&t<15)?1:0);lim(v(0,9.5,-12),cam,(t>16.3&&t<17.7)?1:0);jam(v(-28,28,-62),cam,(t>27.4&&t<30)?1:0);
 show('stamp',dead?1:0);show('ti',1-ss(5.6,6,t));show('tb',ss(6.2,6.6,t));
 $('sv').textContent=n;$('bv').textContent=t<11.5?'1 · Một máy':t<19.6?'2 · Máy to hơn':t<26?'3 · Nhân bản':t<32.8?'4 · Tách database':t<37.7?'5 · Thêm cache':'Cả hệ thống';
 cap(t);r.render(scene,cam)};
window.renderAt(0);window.ready=true;
