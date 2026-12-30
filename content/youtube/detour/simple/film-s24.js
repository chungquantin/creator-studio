/* THUMBNAIL 6 : the tug of war. America is a solid slab, torn in two */
const TK=1.27,TM=usD(TK),TEAR=[[60,-420],[-20,-330],[50,-265],[-35,-190],[40,-105],[-45,-30],[35,50],[-30,130],[45,215],[-20,300],[30,420]];
const HW='M-1200,-600H60L'+TEAR.map(p=>p.join()).join('L')+'L30,700H-1200z',HE='M1200,-600H60L'+TEAR.map(p=>p.join()).join('L')+'L30,700H1200z';
const slab=(poly,top,cliff,deep,inn)=>{const D=92;P(`<g transform="translate(0 ${D+26}) scale(1 .72)" style="filter:blur(16px)" opacity=".55">${clip(poly,pa(TM,'#071c3a')+st(TM,40,'#071c3a'))}</g>`);
 P(`<g transform="translate(0 ${D+4}) scale(1 .72)">${clip(poly,st(TM,54,'#dff8f4',.8))}</g>`);
 for(let i=D;i>0;i-=3)P(`<g transform="translate(0 ${i}) scale(1 .72)">${clip(poly,(i==D?st(TM,30):'')+pa(TM,i>D*.62?deep:i>D*.56?IK:cliff))+(i==D?clip(TM,st(poly,30)):'')}</g>`);
 P(`<g transform="scale(1 .72)">${clip(poly,clip(TM,pa(TM,top)+inn)+st(TM,26))+clip(TM,st(poly,22)+st(poly,8,'#ffe9b0'))}</g>`)};
