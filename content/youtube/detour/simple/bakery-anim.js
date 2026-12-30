/* The bakery, moving. Made from the r1 scene: room, floor and counter are painted once; everything alive is redrawn. */
const SUNB={dx:-7,dy:6,sh:26,len:.24,c:'#ffe6b0'};
S.b_room=[1920,1080,()=>{ZF=.9;wob(SUNB);world(()=>{
 // walls
 sh('M-20,-20H1940V1100H-20z','#c2603f',[[el(760,260,760,420),'#f3a95c',120,.9]]);let w='';for(let i=0;i<34;i++){w+=st(`M${i*60+10},0V640`,20,'#8f3a3a',.2);for(let j=0;j<8;j++)w+=pa(`M${i*60+40},${j*84+(i%2)*42+14}q10,14 0,28q-10,-14 0,-28z`,'#ffd99a',.42)}P(w);
 P(lines(0,0,1920,640,9,'#7d2338',.12,2));ink(rr(-20,600,1960,26),'#8a4e30',{in:lines(-20,606,1960,20,7,IK,.35,2)});
 // tiles
 let t='';const r=rng(4);for(let j=0;j<5;j++)for(let i=0;i<34;i++)t+=pa(rr(i*60-10,628+j*42,56,38,4),r()<.2?'#d8b98a':'#f0dcae',.55+.45*r());P(pa(rr(-20,626,1960,220),'#a5714f')+t);
 // shelves
 for(const y of[176,346,516])shelf(60,y,880);
 basket(150,176,130,()=>{[[-40,-12],[-20,-5],[2,2],[22,8],[42,14]].forEach(([a,q])=>bread.bag(150+a,170,.92,q))});for(let i=0;i<4;i++)bread.loaf(290+i*108,174,.92);basket(800,176,170,()=>{for(let i=0;i<4;i++)bread.bun(742+i*38,128,.95);for(let i=0;i<3;i++)bread.bun(762+i*38,108,.95)});tag(150,200,'$4');tag(450,200,'$5');tag(800,200,'$1');
 for(let i=0;i<5;i++)bread.pret(120+i*78,336,.9);for(let i=0;i<3;i++)bread.loaf(565+i*112,344,1);for(let i=0;i<2;i++)bread.loaf(620+i*112,292,.92);tag(276,370,'$2');tag(680,370,'$6');
 for(let i=0;i<4;i++)bread.crois(120+i*92,512,.95);for(let i=0;i<3;i++)bread.crois(166+i*92,480,.95);tag(260,540,'$3');
 // jars
 [['#c9483a'],['#e39b2f'],['#7da24a'],['#8d4f8a']].forEach(([c],i)=>{const x=860-i*70;ink(rr(x-26,452,52,62,9),'#e7f0e0',{w:4,in:pa(rr(x-26,470,52,46),c)+st(`M${x-16},462v40`,4,'#fff',.8)+hz(x+26,466,48,18,{gap:7,o:.5})});ink(rr(x-28,440,56,14,4),'#d9b25c',{w:3.8})});
 // chalkboard
 ink(rr(990,70,330,410,8),'#8a4e30',{s:[[rr(1200,60,140,440),'#4a2430',30]],in:hz(1320,80,400,30,{gap:8,o:.5})});ink(rr(1010,90,290,370,4),'#2a3a3c',{in:hz(1300,96,360,120,{gap:11,c:'#6f8a86',o:.22})+txt(1155,142,'TODAY',42,'#fff3da',{f:'Chalkduster',w:400})+st('M1060,158h190',3,'#ffd35c',.9)+[['Sourdough','6'],['Rye','5'],['Rolls','1'],['Buns','2'],['Cash','?']].map(([a,b],i)=>txt(1034,204+i*42,a,27,i==4?'#ff9d7a':'#fff3da',{f:'Chalkduster',w:400,a:'start',ls:0})+txt(1274,204+i*42,b,27,'#ffd35c',{f:'Chalkduster',w:400,a:'end',ls:0})).join('')});
 // window and street
 ink(rr(1400,60,460,480,6),'#8a4e30',{s:[[rr(1400,480,460,70),'#4a2430',18]]});const win=rr(1426,86,408,428,2);P(clip(win,(()=>{let s=pa(rr(1426,86,408,428),'#9fd3cf')+lines(1426,86,408,250,12,'#5fa3a8',.5,2)+pa('M1426,300h70v-90l40,-34l40,34v90h30v-140h84v140h34v-70l46,-36l46,36v284h-420z','#5f7f96')+lines(1426,170,408,340,9,'#2b3a5e',.3,2);for(let i=0;i<22;i++)s+=pa(rr(1444+(i%6)*62,236+(i/6|0)*52,20,28,2),i%4?'#ffd98a':'#33456a');return s+pa(rr(1426,440,408,80),'#8f8ea0')+st('M1426,440h408',4)})()));P(st(win,5)+st('M1630,86V514M1426,250H1834',13)+st('M1630,86V514M1426,250H1834',6,'#b06c40')+pa('M1450,500L1560,90h40L1490,500z','#fff',.2));
 ink(rr(1386,540,488,24,3),'#a85f34');for(const x of[1470,1780]){ink(`M${x-26},540l-6,-42h64l-6,42z`,'#c9483a',{w:4,in:hz(x+30,502,36,30,{gap:7,o:.6})});for(const q of[-34,-14,8,30])ink(`M${x},498q${q},-26 ${q*1.6},${-52+Math.abs(q)*.5}q${q*.1+12},24 ${-q*1.6},${52-Math.abs(q)*.5}`,'#4f8a4a',{w:3.4})}
 // lamps
 for(const x of[330,760]){P(st(`M${x},0V30`,6));ink(`M${x-60},84Q${x-50},30 ${x},28Q${x+50},30 ${x+60},84z`,'#2f7f86',{s:[[rr(x+6,20,70,70),'#1a4c5a',10]],in:hz(x+58,40,44,34,{gap:7,o:.6})});P(pa(el(x,86,50,9),'#fff0b8')+st(el(x,86,50,9),3.6));lite(`M${x-56},88H${x+56}L${x+270},720H${x-270}z`,'#ffcf7a',26,.26)}
 // floor
 sh('M1150,846H1940V1100H1150z','#e2c08a',[['M1150,980H1940V1100H1150z','#8a4a45',50,.8]],(()=>{let s='';for(let j=0;j<4;j++)for(let i=0;i<9;i++)if((i+j)%2)s+=pa(`M${1150+i*108-j*34},${846+j*66}h${108}l-34,66h-108z`,'#7d3440',.75);return s})());P(st('M1150,846H1940',4));
 lite('M1430,870L1800,860L1560,1100H1150z','#fff0b8',16,.34);P(st('M1615,866L1360,1100',12,'#7d3440',.35));
})}];
S.b_counter=[1920,1080,()=>{ZF=.9;wob(SUNB);world(()=>{
 // counter with glass case
 sh('M-20,846H1150V1100H-20z','#7a3c34',[['M800,846H1170V1100H800z','#3a1a34',60]],lines(-20,846,1180,260,48,IK,.75,3.6,1)+vt(-20,1080,1180,90,{side:-1,gap:9,o:.5}));P(st('M1150,846V1100',6));
 ink(rr(40,668,560,190,6),'#d8efe4',{s:[[rr(40,800,560,70),'#7fb0aa',26]],in:lines(40,764,560,6,20,IK,.8,4)});for(let i=0;i<3;i++)bread.cake(130+i*150,762,.86,['#f39ab0','#fff8ea','#7a3f2e'][i]);for(let i=0;i<5;i++)bread.crois(110+i*104,850,.85);P(pa('M80,674L170,852h50L130,674zM240,674L330,852h22L262,674z','#fff',.4)+st('M40,764H600',5)+st(rr(40,668,560,190,6),5));
 ink(rr(-20,836,1190,30,4),'#c98a54',{s:[[rr(-20,850,1190,20),'#7c4632',7]],in:lines(-20,842,1190,24,7,IK,.35,2)});
 // front of the counter: opening hours, and a delivery nobody can pay for
 ink(rr(640,900,250,120,6),'#2a3a3c',{w:5,in:txt(765,944,'FRESH BREAD',25,'#fff3da',{f:'Chalkduster',w:400,ls:0})+txt(765,984,'every day at 7',22,'#ffd35c',{f:'Chalkduster',w:400,ls:0})+hz(890,904,110,60,{gap:10,c:'#6f8a86',o:.3})});P(st('M680,900L700,868M850,900L830,868',4));
 for(const[x,q]of[[70,-15],[112,-8],[156,-2],[200,5],[244,11],[290,17]])bread.bag(x+40,984,1.7,q);ink(rr(40,920,360,150,5),'#c58c4a',{s:[[rr(260,910,160,170),'#6d3d28',24]],in:[0,1,2].map(j=>st(`M40,${968+j*50}H400`,6)+lines(40,926+j*50,360,38,8,'#7c4a2c',.55,2)).join('')+vt(40,922,360,18,{gap:10,o:.6})});for(const x of[62,378])ink(rr(x-12,914,24,162,3),'#a86c36',{w:4,in:hz(x+12,918,150,12,{gap:9,o:.6})+pa(el(x,944,3.4)+el(x,994,3.4)+el(x,1044,3.4),IK)});P(txt(220,1008,'PAID ONLINE',29,'#2a1030'));
 // tip jar, bell, cat
 ink('M640,836l-6,-58h64l-6,58z','#e7f0e0',{w:4,in:pa(rr(630,812,72,30),'#d9a441')+txt(666,802,'TIPS',19,'#a8322f')});ink(el(830,824,34,13),'#d9b25c',{w:4});ink('M800,820q0,-32 30,-32t30,32z','#ffd35c',{w:4,s:[[rr(832,786,40,40),'#b07a2a',7]]});
})}];
S.b_hud=[1920,1080,()=>{ZF=.9;counter(0)}];
S.b_vig=[1920,1080,()=>{P('<path d="M-20,-20H1940V1100H-20zM960,560m-1050,0a1050,620 0 1 0 2100,0a1050,620 0 1 0 -2100,0z" fill="#120c2a" opacity=".5" style="filter:blur(60px)"/>')}];
S.b_paper=[1920,1080,()=>{wob(SUNB);P('<rect width="1920" height="1080" filter="url(#paper)"/>')}];
const catBody=()=>{at(430,668,1.02,()=>{ink('M-92,0C-104,-46 -40,-64 10,-58C60,-56 100,-40 96,0z','#3a3148',{s:[[el(-20,-46,60,16),'#6d5f86',9]],in:st('M-40,-50q4,14 0,22M-14,-56q4,14 0,24M14,-56q4,14 0,24M40,-50q4,12 0,20',4,'#1d1430',.9)});ink('M-122,-2C-130,-46 -112,-60 -104,-40Q-90,-46 -78,-40Q-66,-62 -60,-38C-50,-6 -70,2 -92,2z','#3a3148',{w:4.5,in:st('M-110,-18q7,5 13,0M-86,-18q7,5 13,0M-94,-10h6',3,'#ffd35c')});P(st('M94,-6q44,6 34,36q-8,20 -26,10',15)+st('M94,-6q44,6 34,36q-8,20 -26,10',7,'#3a3148'))});};

