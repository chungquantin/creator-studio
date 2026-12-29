import{THREE,W,H,ss,lerp,clamp,label,rng}from'./lib.js';
import{captions,tag,keys,show,LEAD,cues,V,win,pop,plate,poly,rr,$}from'./kit.js';
import{scene,cam,r,Ink,stage,floor,dots,face,rack,laptop,frame,OR,INK,RD,orM}from'./ink.js';
const q=await cues(4),cap=await captions(4),R=rng(4);
// key moments from the voice
const t0=q('Đầu tiên'),tBook=q('cuốn danh bạ'),tRoot=q('máy chủ gốc'),tCom=q('đuôi chấm com'),tAuth=q('nơi giữ đúng'),tHand=q('Có địa chỉ rồi'),tS1=q('Bạn nghe tôi không'),tS2=q('Nghe còn bạn'),tS3=q('Nghe rõ'),tLock=q('Kế tiếp là khóa'),tKey=q('một chìa khóa'),tSpy=q('người đứng giữa'),tS=q('Đó là chữ S'),tSea=q('Giờ yêu cầu'),tDeep=q('nó đi dưới'),t99=q('Hơn chín mươi chín'),tSat=q('không phải vệ tinh'),tHtml=q('Server trả về'),tF=q('dựng khung'),tC=q('tô màu'),tI=q('rồi tải thêm hình'),tEnd=q('Vậy là trang'),tCache=q('vì máy đã nhớ'),tSpin=q('Còn trang quay');
// ------- stage A: laptop
const A=stage(0,0);floor(A,130,130,6);const lp=laptop(A,1.5);
function page(c,w,h,mode,k=1){c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#e9e1d2';c.fillRect(0,0,w,h*.13);['#d9480f','#1d1b18','#b8ad9a'].forEach((x,i)=>{c.fillStyle=x;c.beginPath();c.arc(w*.03+i*w*.028,h*.065,w*.009,0,7);c.fill()});c.fillStyle='#fff';rr(c,w*.13,h*.025,w*.82,h*.08,h*.04);c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();}
const scr=plate(lp.g,lp.W,lp.H,(c,w,h,typed,mode,caret,spin)=>{page(c,w,h);c.fillStyle=INK;c.font=`500 ${h*.055}px B`;c.fillText(typed+(caret?'|':''),w*.17,h*.083);
 if(mode=='blank'){c.fillStyle='#d9d0bf';c.font=`800 ${h*.1}px B`;c.textAlign='center';c.fillText('Trang trắng',w/2,h*.6)}
 if(mode=='wait'){c.strokeStyle='#e2d9c8';c.lineWidth=22;c.beginPath();c.arc(w/2,h*.56,h*.16,0,7);c.stroke();c.strokeStyle=OR;c.lineCap='round';c.beginPath();c.arc(w/2,h*.56,h*.16,spin,spin+1.7);c.stroke()}
 if(mode=='page'){c.fillStyle='#fbe3d3';c.fillRect(0,h*.13,w,h*.42);c.fillStyle=OR;c.font=`800 ${h*.12}px B`;c.fillText('Xin chào!',w*.06,h*.33);c.fillStyle=INK;c.font=`500 ${h*.05}px B`;c.fillText('Trang này vừa đi nửa vòng trái đất',w*.06,h*.43);c.fillStyle=INK;for(let i=0;i<3;i++){c.fillStyle=['#2f7f86','#e0a526','#d9480f'][i];rr(c,w*(.06+i*.31),h*.6,w*.26,h*.22,14);c.fill();c.fillStyle='#cfc5b2';c.fillRect(w*(.06+i*.31),h*.86,w*.22,h*.025);c.fillRect(w*(.06+i*.31),h*.91,w*.15,h*.025)}}},{px:80});scr.position.set(...lp.at);
const mug=new Ink(A,2.1);mug.cy(18,0,2,2,4,28).circ(18,4,2,1.6,'y',24);mug.circ(20.4,2.1,2,1.2,'z',18);mug.make();const note=new Ink(A,2);for(let i=0;i<4;i++)note.bx(-19,i*.5,3,9,.5,12);for(let i=0;i<7;i++)note.l(-22,2.02,-1.5+i*1.4,-16.5,2.02,-1.5+i*1.4);note.make();
// cache cabinet beside laptop
const cab=new Ink(A,2.2);cab.bx(-3,0,-27,22,16,9,{hatch:.9});for(let i=0;i<3;i++)for(let j=0;j<4;j++){const x=-11+j*5.4,y=1+i*5;cab.pl([[x,y,-22.4],[x+4.8,y,-22.4],[x+4.8,y+4.2,-22.4],[x,y+4.2,-22.4]],true);cab.pl([[x+1.7,y+2.2,-22.35],[x+3.1,y+2.2,-22.35]])}cab.make();const drw=new Ink(A,2.4,RD);drw.bx(.0,6.2,-19.6,4.6,3.8,5.4,{col:'#ffe4cf'});for(let i=0;i<5;i++)drw.pl([[-1.6,10.8,-21.4+i*.9],[1.6,10.8,-21.4+i*.9],[1.6,9,-21.4+i*.9],[-1.6,9,-21.4+i*.9]],true);drw.make();
// ------- stage B: DNS
const B=stage(1000,0);floor(B,220,220,8);
const book=new Ink(B,2.4),bl=new Ink(B,1.3);book.bx(0,0,34,26,2.6,17,{col:'#fff3e4'});book.l(0,2.65,25.5,0,2.65,42.5);for(let i=0;i<5;i++)book.l(-13,.4+i*.45,42.55,13,.4+i*.45,42.55);for(const s of[-1,1])for(let i=0;i<11;i++){bl.l(s*2,2.65,27+i*1.35,s*(8+R()*3),2.65,27+i*1.35)}book.make();bl.make();
const root=new Ink(B,2.2);root.cy(-14,0,4,9,3,44).cy(-14,3,4,7.6,20,44).cy(-14,23,4,9,2.4,44);for(let i=0;i<16;i++){const a=i/16*6.283;root.l(-14+Math.cos(a)*7.62,3,4+Math.sin(a)*7.62,-14+Math.cos(a)*7.62,23,4+Math.sin(a)*7.62)}root.cy(-14,25.4,4,5,4,36).cy(-14,29.4,4,1,6,12).circ(-14,38,4,2.6,'z',24).circ(-14,38,4,2.6,'x',24).circ(-14,38,4,2.6,'y',24);for(let i=0;i<3;i++)root.bx(-14,-.02,14+i*1.6,10-i,1.8-i*.6,1.6);root.make();
const com=new Ink(B,2.1);com.bx(16,0,-22,18,34,16,{hatch:1.2});for(let i=0;i<9;i++)for(let j=0;j<5;j++){const x=9+j*3,y=3+i*3.3;com.pl([[x,y,-13.95],[x+2,y,-13.95],[x+2,y+2.2,-13.95],[x,y+2.2,-13.95]],true)}com.bx(16,34,-22,19,1.4,17);com.make();
const au=new Ink(B,2.2);au.bx(-16,0,-52,20,13,15,{hatch:1.1});au.pl([[-26.5,13,-44],[-16,21,-44],[-5.5,13,-44]],true);au.pl([[-5.5,13,-44],[-16,21,-44],[-16,21,-60],[-5.5,13,-60]],true);au.pl([[-18.5,0,-44.4],[-18.5,7.5,-44.4],[-13.5,7.5,-44.4],[-13.5,0,-44.4]],true);for(const x of[-24,-11.5])au.pl([[x,5,-44.4],[x+4,5,-44.4],[x+4,9,-44.4],[x,9,-44.4]],true);au.bx(-1,0,-42,.7,5,.7).bx(-1,5,-42,3,2.6,4.4,{col:'#ffe4cf'});au.make();au.g.position.set(-26,0,8);
const sg=(p,w,h,x,y,z,txt,bg='#fff',fg=INK)=>{const s=face(plate(p,w,h,(c,W0,H0)=>{c.fillStyle=bg;rr(c,3,3,W0-6,H0-6,16);c.fill();c.strokeStyle=INK;c.lineWidth=5;c.stroke();c.fillStyle=fg;c.font=`800 ${H0*.5}px B`;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W0/2,H0*.53)},{px:44,alpha:true}));s.position.set(x,y,z);return s};
const sgs=[sg(B,17,4.6,12,9,42,'DNS gần bạn'),sg(B,17,4.6,-14,18,16,'Máy chủ gốc'),sg(B,17,4.6,18,42,-20,'Quản lý .com'),sg(B,20,4.6,-38,29,-42,'example.com')];
const N1=[0,3,33],hop=[[-14,3,16],[16,3,-12],[-42,3,-34]];const pathB=hop.map(h=>poly(N1,[h[0],3,33-(33-h[2])*.35],h));const dB=dots(B,60);
const lnB=pathB.map(c=>{const k=new Ink(B,2.4,'#d9480f99');for(const g of c.curves)k.l(g.v1.x,.3,g.v1.z,g.v2.x,.3,g.v2.z);k.make();return k});
const say=[tag('example.com ở đâu?',RD),tag('Hỏi nơi giữ .com',INK),tag('Hỏi nhà này nè',INK),tag('203.0.113.10',RD)];
// ------- stage C: handshake + lock
const C=stage(2000,0);floor(C,200,260,8);const l2=laptop(C,1.15);l2.g.position.set(0,0,44);const s2=plate(l2.g,l2.W,l2.H,(c,w,h)=>{page(c,w,h);c.fillStyle=INK;c.font=`500 ${h*.055}px B`;c.fillText('https://example.com',w*.17,h*.083);c.fillStyle='#e9e1d2';for(let i=0;i<5;i++)c.fillRect(w*.08,h*(.25+i*.13),w*(.4+(i*37%40)/100),h*.06)},{px:60});s2.position.set(...l2.at);
const rk=new Ink(C,2.1);rack(rk,-7,-44);rack(rk,7,-44);rk.make();
const wire=new Ink(C,3);wire.l(0,1.2,33,0,1.2,-35);wire.make();const tube=new Ink(C,2);for(let i=0;i<15;i++){const z=28-i*4;tube.circ(0,4,z,4,'z',26)}for(let i=0;i<8;i++){const a=i/8*6.283;tube.l(Math.cos(a)*4,4+Math.sin(a)*4,28,Math.cos(a)*4,4+Math.sin(a)*4,-28)}tube.make();
const lock=new THREE.Group();C.add(lock);const lo=new Ink(lock,2.8,RD);lo.bx(0,0,0,11,9,4,{col:'#ffe4cf'});lo.circ(0,4.8,2.05,1.3,'z',22);lo.pl([[-.6,3.8,2.05],[-1.1,1.8,2.05],[1.1,1.8,2.05],[.6,3.8,2.05]]);for(const o of[3.3,4.4])for(let i=0;i<16;i++){const a=i/16*Math.PI,b=(i+1)/16*Math.PI;for(const z of[-.7,.7])lo.l(Math.cos(a)*o,10.6+Math.sin(a)*o,z,Math.cos(b)*o,10.6+Math.sin(b)*o,z)}for(const o of[-4.4,-3.3,3.3,4.4])lo.l(o,9,.7,o,10.6,.7);lo.make();lock.position.set(0,15,0);
const key=new Ink(C,2.4,RD);const mkKey=z=>{key.circ(0,17,z,2.4,'x',24).circ(0,17,z,1.2,'x',18);key.l(0,17,z-2.4,0,17,z-9,0,17,z-9,0,15,z-9,0,17,z-7.4,0,15.4,z-7.4)};mkKey(27);mkKey(-15);key.make();
const spy=new Ink(C,2.3);spy.man(24,2,2.6,'#e4dccd');spy.bx(24,13.4,2,5.6,.5,5.6).bx(24,13.9,2,3.4,2.2,3.4,{hatch:.6});spy.make();
const dC=dots(C,40),hs=[tag('Bạn nghe tôi không?',INK),tag('Nghe. Còn bạn?',RD),tag('Nghe rõ!',INK)],spyT=tag('x9#Kq…vZ? Chịu.',INK),sT=tag('HTTPS',RD);
// ------- stage D: the sea
const D=stage(3000,0);const sea=new Ink(D,2.1),bed=new Ink(D,1.6);
sea.bx(0,-34,78,64,44,40,{hatch:2.4});sea.bx(0,-34,-88,64,44,40,{hatch:2.4});sea.bx(0,-38,-5,64,8,126);
for(let i=0;i<70;i++){const x=-30+R()*60,z=-66+R()*120,s=.5+R()*1.6;bed.bx(x,-30,z,s*1.6,s,s*1.3)}for(let i=0;i<40;i++){const x=-30+R()*60,z=-64+R()*118,h=2+R()*5;for(let k=0;k<3;k++)bed.pl([[x+k*.5,-30,z],[x+k*.5+.6,-30+h*.5,z],[x+k*.5-.2,-30+h,z]])}bed.make();
const wave=new Ink(D,1.7,'#2f7f86');for(let i=0;i<150;i++){const x=-31+R()*58,z=-66+R()*120,w=1.2+R()*2;wave.pl([[x,8,z],[x+w*.3,8.5,z],[x+w*.7,7.8,z],[x+w,8.2,z]])}wave.pl([[-32,8,58],[32,8,58],[32,8,-68],[-32,8,-68]],true);wave.make();
const town=(z,sg)=>{for(let i=0;i<16;i++){const x=-27+(i%6)*10.5+R()*2,zz=z+(R()-.5)*26,h=5+R()*16;sea.bx(x,10,zz,6,h,6,{hatch:1.1});for(let k=0;k<h/2.4-1;k++)for(let j=0;j<2;j++)sea.pl([[x-2+j*2.4,11+k*2.4,zz+3.05],[x-.6+j*2.4,11+k*2.4,zz+3.05],[x-.6+j*2.4,12.4+k*2.4,zz+3.05],[x-2+j*2.4,12.4+k*2.4,zz+3.05]],true)}};town(82,1);town(-90,-1);sea.make();
const cbP=[[0,9,60],[0,9,56],[0,-8,50],[0,-26,40],[0,-28.5,26],[0,-28.5,-36],[0,-26,-52],[0,-8,-62],[0,9,-67],[0,9,-72]];const cb=new THREE.CatmullRomCurve3(cbP.map(p=>V(...p)),false,'catmullrom',.3);const cable=new THREE.Mesh(new THREE.TubeGeometry(cb,200,.85,12),new THREE.MeshBasicMaterial({color:INK}));D.add(cable);
const rep=new Ink(D,2.2);for(const z of[16,-6,-28])rep.cy(0,-30.4,z,2.1,3.8,24,'#ffe4cf');rep.make();
const ship=new THREE.Group();D.add(ship);const sh=new Ink(ship,2.1);sh.bx(0,-1,0,7,4,22,{hatch:.8});sh.bx(0,3,6,6,5,5).bx(0,8,6,4,3,3.4);for(let i=0;i<3;i++)sh.bx(0,3,-1-i*3.2,5.6,2.6,2.8,{col:i%2?'#ffe4cf':'#fff'});sh.cy(0,11,6.4,.9,3,16);sh.make();
const fish=new Ink(D,1.8);for(let i=0;i<14;i++){const x=20+R()*10,y=-20+R()*22,z=-54+R()*96;fish.pl([[x,y,z],[x,y+.9,z+1.6],[x,y,z+3.4],[x,y-.9,z+1.6]],true).pl([[x,y,z+3.4],[x,y+.9,z+4.6],[x,y-.9,z+4.6]],true)}fish.make();
const satG=new THREE.Group();D.add(satG);const sa=new Ink(satG,2.2);sa.bx(0,0,0,5,6,5,{hatch:.8});for(const s of[-1,1]){sa.bx(0,2.4,s*10,.4,5,12);for(let i=0;i<6;i++)sa.l(.25,2.4,s*(4.6+i*2),.25,7.4,s*(4.6+i*2))}sa.cy(0,-2,0,2.8,1.4,26);sa.make();satG.position.set(0,50,-8);
const dD=dots(D,90),big=tag('Hơn 99% đi đường này',RD),less=tag('Vệ tinh: phần rất nhỏ',INK),rpT=tag('Trạm khuếch đại',INK);
// ------- stage E: page assembled in layers
const E=stage(4000,0);floor(E,150,150,7);const LW=34,LH=50;const sheet=(draw)=>{const g=new THREE.Group();E.add(g);const m=plate(g,LW,LH,draw,{px:26,alpha:true,side:THREE.DoubleSide});m.rotation.x=-Math.PI/2;const o=new Ink(g,2.4);o.pl([[-LW/2,0,-LH/2],[LW/2,0,-LH/2],[LW/2,0,LH/2],[-LW/2,0,LH/2]],true);o.make();g.o=o;g.m=m;return g};
const blk=[[.06,.04,.88,.08],[.06,.15,.88,.27],[.06,.46,.42,.2],[.52,.46,.42,.2],[.06,.7,.88,.05],[.06,.78,.7,.05],[.06,.86,.8,.05]];
const e1=sheet((c,w,h)=>{c.fillStyle='#fffdf8';c.fillRect(0,0,w,h);c.strokeStyle=INK;c.lineWidth=5;blk.forEach(([x,y,a,b])=>c.strokeRect(x*w,y*h,a*w,b*h))});
const e2=sheet((c,w,h)=>{c.fillStyle='#ffffff55';c.fillRect(0,0,w,h);['#1d1b18','#fbd9c4','#cfe3e2','#f6e2b0','#d9480f','#cfc5b2','#cfc5b2'].forEach((f,i)=>{c.fillStyle=f;const[x,y,a,b]=blk[i];rr(c,x*w,y*h,a*w,b*h,16);c.fill()})});
const e3=sheet((c,w,h)=>{c.fillStyle='#ffffff22';c.fillRect(0,0,w,h);const P=(b,sky,hill)=>{const[x,y,a,d]=blk[b];c.save();rr(c,x*w,y*h,a*w,d*h,16);c.clip();c.fillStyle=sky;c.fillRect(x*w,y*h,a*w,d*h);c.fillStyle='#e0a526';c.beginPath();c.arc((x+a*.75)*w,(y+d*.35)*h,d*h*.16,0,7);c.fill();c.fillStyle=hill;c.beginPath();c.moveTo(x*w,(y+d)*h);c.lineTo((x+a*.3)*w,(y+d*.4)*h);c.lineTo((x+a*.55)*w,(y+d*.8)*h);c.lineTo((x+a*.75)*w,(y+d*.55)*h);c.lineTo((x+a)*w,(y+d)*h);c.fill();c.restore()};P(1,'#f3b58f','#2f7f86');P(2,'#bfdcdb','#d9480f');P(3,'#f3dca0','#1d1b18');c.fillStyle='#fff';c.font=`800 ${h*.045}px B`;c.fillText('example.com',w*.1,h*.098)});
const eL=[label('HTML','bộ khung','L',1130,INK),label('CSS','màu và kiểu chữ','L',850,RD),label('Hình và code','tải thêm sau','L',560,RD)];
const doc=new Ink(E,2.2);rack(doc,30,-34,{h:26});doc.make();const dE=dots(E,40);
// ------- story
const st=[['1','Hỏi địa chỉ'],['2','Bắt tay'],['3','Khóa đường truyền'],['4','Đi qua cáp'],['5','Dựng trang']];
const cam$=keys([[0,17,2,6,-1],[2.2,19,0,5,-1],[t0-.1,29,0,5,-2],
 [t0-.1,34,1000,8,36],[tBook+1,36,1002,8,30],[tRoot-.4,50,1000,12,16],[tCom,62,1000,14,0],[tAuth+.3,74,994,16,-4],[tHand-.05,70,992,15,-6],
 [tHand-.05,72,2000,10,2],[tLock-.1,64,2000,11,2],[tLock-.1,58,2000,11,2],[tKey+1.5,46,2000,14,2],[tSpy+.6,50,2006,10,2],[tS,48,2002,11,2],[tSea-.05,36,2000,15,1],
 [tSea-.05,64,3000,12,62],[tDeep,78,3000,-6,14],[t99+.2,72,3000,-10,-6],[tSat-.3,84,3000,6,-10],[tHtml-.05,96,3000,8,-10],
 [tHtml-.05,56,4004,8,-6],[tF,60,4000,12,0],[tI+1.6,60,4000,14,0],[tEnd-.2,42,4000,8,0],
 [tEnd-.2,24,0,5,-2],[tCache-.3,25,0,6,-4],[tCache+.8,36,-2,8,-12],[tSpin-.1,36,-2,8,-12],[tSpin+.6,22,0,6,-3],[q.last+1.5,19,0,6,-3]]);