const FIN=(d,w)=>{ln(d,w+20,IK);ln(d,w,'#eebd8c');P(`<g transform="translate(0 ${w*.2})">${st(d,w*.42,'#b8704e',.55)}</g><g transform="translate(-4 ${-w*.24})">${st(d,w*.16,'#ffe2bd',.8)}</g>`)};
SP.tug={h:[6,-458],r:6,la:[[-40,-330],[-120,-262],[-196,-318]],ra:[[44,-326],[-20,-196],[-176,-252]],ll:[[-31,-190],[-70,-100],[-96,-18]],rl:[[31,-190],[60,-100],[40,-18]]};
shotM('tF',2150,2155,still(),[K('n_sky',9),
V(6,()=>{let r='';for(let i=0;i<22;i++){const a=3.14+i*.1496,b=a+.075;r+=`M930,470L${n(930+1800*Math.cos(a))},${n(470+1800*Math.sin(a))}L${n(930+1800*Math.cos(b))},${n(470+1800*Math.sin(b))}z`}P(pa(r,'#fff0b0',.28));lite(el(930,430,520,240),'#fff2b8',90,.75)}),
V(4,()=>{[[120,1.05,0,1],[420,.75,1,1],[690,.62,2,1],[1010,.6,0,1],[1290,.78,1,-1]].forEach(([x,k,c,f])=>junk(x,455,k,['#e2472e','#f0b43a','#c9483a'][c],['#8f1f3a','#a8642f','#6d1f38'][c],f))}),
V(3,()=>{sh('M-300,440H2220V1400H-300z','#2fa3ad',[['M-300,760H2220V1400H-300z','#14527c',170],[el(930,470,620,70),'#ffe7a0',60,.7]]);const r=rng(4);let a='',b='';for(let i=0;i<120;i++){const v=r(),y=462+v*v*640,w=18+v*90,x=r()*2000-40;(i%3?a+=`M${n(x)},${n(y)}q${n(w/2)},${n(-6-v*14)} ${n(w)},0`:b+=`M${n(x)},${n(y)}h${n(w)}`)}P(st(a,5,'#d6fbf2',.6)+st(b,4,'#0f3f68',.45))}),
V(1.3,()=>{
 // thumb goes under the slab, fingers go over it
 at(260,885,.84,()=>FIN('M-60,20Q60,90 230,96',92),0);
 at(800,735,1,()=>{slab(HW,'#e3322a','#a8562f','#5f2430',lines(-900,-460,1100,960,20,'#8f1426',.35,3)+[[-255,-150,140],[-105,-262,44],[-62,-165,44],[-72,-50,44],[-130,55,44]].map(q=>st(star5(...q),20)+pa(star5(...q),'#ffd23a')).join(''));
  [[-560,-205,74,6],[-455,-222,60,5],[-250,-226,54,4]].forEach(([x,y,w,f],i)=>tower(x,y,w,f,27,['#f0b43a','#fff0cf','#e8883a'][i],'#8a3a2c','#2f7f86','#123f4c'))},-5);
 at(960,725,1,()=>{let s='';for(let j=0;j<8;j++)for(let i=0;i<8;i++)s+=pa(star5(70+i*100+(j%2)*50,-380+j*104,30),'#fff');slab(HE,'#2b5fd0','#a8683f','#4a2a3e',lines(-60,-460,1000,960,20,'#102a78',.35,3)+s);
  [[108,-196,44,112,'#c9d8f0'],[154,-190,40,160,'#8fb0dc'],[196,-182,42,92,'#f0e0c0'],[72,-190,32,70,'#e8a05a']].forEach(([x,y,w,h,c])=>ink(rr(x-w/2,y-h,w,h,3),c,{w:6,s:[[rr(x,y-h,w,h),'#3a4a80',8,.7]],in:lines(x-w/2+6,y-h+8,w-12,h-12,15,IK,.55,5)}));
  P(st('M154,-350V-388',8))},4);
 // bits flying out of the rip
 const r=rng(11);for(let i=0;i<17;i++){const x=880+(r()-.5)*230,y=470+r()*520,z=9+r()*20,g=r()*6;ink('M'+[0,1.3,2.4,3.7,5].map(q=>`${n(x+Math.cos(g+q)*z)},${n(y+Math.sin(g+q)*z)}`).join('L')+'z',['#e3322a','#2b5fd0','#b9703f','#ffd23a'][i%4],{w:6})}}),
V(1,()=>{P('<g transform="translate(190 176) scale(.84)">');lit(()=>{
 ink('M-700,590L-10,640Q40,650 44,700L40,900Q30,950 -20,946L-700,1010z','#d8262a',{w:16,s:[['M-700,850L60,820V1040H-700z','#7d1230',50]],in:st('M-700,650L10,690M-700,940L10,895',18,'#ffd23a')+st('M-260,700q60,80 14,190M-130,700q50,70 10,180',9,IK,.45)});
 ink('M6,626Q70,622 84,676L82,908Q72,962 10,958Q-14,800 6,626z','#fff3da',{w:14,s:[['M40,820H100V980H0z','#d0a07c',18]],in:st('M34,650Q22,800 36,936',7,'#d8262a')});
 ink('M78,690Q150,610 262,628Q330,660 330,770Q330,880 262,900Q150,920 78,890z','#eebd8c',{w:15,s:[['M78,830Q200,860 340,820V940H78z','#b8704e',26]],in:st('M130,700q50,-26 90,-22',8,'#ffe2bd')});
 [[664,250,86],[738,300,92],[812,290,90],[880,236,80]].forEach(([y,l,w],i)=>{const e=250+l*.72;FIN(`M250,${y}Q${n(250+l*.4)},${y-34} ${n(e)},${y+16}`,w*.8);ink(el(e+16,y+16,19,15),'#ffe9d2',{w:6});P(st(`M${n(250+l*.3)},${y-34}q12,14 4,30`,7,'#9a5638'))})});P('</g>');
 }),
V(.9,()=>{P('<g transform="rotate(7 1640 1440)" style="filter:drop-shadow(7px 0 0 #17102c) drop-shadow(-7px 0 0 #17102c) drop-shadow(0 7px 0 #17102c) drop-shadow(0 -7px 0 #17102c)">');me(1600,1450,1.95,'tug',{look:[-20,4],wide:1,brow:1,mouth:2.1},{air:1,wear:0});P('</g>');
 P(st('M1530,420l-40,-40M1490,500l-56,-16M1868,400l34,-44',13)+st('M1530,420l-40,-40M1490,500l-56,-16M1868,400l34,-44',6,'#fff'));for(const[x,y,a]of[[1880,640,20],[1874,730,40]])at(x,y,1,()=>ink('M0,-30Q26,8 0,24Q-26,8 0,-30z','#8fe0ff',{w:7}),a)}),
V(0,()=>{BIG(462,222,"CHINA'S",160,'#ffe14a',-3);BIG(1352,176,'AMERICA?',160,'#ffffff',-3)})],{sun:DAY,vig:0});