/* ---------- timing tools ---------- */
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sg=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)},
 pop=(t,a,b)=>{const x=cl((t-a)/(b-a));return x<=0?0:x>=1?1:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)},
 mx=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>mx(v,b[i],t)):a+(b-a)*t;
// track: [[time,value,length of the move]...]
const track=(t,ks,e=pop)=>{let v=ks[0][1];for(const[a,x,d=.4]of ks.slice(1))if(t>=a)v=mx(v,x,e(t,a,a+d));return v};
const pick=(t,ks)=>{let v=ks[0][1];for(const[a,x]of ks)if(t>=a)v=x;return v};
const blinkAt=(t,l)=>l.some(a=>t>=a&&t<a+.17);
{const f0=face;face=(f,k=1,c=INK)=>{if(!f.blink)return f0(f,k,c);const[lx,ly]=f.look||[4,0];for(const s of[-1,1])ln(`M${n(s*27*k+lx-11*k)},${n(ly)}q${n(11*k)},${n(9*k)} ${n(22*k)},0`,5.5*k,c);const g={...f,look:f.look};if(f.smile)ln(`M${n(lx-15*k)},${n(ly+27*k)}q${n(15*k)},${n(15*k)} ${n(30*k)},0`,6*k,c);else ln(`M${n(lx-6*k)},${n(ly+31*k)}h${n(12*k)}`,6*k,c)}}