const stages=[[A,-9,t0-.1],[B,t0-.1,tHand-.05],[C,tHand-.05,tSea-.05],[D,tSea-.05,tHtml-.05],[E,tHtml-.05,tEnd-.2],[A,tEnd-.2,999]];
const flow=(d,c,t,n,sp,s,on=1)=>{for(let i=0;i<n;i++){const u=((t*sp+i/n)%1+1)%1,p=c.getPointAt(u);if(on>i/n)d.add(p.x,p.y,p.z,s,1.6)}};
window.renderAt=T=>{const t=T-LEAD;for(const g of[A,B,C,D,E])g.visible=false;stages.find(([,a,b])=>t>=a&&t<b)[0].visible=true;
 frame(...cam$(t));for(const f of[...hs,...say,spyT,sT,big,less,rpT])f(V(0,0,0),cam,0);
 // A
 const url='example.com',ty=Math.floor(clamp(t/1.2)*url.length),end=t>=tEnd-.2,sp=t>=tSpin;
 scr.redraw(end?'https://example.com':url.slice(0,ty),end?(sp?'wait':'page'):t<1.5?'blank':t<q('trang hiện ra')?'wait':'page',!end&&t<1.5&&Math.floor(t*3)%2==0,sp||t<4&&t>1.5?+(t*5%6.283).toFixed(2):0);
 cab.show(end?ss(tCache-.5,tCache+.5,t)*(1-ss(tSpin-.1,tSpin+.3,t)):0);drw.show(end&&t>tCache+.5&&t<tSpin?1:0);drw.g.position.z=-5+5*ss(tCache+.5,tCache+1.2,t);
 // B
 if(B.visible){root.show(ss(tRoot-1.6,tRoot,t));com.show(ss(tCom-1.2,tCom,t));au.show(ss(tAuth-1,tAuth,t));sgs[1].visible=t>tRoot-.2;sgs[2].visible=t>tCom;sgs[3].visible=t>tAuth;
  dB.begin();const seg=[[tRoot-.9,tCom-.7],[tCom-.7,tAuth-.4],[tAuth-.4,tHand+.5]];lnB.forEach((k,i)=>k.show(t>seg[i][0]?1:0));
  seg.forEach(([a,b],i)=>{if(t<a||t>b)return;const m=(b-a),u=(t-a)/m,go=u<.42,w=go?u/.42:1-clamp((u-.52)/.42),p=pathB[i].getPointAt(clamp(w));for(let j=0;j<6;j++){const z=pathB[i].getPointAt(clamp(w-(go?1:-1)*j*.03));dB.add(z.x,2.4,z.z,2.2-j*.3)}if(!go)say[i+1](V(1000+p.x,8,p.z),cam,1);else if(i==0)say[0](V(1000+p.x,8,p.z),cam,1)});dB.end();if(t<tRoot-.9&&t>t0+1.6)say[0](V(1000,11,32),cam,t<tBook-.2||t>tBook+1.2?1:0)}
 // C
 if(C.visible){tube.show(ss(tLock,tLock+1.6,t));lo.show(ss(tLock+.3,tLock+1.3,t));lock.scale.setScalar(t<tLock?.001:pop(tLock+.3,tLock+.9,t)+.001);lock.position.y=15+Math.sin(t*2)*.4;key.show(ss(tKey-.2,tKey+.5,t));spy.show(ss(tSpy-.6,tSpy+.2,t));
  dC.begin();const HS=[[tS1,tS2,1],[tS2,tS3,-1],[tS3,tLock-.6,1]];HS.forEach(([a,b,d],i)=>{if(t<a||t>b)return;const u=clamp((t-a)/Math.min(1.1,b-a)),z=d>0?lerp(33,-34,u):lerp(-34,33,u);for(let j=0;j<6;j++)dC.add(0,2.4,clamp(z+d*j*2.2,-35,34),2.4-j*.32);hs[i](V(2000,8,z),cam,1)});if(t>tLock+1)for(let i=0;i<12;i++)dC.add(0,3.8,lerp(30,-32,(t*.45+i/12)%1),1.5,2);dC.end();
  spyT(V(2024,22,2),cam,t>tSpy+.5&&t<tS-.1?1:0);sT(V(2000,33,0),cam,win(t,tS,tSea,.2))}
 // D
 if(D.visible){dD.begin();const on=ss(tSea,tDeep,t);for(let i=0;i<70;i++){const u=((t*.16+i/70)%1),p=cb.getPointAt(u);if(u<on||t>tDeep)dD.add(p.x,p.y+1.1,p.z,1.15,1.8)}dD.end();ship.position.set(-14,9,30-(t-tSea)*3.4);ship.position.y=8.6+Math.sin(t*1.7)*.4;fish.g.position.z=-(t-tSea)*1.8;satG.visible=t>t99+1;satG.position.y=lerp(90,50,ss(t99+1,t99+2.2,t));
  rpT(V(3000,-24,16),cam,win(t,tDeep+.5,t99,.2));big(V(3000,-19,-6),cam,win(t,t99+.2,tHtml,.2));less(V(3000,64,-8),cam,win(t,tSat-.2,tHtml,.2))}
 // E
 if(E.visible){const k=ss(tEnd-1.6,tEnd-.5,t),a1=ss(tHtml-.2,tHtml+.9,t),a2=ss(tC-.2,tC+.6,t),a3=ss(tI,tI+.8,t);e1.o.show(a1);e1.m.visible=a1>.4;e1.position.y=2;[[e2,a2,16],[e3,a3,30]].forEach(([g,a,y])=>{g.visible=a>0;g.position.y=lerp(y+26,lerp(y,2.4+(y>20?.4:0),k),a)});
  dE.begin();if(t<tI+2)for(let i=0;i<10;i++){const u=(t*.7+i/10)%1;dE.add(lerp(30,4,u),lerp(18,6,u)+Math.sin(u*3.14)*8,lerp(-26,-8,u),1.5)}dE.end();
  eL[0](V(4000-LW/2,2,10),cam,win(t,tF,tEnd-1.6,.4));eL[1](V(4000-LW/2,e2.position.y,10),cam,win(t,tC+.2,tEnd-1.6,.4));eL[2](V(4000-LW/2,e3.position.y,10),cam,win(t,tI+.5,tEnd-1.6,.4))}
 else for(const l of eL)l(V(0,0,0),cam,0);
 const step=t<t0?-1:t<tHand-.05?0:t<tLock-.1?1:t<tSea-.05?2:t<tHtml-.05?3:t<tEnd-.2?4:5;
 show('ti',1-ss(t0-.5,t0-.1,t));show('hud',step>=0&&step<5?1:0);show('all',t>tSpin+.3?1:0);
 if(step>=0&&step<5){$('hn').textContent=st[step][0]+'/5';$('hs').textContent=st[step][1]}
 if(t>tSpin)$('all').innerHTML=st.map(([,b],i)=>`<div class="${i==Math.floor((t-tSpin)*1.6)%5?'x':''}">${b}</div>`).join('');
 cap(t);r.render(scene,cam)};
window.renderAt(0);window.ready=true;
