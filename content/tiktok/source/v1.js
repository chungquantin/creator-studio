import{THREE,setup,tex,inst,put,mesh,rng,ss,lerp,clamp}from'./lib.js';
import{RoundedBoxGeometry}from'three/addons/geometries/RoundedBoxGeometry.js';
await document.fonts.load('800 40px B');
const S=setup({bg:'#dccfb9',exposure:.74,env:.5,dof:.00007}),{scene,cam}=S,R=rng(11);
const M=(c,r=.6,m=0,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,...o});
const sun=new THREE.DirectionalLight('#fff0d8',3.3);sun.position.set(-20,34,12);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-26,right:26,top:28,bottom:-28,far:110});sun.shadow.bias=-.0004;sun.shadow.radius=4;scene.add(sun);
const box=new THREE.BoxGeometry(1,1,1),rb=new RoundedBoxGeometry(1,1,1,4,.12),rs=new RoundedBoxGeometry(1,1,1,3,.05),cyl=new THREE.CylinderGeometry(.5,.5,1,32),sph=new THREE.SphereGeometry(.5,16,12);
const C={or:'#ee6a2c',ink:'#2b2f36',wh:'#f7f4ee',st:'#c9c6bf',teal:'#2f7f86'};
mesh(scene,new THREE.PlaneGeometry(1600,1600),M('#cdbd9f',.95),0,-2.6,0).rotation.x=-Math.PI/2;
// slab: layered base showing cables underneath
mesh(scene,new RoundedBoxGeometry(23,1,40,4,.3),M('#d8d1c4',.8),0,-.5,0);mesh(scene,new RoundedBoxGeometry(22.4,.7,39.4,4,.2),M('#8f8777',.9),0,-1.3,0);mesh(scene,new RoundedBoxGeometry(23,.5,40,4,.2),M('#c7bfb0',.8),0,-1.85,0);
const pipe=[];for(let i=0;i<30;i++)pipe.push([-10.4+i*.72,-1.3,19.75,.26,.5,.26,0,[C.or,C.teal,'#e8c25a','#59606b'][i%4]]);inst(scene,cyl,M('#fff',.45),pipe);
// ground tiles
const tile=[];for(let x=-11;x<11;x++)for(let z=-19;z<19;z++){if(Math.abs(x+.5)<1.7)continue;tile.push([x+.5,.02,z+.5,.95,.06,.95,0,['#cfc2a8','#c6b89c','#d6cab2'][Math.floor(R()*3)]])}inst(scene,rs,M('#fff',.85),tile);
// road
mesh(scene,box,M('#4a4d53',.85),0,.03,0).scale.set(3,.08,39.4);const br=mesh(scene,box,M('#4a4d53',.85),6,.075,3.4);br.scale.set(10.6,.05,2.5);const bl=mesh(scene,box,M('#4a4d53',.85),0,.07,9);bl.scale.set(17,.05,2.4);
const mk=[];for(let z=-19;z<19;z+=1.3){mk.push([-1.35,.085,z,.07,.02,.8],[1.35,.085,z,.07,.02,.8])}for(let i=0;i<8;i++)mk.push([-1.05+i*.3,.09,-1.5,.17,.02,.9]);for(let i=0;i<7;i++)mk.push([2+i*1.3,.115,3.4,.6,.02,.08]);inst(scene,box,M('#f3efe6',.7),mk,{cast:false});
const curb=[];for(let z=-19.3;z<19.4;z+=.62){const c=Math.round(z/.62)%2?C.wh:'#bdb6a8';if(!(z>7.6&&z<10.4))curb.push([-1.62,.13,z,.2,.2,.58,0,c]);if(!(z>2&&z<4.8)&&!(z>7.6&&z<10.4))curb.push([1.62,.13,z,.2,.2,.58,0,c])}inst(scene,rs,M('#fff',.7),curb);
// ---- toll gate
const gate=new THREE.Group();gate.position.z=0;scene.add(gate);
for(const s of[-1,1]){mesh(gate,rs,M(C.wh,.5),s*2.5,2.3,0).scale.set(.75,4.6,1.5);mesh(gate,rs,M(C.or,.5),s*2.5,.5,0).scale.set(.85,.5,1.6);mesh(gate,rs,M('#22262d',.2,.2),s*2.5,2.4,.77).scale.set(.45,1.3,.04)}
mesh(gate,new RoundedBoxGeometry(7,.95,4.2,4,.14),M(C.wh,.5),0,4.9,-.6);mesh(gate,box,M(C.or,.5),0,4.55,1.26).scale.set(7,.18,.05);
const sign=mesh(gate,new THREE.PlaneGeometry(6.6,.73),M('#fff',.5,0,{map:tex(1400,155,c=>{c.fillStyle='#22262d';c.fillRect(0,0,1400,155);c.fillStyle='#ffb27a';c.font='800 104px B';c.textAlign='center';c.fillText('RATE LIMITER',700,114)}),emissive:'#fff',emissiveIntensity:.0}),0,5.62,1.1,false);sign.rotation.x=-.5;mesh(gate,rs,M('#22262d',.4),0,5.6,1.02).scale.set(6.8,.85,.1);gate.children.at(-1).rotation.x=-.5;
// booth details
mesh(gate,rs,M(C.teal,.5),-4.2,1.1,.4).scale.set(1.7,2.2,2);mesh(gate,rs,M('#cfe6ea',.08,0,{transparent:true,opacity:.75}),-4.2,1.5,1.42).scale.set(1.3,.9,.05);mesh(gate,rs,M(C.wh,.5),-4.2,2.3,.4).scale.set(2.1,.18,2.4);
// token tank
const TY=5.4,TZ=-1.1,tank=mesh(gate,new THREE.CylinderGeometry(1.55,1.55,4.3,48,1,true),new THREE.MeshPhysicalMaterial({color:'#dff1f3',roughness:.05,transparent:true,opacity:.24,side:THREE.DoubleSide,clearcoat:1,depthWrite:false}),0,TY+2.2,TZ,false);
for(const y of[0,4.35])mesh(gate,new THREE.CylinderGeometry(1.72,1.72,.24,48),M('#3a3f48',.35,.7),0,TY+y,TZ);const rod=[];for(let i=0;i<8;i++){const a=i/8*6.283;rod.push([Math.cos(a)*1.64,TY+2.2,TZ+Math.sin(a)*1.64,.08,4.3,.08])}inst(gate,cyl,M('#3a3f48',.35,.8),rod);
const tick=[];for(let i=1;i<9;i++)tick.push([-.0,TY+.12+i*.5,1.58+TZ,i%2?.35:.6,.035,.03]);inst(gate,box,M('#3a3f48',.5),tick);
mesh(gate,new THREE.CylinderGeometry(.35,.7,.9,32),M(C.or,.4),0,TY+4.9,TZ);const el=mesh(gate,new THREE.TorusGeometry(1.7,.28,16,32,Math.PI/2),M(C.or,.4),1.7,TY+5.3,TZ);el.rotation.z=Math.PI/2;mesh(gate,cyl,M(C.or,.4),3.4,TY+2.6,TZ).scale.set(.56,5.4,.56);// feed pipe
const coinG=new THREE.CylinderGeometry(.62,.62,.2,36),coinM=M(C.or,.32,.25,{clearcoat:.7,emissive:'#7a2500',emissiveIntensity:.25}),coin=inst(gate,coinG,coinM,Array.from({length:16},()=>[0,-9,0]));
const arm=new THREE.Group();arm.position.set(-1.95,1.35,1);gate.add(arm);for(let i=0;i<9;i++)mesh(arm,rs,M(i%2?C.wh:'#d63a2e',.5),.22+i*.42,0,0).scale.set(.42,.16,.12);mesh(gate,rs,M(C.ink,.4),-2.05,.75,1).scale.set(.4,1.4,.4);
// ---- racks & cooling (3 servers)
const led=[],rk=[],un=[],ve=[],foot=[],bays=[-6.6,0,6.6];
for(const bx of bays)for(let q=0;q<3;q++){const x=bx+(q-1)*1.55,z=14.6;rk.push([x,2.3,z,1.42,4.4,2.6]);foot.push([x,.12,z,1.5,.2,2.7]);for(let u=0;u<17;u++){const y=.42+u*.235;un.push([x,y,z+1.31,1.24,.19,.05,0,u%5==4?'#4a515c':'#363c46']);for(let k=0;k<6;k++)ve.push([x-.5+k*.12,y,z+1.345,.07,.09,.02]);led.push([x+.36,y,z+1.35,.06,.06,.03],[x+.48,y,z+1.35,.06,.06,.03])}}
inst(scene,rs,M('#23272f',.42,.35),rk);inst(scene,rs,M('#8b8578',.7),foot);inst(scene,rs,M('#fff',.4,.3),un);inst(scene,box,M('#0d0f12',.8),ve,{cast:false});const ledM=inst(scene,box,new THREE.MeshBasicMaterial({color:'#fff'}),led,{cast:false,recv:false});led.forEach((_,i)=>ledM.setColorAt(i,new THREE.Color('#5fe39a')));
const tops=[],fans=[];for(const bx of bays){mesh(scene,new RoundedBoxGeometry(5,.5,3,3,.1),M(C.wh,.5),bx,4.78,14.6);for(let q=0;q<3;q++){tops.push([bx+(q-1)*1.5,5.08,14.6,1.25,.16,1.25]);for(let f=0;f<4;f++)fans.push([bx+(q-1)*1.5,5.18,14.6,f])}}inst(scene,cyl,M('#454b55',.5,.5),tops);const fm=inst(scene,box,M('#aeb4bd',.4,.6),fans.map(()=>[0,-9,0]));
// cable trays
const cab=[];for(const bx of bays)for(let i=0;i<7;i++)cab.push([bx-1.5+i*.5,.14,11.6,.09,.09,3.6,0,[C.or,C.teal,'#e8c25a'][i%3]]);inst(scene,rs,M('#fff',.5),cab);
// ---- set dressing
const tr=[],lv=[],bol=[],bt=[],crate=[],lamp=[],lh=[];
for(const[x,z]of[[-9.6,-16],[-8.2,-12.5],[-9.9,-9],[9.7,-15],[8.4,-11],[10,-7.4],[-9.8,4],[9.8,-1.5],[-6.4,-16.8],[5.8,-17]]){tr.push([x,.6,z,.22,1.2,.22]);for(let i=0;i<9;i++)lv.push([x+(R()-.5)*1.1,1.6+R()*1.2,z+(R()-.5)*1.1,.9+R()*.6,.8+R()*.5,.9+R()*.6,0,['#7d9a62','#8dab6e','#6c8a57'][i%3]])}
inst(scene,cyl,M('#7a5c42',.9),tr);inst(scene,sph,M('#fff',.9),lv);
for(let z=-18;z<-2;z+=1.6)for(const s of[-1,1]){bol.push([s*2.15,.35,z,.2,.7,.2]);bt.push([s*2.15,.66,z,.215,.1,.215])}inst(scene,cyl,M(C.wh,.5),bol);inst(scene,cyl,M(C.or,.5),bt);
for(let i=0;i<34;i++){const s=R()<.5?-1:1,x=s*(4+R()*3.6),z=-3.2-R()*4.5,h=.5+R()*.5;crate.push([x,h/2+.05,z,.7+R()*.5,h,.7+R()*.5,R()*.5,['#d2a873','#c4955d','#dfbd8d',C.teal][i%4]])}inst(scene,rs,M('#fff',.8),crate);
for(let z=-17;z<19;z+=7)for(const s of[-1,1]){lamp.push([s*3,1.7,z,.1,3.4,.1]);lh.push([s*2.65,3.4,z,.8,.1,.24])}inst(scene,cyl,M(C.ink,.4,.5),lamp);inst(scene,rs,M(C.ink,.4,.5),lh);
// source buildings: phones + laptops sending requests
for(const[x,z,r]of[[-5.4,-13,.25],[5.2,-13.6,-.25],[-6.2,-9.2,.35],[6.1,-9.4,-.3]]){const g=new THREE.Group();g.position.set(x,.1,z);g.rotation.set(0,r,0);scene.add(g);const p=mesh(g,new RoundedBoxGeometry(1.9,3.7,.26,5,.12),M('#20242b',.25,.6),0,2,0);p.rotation.x=-.22;const sc=mesh(p,new THREE.PlaneGeometry(1.7,3.45),new THREE.MeshBasicMaterial({map:tex(340,690,(c,w,h)=>{const q=rng(x*99|0);c.fillStyle='#f3efe8';c.fillRect(0,0,w,h);c.fillStyle='#ee6a2c';c.fillRect(0,0,w,80);for(let i=0;i<6;i++){c.fillStyle='#d9d1c3';c.fillRect(22,110+i*94,72,72);c.fillStyle='#8b8579';c.fillRect(112,122+i*94,100+q()*100,14);c.fillStyle='#c5bdae';c.fillRect(112,150+i*94,60+q()*130,12)}})}),0,0,.14,false);mesh(g,rs,M(C.st,.6),0,.1,0).scale.set(2.2,.2,1.4)}
// workers
const wb=[],wh=[],hat=[];for(const[x,z]of[[-3.4,2.2],[-4.8,6.4],[3.6,6.2],[4.6,-1.6],[-5.4,10.9],[5.6,11],[-3.2,-4]]){wb.push([x,.62,z,.42,.85,.34,0,z%2>0?C.teal:C.or]);wh.push([x,1.22,z,.38]);hat.push([x,1.38,z,.46,.24,.46])}inst(scene,rb,M('#fff',.7),wb);inst(scene,sph,M('#e2b48c',.7),wh);inst(scene,sph,M('#f1c94a',.5),hat);
import{captions,tag,keys,show,LEAD}from'./cap.js';
const SP=5.2,CAPN=8,range=(a,b,s)=>{const o=[];for(let x=a;x<b;x+=s)o.push(x);return o};
// segments: a..b seconds, bucket start, seconds per new token, gate-arrival times
const segs=[
 {a:-9,b:5.12,s:-6,tok:1,rate:1.35,arr:range(-6,7,.31)},
 {a:5.12,b:13.3,free:1,arr:range(1,17,.2)},
 {a:13.3,b:21.32,s:17.7,tok:8,rate:1.5,arr:range(18.95,24,.62)},
 {a:21.32,b:27.42,s:21.32,tok:3,rate:.42,arr:[...range(25.1,26.5,.24),28,28.5]},
 {a:27.42,b:43.3,s:27.42,tok:4,rate:1.35,arr:[...range(27.5,34.4,.23),36.5,38.2,39.8,41.3,42.8,44.4]},
 {a:43.3,b:99,s:40,tok:1,rate:1.5,arr:[...range(40,47.6,.33)]}];