/* ---------- the shot ---------- */
const LEN=25.6,SKY=[1478,158];
const CAMS=[ // from, to, start view, end view [x,y,zoom]
 [0,5.75,[960,540,1],[1000,545,1.13]],
 [5.75,9.15,null],
 [9.15,10.5,[1165,610,2],[1172,600,2.1]],
 [10.5,14.4,null],
 [14.4,21.4,[985,545,1.13],[960,540,1]],
 [21.4,99,[1195,440,1.75],[1185,405,2.1]]];
function camera(t){const c=CAMS.find(c=>t<c[1]);let v;if(c[0]==5.75)v=mx(mx([1130,600,1.8],[1140,590,1.86],sg(t,5.75,7)),[1390,300,1.86],sg(t,6.75,8.1));else if(c[0]==10.5)v=mx([1515,850,2.34],[1512,585,2.28],sg(t,11.7,12.9));else v=mx(c[2],c[3],sg(t,c[0]-.6,Math.min(c[1],LEN)+.6));
 const z=v[2],w=960/z,h=540/z;return[cl(v[0],w,1920-w),cl(v[1],h,1080-h),z]}

const line1=(d,t0,dur,t,w=6)=>{if(t<t0)return;const p=sg(t,t0,t0+dur),da=(a,o=0)=>`pathLength="1" stroke-dasharray="${a}" stroke-dashoffset="${o}" fill="none" stroke-linecap="round"`,q=n4(p);
 for(const[W,o,c]of[[w*7,.07,'#ffd873'],[w*3.4,.17,'#ffd873'],[w,1,'#fff2c4']])P(`<path d="${d}" ${da(q+' 2')} stroke="${c}" stroke-width="${W}" opacity="${o}"/>`);
 if(p<1)for(const[W,o]of[[w*7,.28],[w*2.6,1]])P(`<path d="${d}" ${da('.0001 2',n4(-p))} stroke="#fff8dc" stroke-width="${W}" opacity="${o}"/>`);
 else P(`<path d="${d}" ${da('.0001 .2',n4(-((t-t0)*.32)%.2))} stroke="#ffffff" stroke-width="${w*2}" opacity=".95"/>`)};
const n4=v=>(+v).toFixed(4);
const card=(x,y,r,c,k=1)=>at(x,y,k,()=>ink(rr(-34,-22,68,44,6),c,{w:4,in:pa(rr(-34,-12,68,10),IK)+pa(rr(-26,6,20,8),'#ffd35c')}),r);
// each customer lifts a card with the far arm
const cardArm=(rest,t,t0,up)=>mx(rest,up,pop(t,t0,t0+.45));
const TAPS={a:5.72,q:[15,15.8,16.6]};

function people(t){const T0=t;
 // third in line: crossed arms, yawns
 {const y=sg(t,12.6,12.9)*(1-sg(t,13.8,14.1)),h=pop(t,TAPS.q[2]-.45,TAPS.q[2]);
 const a=mx(A.cross,[[-70,-376],[26,-392],[98,-404],[104,-500]],h);
 pp(1868,1010,1.02,{skin:'#7b4c38',sd:'#3f2230',c:'#5a6ab8',d:'#333c80',pr:'hoop',p:'#e9e2f5',hair:['curly','#241a2c','#5b4a68'],hs:'square',nose:'broad',stance:ST.wide,lean:-2+y*-3+Math.sin(t*1.7)*.6,tilt:-7*y+Math.sin(t*1.1)*1.5,f:{m:y>.4?'o':'flat',shut:y>.4||blinkAt(t,[11.6,14.9,18.3,20.6]),tired:h<.5,wide:t>17.4,brow:t>17.4?1:0,look:t>17.4?.9:-.1,ly:t>17.4?-.9:0},a,hold2:()=>{if(h>.05)at(a[3][0]+4,a[3][1]-34,1,()=>ink(rr(-34,-22,68,44,6),'#7da24a',{w:4,in:pa(rr(-34,-13,68,10),IK)+pa(rr(-26,5,20,8),'#ffd35c')}),6)}},-1)}
 // second: checks her watch, taps a foot
 {const w=sg(t,11.9,12.3)*(1-sg(t,13.4,13.7)),h=pop(t,TAPS.q[1]-.45,TAPS.q[1]),tap=t>9&&t<14.6?Math.max(0,Math.sin(t*2*Math.PI*2.2)):0;
 const a=mx(mx([[-62,-372],[-30,-300],[70,-380],[66,-292]],A.watch,Math.max(w,t<3?0:0)),[[-62,-372],[-30,-300],[92,-420],[104,-512]],h);
 pp(1730,1024,1.04,{skin:'#e6a987',c:'#7da24a',d:'#456a2c',long:1,btn:'#ffd35c',skirt:1,leg:'#6d3b62',ld:'#42204a',hair:['bob','#c9823a','#7a3f24'],hs:'oval',nose:'button',lash:1,tilt:4+w*6+Math.sin(t*1.3+1)*1.2,lean:3,w:.93,stance:[[-34,-150],[-28,-16],[44,-150],[74+tap*4,-16-tap*13]],f:{m:h>.5&&t<17.4?'flat':'sad',brow:1,wide:t>17.6,shut:blinkAt(t,[2.2,12.95,16.2,19.4]),look:w>.5?.3:t>17.2?.9:.8,ly:w>.5?1:t>17.2?-.9:0},a,
  hold2:()=>{if(h>.05)at(a[3][0]+4,a[3][1]-34,1,()=>ink(rr(-34,-22,68,44,6),'#8d4f8a',{w:4,in:pa(rr(-34,-13,68,10),IK)+pa(rr(-26,5,20,8),'#ffd35c')}),-6)},
  top:()=>{const[x,y]=a[1];at(x-14,y-3,1,()=>ink(rr(-11,-12,22,24,5),'#ffd35c',{w:3.4,in:st('M0,0v-8M0,0h6',2.4)}))}},-1)}
 // first: the old man taps his cane and leans out to look at the machine
 {const pk=sg(t,3.6,4.2)*(1-sg(t,5,5.5))+sg(t,12.9,13.3)*(1-sg(t,14.2,14.6)),h=pop(t,TAPS.q[0]-.45,TAPS.q[0]);
 const c=t>10.4&&t<13?Math.max(0,Math.sin((t-.1)*2*Math.PI*1.1))*16:0;
 const a=mx([[-70,-380],[-6,-306],[70,-380],[66,-292]],[[-70,-380],[-6,-306],[96,-410],[106,-502]],h);a[1]=[a[1][0],a[1][1]-c];
 pp(1575,1036,1.06,{skin:'#f0c09a',sd:'#a8604f',c:'#8a5a3a',d:'#4f2d2a',pr:'check',p:'#c79a62',lapel:1,open:1,inn:'#fff3da',tie:'#2f7f86',hair:['old','#e8e0dc','#a89ab0'],hs:'square',nose:'hook',bw:9,lean:6+pk*6,tilt:-5+pk*7+Math.sin(t*1.5)*1,w:1.05,age:1,f:{m:'sad',brow:t>17?.8:-.15,wide:t>17,shut:blinkAt(t,[1.4,6.4,11.2,15.6,20]),look:.8,ly:t>17?-.9:pk>.5?.3:0},leg:'#5d5570',ld:'#37304c',a,
  over:()=>P(st(el(9,-4,15),4,'#b0762a')+st(el(37,-4,13),4,'#b0762a')),
  hold2:()=>{if(h>.05)at(a[3][0]+4,a[3][1]-34,1,()=>ink(rr(-34,-22,68,44,6),'#2f7f86',{w:4,in:pa(rr(-34,-13,68,10),IK)+pa(rr(-26,5,20,8),'#ffd35c')}),4)},
  top:()=>at(0,-c,1,()=>{P(st('M36,-306V0',15)+st('M36,-306V0',8,'#a85f34'));P(st('M-14,-306H46',17)+st('M-14,-306H46',9,'#a85f34'))})},-1)}
}
function baker(t){const s=sg(t,19.2,19.55)*(1-sg(t,20.9,21.2)),b=Math.sin(t*1.9)*1.2;
 pp(742,1062+b*.5,.98,{skin:'#c98a63',sd:'#7a4038',c:'#e9dfcf',d:'#b09a94',apron:'#fff8ea',hair:['bun','#4a2a30','#8a5a58'],hs:'round',nose:'button',lash:1,noShadow:1,tilt:track(t,[[0,3],[5.9,9,.3],[9.4,4,.3],[14.8,-2,.4],[19.2,8,.3],[21,3,.3]])+b*.5,lean:track(t,[[0,0],[5.9,4,.4],[14.8,0,.4]]),
 f:{m:t<8.8?'smile':'sad',brow:t<8.8?0:.9,shut:blinkAt(t,[1.9,4.4,7.6,10,15.4,18.1]),look:t>16&&t<19?1:.9,ly:t>5.8&&t<9.6?.9:t>16.2&&t<19?-.8:0},a:mx(A.hips,[[-100,-396],[-132,-372],[100,-396],[140,-372]],s),cuff:'#fff8ea',over:()=>ink('M-54,-28C-58,-66 40,-88 50,-40Q0,-50 -54,-28z','#c9483a',{w:4,in:lines(-60,-90,120,70,13,'#fff3da',.9,3,1)})})}