for(const g of segs){let tok=g.tok,last=g.s;g.q=g.arr.map((t,k)=>{const q={g:t,ok:true,who:(k*7)%5!=0};if(!g.free){tok=Math.min(CAPN,tok+Math.max(0,t-last)/g.rate);last=t;q.ok=tok>=1;if(q.ok)tok--;q.tok=tok}return q})}
const tokAt=(g,t)=>{if(g.free)return 0;if(g.a==13.3&&t<17.7)return Math.floor(clamp((t-16.35)/1.2)*8.01);let tok=g.tok,last=g.s;for(const q of g.q){if(q.g>t)break;tok=q.tok;last=q.g}return Math.min(CAPN,tok+Math.max(0,t-last)/g.rate)};
const slow=t=>t<8.6?t:t<11?8.6+(t-8.6)-(t-8.6)**2*.15:10.136+(t-11)*.28;
const n=Math.max(...segs.map(g=>g.q.length)),off=k=>Array.from({length:k},()=>[0,-9,0]);
const body=inst(scene,rb,M('#fff',.4,0,{clearcoat:.5}),off(n)),cabn=inst(scene,rb,M('#20242b',.15,.3),off(n)),whl=inst(scene,sph,M('#17191d',.8),off(n*4)),carry=inst(scene,coinG,coinM,off(n));
for(let i=0;i<n;i++)body.setColorAt(i,new THREE.Color(C.wh));
const pos=(q,i,T)=>{const u=(T-q.g)*SP;if(!q.ok){if(u<4.4)return[0,u-1,0];return[u-4.4,3.4,Math.PI/2]}const b=[-6.6,0,6.6][i%3];if(b==0)return[0,Math.min(u-1,11.9),0];if(u<10)return[0,u-1,0];const x=Math.min(u-10,6.6);if(x<6.6)return[Math.sign(b)*x,9,Math.sign(b)*Math.PI/2];return[b,Math.min(9+u-16.6,11.9),0]};
const cap=await captions(1),$=i=>document.getElementById(i),col=new THREE.Color();
const T429=Array.from({length:6},()=>tag('429','#c22620')),hot=tag('Server quá tải','#c22620'),wait=tag('Người khác phải chờ','#26211c'),full=tag('Đầy: 8/8','#26211c'),plus=tag('+1 token','#b83a08'),empty=tag('Hết token','#c22620');
// az, el, dist, target x,y,z
const cam$=keys([[0,.6,.46,54,.4,2.6,1.4],[5.12,.46,.42,50,.4,2.8,1.4],
 [5.12,.72,.62,86,-.4,-1,1],[13.3,.5,.56,66,-.6,-1,7],
 [13.3,.62,.5,64,.2,3,1],[16.2,.55,.4,50,.2,4.4,0],[18.3,.55,.4,48,.2,3.6,0],[21.32,.42,.42,56,.3,2.6,1.6],
 [21.32,.5,.37,42,.3,6.2,-1],[24.4,.36,.37,41,.3,6,-1],[27.42,.3,.42,56,.4,2.6,2],
 [27.42,.62,.46,62,.6,2.4,1.2],[30,.6,.44,56,1,2.4,1.6],[34.4,.5,.42,52,.9,2.7,1.4],[36,.44,.38,46,.4,4.6,0],[37.7,.44,.42,52,.4,2.8,1.4],[43.3,.68,.56,92,-.3,1,2.6],
 [43.3,.52,.4,50,.5,3.4,.4],[49.4,.62,.38,42,.3,5.6,-.5]]);