function machine(t){const on=t>=TAPS.a,busy=t>15,j=busy?Math.sin(t*41)*1.1*cl((t-15)/3)*(t<21.4?1:.3):0,hit=t>TAPS.a&&t<TAPS.a+.25?1:0;
 at(1010,838,1,()=>{ink('M-62,0L-54,-168Q-54,-184 -38,-184H38Q54,-184 54,-168L62,0z','#2b2f58',{s:[['M10,-190H70V6H20z','#14122f',16]],in:hz(60,-170,160,26,{gap:8,o:.8,c:'#6a73ac'})});
  const pul=on?.5+.5*Math.sin(t*5):0;ink(rr(-40,-168,80,58,5),!on?'#8fe0c8':hit?'#ffffff':pul>.5?'#ffe59a':'#f7cf6a',{w:4,in:(on?txt(-31,-133,'ASKING'+'.'.repeat(Math.floor(t*2.5)%4),13.2,'#4a2a10',{ls:0,a:'start'}):txt(0,-140,'TAP',19,'#14463f',{ls:1})+txt(0,-121,'CARD',15,'#14463f',{ls:1}))+lines(-40,-168,80,60,6,on?'#b07a2a':'#2f7f86',.35,1.6)});
  for(let y=0;y<3;y++)for(let i=0;i<3;i++)ink(rr(-38+i*27,-98+y*25,21,17,4),'#e9dfcf',{w:2.8});P(pa(el(0,-177,3.6),on?'#ff7a4a':'#7de0a0'))},j);
 if(t>4.6&&t<5.8)lite(el(1010,700,70,56),'#8fe0c8',16,.25);if(on)lite(el(1010,696,80,62),'#ffd35c',18,.2+.12*Math.sin(t*5))}
const LEGS={ll:SP.stand.ll,rl:SP.stand.rl,la:SP.stand.la};
const RA={rest:SP.stand.ra,point:[[46,-334],[106,-366],[160,-412]],proud:[[46,-332],[114,-322],[108,-424]],tap:[[46,-332],[112,-286],[164,-318]],hold:SP.knock.ra,low:[[46,-338],[96,-280],[92,-214]]};
function hero(t){const br=Math.sin(t*2.1)*1.6;
 const ra=track(t,[[0,RA.rest],[.55,RA.point,.4],[2.15,RA.rest,.3],[2.6,RA.proud,.38],[5.35,RA.tap,.36],[6.25,RA.hold,.4],[21.7,RA.low,.6]]);
 const h=track(t,[[0,[0,-455]],[.55,[8,-453],.4],[2.15,[0,-452],.3],[2.6,[-4,-458],.38],[5.35,[16,-448],.36],[6.25,[4,-453],.4],[9.4,[4,-448],.4],[21.7,[-4,-436],.6]]);
 const r=track(t,[[0,0],[.55,6,.4],[2.6,-6,.38],[5.35,9,.36],[6.25,2,.4],[9.4,6,.3],[14.7,-3,.3],[16.8,-9,.4],[21.7,-11,.6]]);
 const look=pick(t,[[0,[14,-4]],[2.5,[13,-6]],[4.9,[13,8]],[6.35,[-6,-12]],[8.6,[14,8]],[10.7,[-14,4]],[12.6,[13,8]],[14.9,[-14,2]],[17,[-10,-12]],[19.4,[13,2]],[21.9,[12,-13]],[24.1,[2,3]]]);
 const sm=t<9.45||(t>10.8&&t<12.5),f={look,blink:blinkAt(t,[1.7,4.7,6.3,8.5,10.65,12.55,14.8,16.95,19.3,21.8,24,24.5]),...(sm?{smile:1}:t<21.7?{wide:1,mouth:t>17&&t<19.3?.6:.3}:{mouth:.22,wide:t<24}),brow:t>2.6&&t<5.6?1:0};
 SP.now={...LEGS,h:[h[0],h[1]+br],r,ra,la:mx(SP.stand.la,[[-46,-336],[-98,-280],[-92,-206]],.5+.5*Math.sin(t*1.4))};
 dark(el(1290,1030,104,13),7,.6);cast(1290,1026,1.22,()=>guy('now',f,W.office),-1);
 if(t>=2.4){const X=1290-1.22*ra[2][0],Y=1026+1.22*ra[2][1];card(X-6,Y-2,track(t,[[0,30],[2.6,-14,.38],[5.35,-34,.36],[6.25,-14,.4],[21.7,24,.6]]),'#c9483a');
  if(t>2.95&&t<3.5){const k=sg(t,2.95,3.1)*(1-sg(t,3.3,3.5));at(X-36,Y-34,k,()=>P(pa('M0,-30Q3,-3 30,0Q3,3 0,30Q-3,3 -30,0Q-3,-3 0,-30z','#fffbe6')+st('M0,-30Q3,-3 30,0Q3,3 0,30Q-3,3 -30,0Q-3,-3 0,-30z',3)))}}
 if(t>TAPS.a&&t<TAPS.a+.42){const k=(t-TAPS.a)/.42;for(let i=0;i<7;i++){const a=-2.9+i*.45,q=46+k*40;P(st(`M${n(1062+q*Math.cos(a))},${n(640+q*Math.sin(a))}l${n(20*(1-k)*Math.cos(a))},${n(20*(1-k)*Math.sin(a))}`,6,'#fff6d0'))}}}