cam.far=1500;cam.updateProjectionMatrix();
window.renderAt=T=>{const t=T-LEAD,g=segs.find(g=>t<g.b),S5=g.free,clock=S5?slow(t):t;
 gate.visible=!S5;gate.position.y=g.a==13.3?(x=>x<1?13*(1-x*x):Math.abs(Math.sin((x-1)*5))*.5*Math.exp(-(x-1)*4))(clamp((t-13.45)/.95,0,9)):0;
 const tk=tokAt(g,t);let ok=0,bad=0,armT=0,k9=0;
 for(let i=0;i<n;i++){const q=g.q[i];let hid=!q,x,z,r;if(q){[x,z,r]=pos(q,i,clock);hid=z<-19.6||x>10.9||(q.ok&&z>=11.9)}
  if(hid){put(body,i,0,-9,0);put(cabn,i,0,-9,0);put(carry,i,0,-9,0);for(let k=0;k<4;k++)put(whl,i*4+k,0,-9,0)}
  else{const y=.42,dz=Math.cos(r),dx=Math.sin(r),after=t-q.g;put(body,i,x,y,z,.82,.5,.86,r);put(cabn,i,x+dx*.17,y+.32,z+dz*.17,.66,.3,.4,r);for(let k=0;k<4;k++){const a=(k&1?.4:-.4),b=(k&2?.28:-.28);put(whl,i*4+k,x+dz*a+dx*b,.2,z-dx*a+dz*b,.24)}
   col.set(C.wh);if(S5)col.set(q.who?'#e0a526':C.wh);else if(after>-.05)col.set(q.ok?C.or:'#cf2f2b');body.setColorAt(i,col);
   if(!S5&&q.ok&&after>-.25){const f=ss(-.25,.12,after);put(carry,i,x,lerp(TY,y+.62,f),lerp(TZ,z,f),.5)}else put(carry,i,0,-9,0);
   if(!q.ok&&after>.1&&after<1.5&&i%3==0&&k9<6)T429[k9++](new THREE.Vector3(x,1.5+after*.5,z),cam,Math.min(1,(1.5-after)*3))}
  if(q&&!S5&&t>q.g){q.ok?ok++:bad++;if(q.ok)armT=Math.max(armT,1-clamp(Math.abs(t-q.g-.22)/.42))}}
 while(k9<6)T429[k9++](null,cam,0);
 for(const m of[body,cabn,whl,carry])m.instanceMatrix.needsUpdate=true;body.instanceColor.needsUpdate=true;
 const c=Math.floor(tk+1e-6);for(let i=0;i<16;i++){if(i<c)put(coin,i,Math.sin(i*2.3)*.42,TY+.25+i*.42,TZ+Math.cos(i*2.9)*.36,1.35,1.5,1.35);else if(i==c&&tk<CAPN&&tk%1>.35){const f=(tk%1-.35)/.65;put(coin,i,0,lerp(TY+4.4,TY+.25+i*.42,f*f),TZ,1.2,1.4,1.2)}else put(coin,i,0,-9,0)}
 arm.rotation.z=ss(0,.6,armT)*1.25;
 const heat=S5?ss(8.8,10.8,t):0,r=rng(Math.floor(t*9));led.forEach((_,i)=>{const h=r()<heat;ledM.setColorAt(i,col.set(h?'#ff4a38':r()<.75?'#4fe08c':'#1d5a3b'))});ledM.instanceColor.needsUpdate=true;
 fans.forEach(([x,y,z,f],i)=>put(fm,i,x,y,z,1.05,.04,.16,t*(7+heat*12)+f*Math.PI/4));
 $('n1').textContent=c;$('n2').textContent=ok;$('n3').textContent=bad;
 show('ti',1-ss(4.7,5.1,t));show('hud',(t>18.2&&t<21.32)||(t>21.4&&t<43.3)?1:0);show('name',ss(38.8,39.2,t)*(t<43.3?1:0));
 const[a,e,d,tx,ty,tz]=cam$(t);cam.position.set(tx+Math.sin(a)*Math.cos(e)*d,ty+Math.sin(e)*d,tz+Math.cos(a)*Math.cos(e)*d);cam.lookAt(tx,ty,tz);cam.updateMatrixWorld();
 const V=(...p)=>new THREE.Vector3(...p);
 hot(V(0,5.8,14.6),cam,S5?ss(9.9,10.3,t):0);wait(V(0,1.6,-5),cam,S5?ss(11.2,11.6,t):0);
 full(V(-3.4,TY+4.2,TZ),cam,g.a==21.32&&c==8?1:0);plus(V(-3.6,TY+3,TZ),cam,(t>35.45&&t<36.5)?1:0);empty(V(-3.4,TY+2.6,TZ),cam,(c==0&&((t>29.1&&t<30.4)||t>46.6))?1:0);
 cap(t);S.draw(d)};
window.renderAt(0);window.ready=true;