function threads(t){const[x,y]=SKY;
 line1(`M1010,655C1008,490 1210,570 1380,450S1488,310 ${x},${y}`,TAPS.a+.35,1.9,t,6);
 [[1457,466],[1622,436],[1758,440]].forEach(([a,b],i)=>line1(`M${a},${b}C${a-10},${b-120} ${x+60+i*50},${y+150} ${x},${y}`,TAPS.q[i],1,t,5));
 [[470,17.5],[560,17.9],[420,18.2],[620,18.6]].forEach(([b,q],i)=>line1(`M1950,${b}C1820,${b-190} 1640,${300-i*14} ${x},${y}`,q,1,t,4));
 // and from every roof outside
 const win=rr(1426,86,408,428,2);P(clip(win,(()=>{const k=out.length;[[1450,300],[1516,184],[1600,300],[1640,170],[1700,250],[1770,168],[1816,300],[1560,300]].forEach(([a,b],i)=>line1(`M${a},${b}Q${(a+x)/2},${Math.min(b,y)-20-i*6} ${x},${y}`,18.4+i*.22,.8,t,2.6));return out.splice(k).join('')})()));
 const g=sg(t,7.6,8.2)*.35+cl((t-15)/6)*.65;if(g>0)lite(el(x,y,60+90*g,50+70*g),'#fff0b0',22,.75*g)}
function cat3(t){const b=1+.018*Math.sin(t*1.8);P(`<g transform="translate(430 668) scale(1 ${n4(b)}) translate(-430 -668)">`);catBody();P('</g>');for(let i=0;i<3;i++){const p=((t*.33+i/3)%1);P(`<text x="${n(312-14*Math.sin(p*5+i))}" y="${n(600-p*78)}" font-family="Futura" font-weight="700" font-size="${n(16+p*20)}" fill="#fff3da" opacity="${n4(Math.sin(p*Math.PI))}">z</text>`)}}
const drift=t=>{const r=rng(5);let a='',b='';for(let i=0;i<90;i++){const x=60+((r()*1800+t*(4+r()*7))%1800),y=100+((r()*860-t*(5+r()*8))%860+860)%860,d=el(+n(x),+n(y),+n(1+r()*2.6));i%3?a+=d:b+=d}P(pa(a,'#fff0c0',.55)+`<g style="filter:blur(3px)">${pa(b,'#fff0c0',.8)}</g>`)};

/* ---------- one frame: camera and light move on every frame, drawings on every second one ---------- */
window.setup=img=>{document.body.innerHTML=`<div id="stage" style="position:relative;width:1920px;height:1080px;overflow:hidden;isolation:isolate;background:#241636"><img id="i0"><svg id="v0" xmlns="http://www.w3.org/2000/svg"></svg><img id="i1"><svg id="v1" xmlns="http://www.w3.org/2000/svg"></svg><img id="i2" style="mix-blend-mode:multiply"><img id="i3" style="mix-blend-mode:overlay;opacity:.2"><img id="i4"></div>`;
 ['b_room','b_counter','b_vig','b_paper','b_hud'].forEach((k,i)=>{const e=document.getElementById('i'+i);e.src=img[k];e.style.cssText+=';position:absolute;left:0;top:0;width:1920px;height:1080px'});for(const i of[0,1])document.getElementById('v'+i).style.cssText='position:absolute;left:0;top:0;width:1920px;height:1080px';
 return Promise.all([...document.images].map(i=>i.decode()))};
window.frame=t=>{const q=Math.floor(t*12+1e-6)/12,[cx,cy,z]=camera(t),boil=Math.floor(q*4)%3;out=[];defs=[];uid=0;filt={};T=q;ZF=.9;FID=0;wob(SUNB);
 defs.push(`<filter id="wobd" x="0" y="0" width="1920" height="1080" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="2" seed="8" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="1" seed="${20+boil}" result="u"/><feDisplacementMap in="d" in2="u" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>`);
 const live=f=>{P('<g filter="url(#wobd)">');f();P('</g>')};
 live(()=>baker(q));const a=out;out=[];
 live(()=>cat3(q));threads(t);live(()=>{people(q);machine(q);
  if(q>22.9){const p=sg(q,22.9,23.6);P(`<path d="M1014,376C1010,338 1110,334 1180,338S1300,346 1296,370S1200,398 1130,396S1012,398 1018,366" pathLength="1" stroke-dasharray="${n4(p)} 2" fill="none" stroke="#ffd35c" stroke-width="5" stroke-linecap="round"/>`)}
  hero(q)});drift(t);
 const vb=`${n4(cx-960/z)} ${n4(cy-540/z)} ${n4(1920/z)} ${n4(1080/z)}`;const v0=document.getElementById('v0'),v1=document.getElementById('v1');v0.setAttribute('viewBox',vb);v1.setAttribute('viewBox',vb);v0.innerHTML=`<defs>${defs.join('')}</defs>${a.join('')}`;v1.innerHTML=out.join('');
 document.getElementById('i4').style.opacity=n4(t<14.4?1-sg(t,5.55,5.75):1-sg(t,21.2,21.4));if(t>=5.75&&t<14.4)document.getElementById('i4').style.opacity=0;
 for(const i of[0,1]){const s=document.getElementById('i'+i).style;s.width=1920*z+'px';s.height=1080*z+'px';s.left=n4(-(cx-960/z)*z)+'px';s.top=n4(-(cy-540/z)*z)+'px'}};

/* ---------- captions ---------- */
const CAPS=[[.6,2.1,"The bread's there."],[2.3,4.9,"Your money's there, too; it's in your account."],[5.1,8.9,'But the card machine would like to check that with somebody.'],[10.4,14.5,'In 2022, one phone and internet company in Canada went down for a day,'],[14.7,18.3,'and debit cards stopped working in every shop in the country.'],[18.6,21.1,"It didn't matter who the shop was with."],[22,24.2,'So you need cash.']];
CAPS.forEach(([,,s],i)=>{S['cap'+i]=[1920,1080,()=>{const w=s.length*19.5+90;P(`<path d="${rr(960-w/2,958,w,76,18)}" fill="#14122b" opacity=".84"/><text x="960" y="1009" font-family="Avenir Next" font-weight="600" font-size="38" fill="#fff3da" text-anchor="middle">${s}</text>`)}]});
