/* ---------- timing: film seconds from voice seconds ---------- */
const LEAD=.7,GAP=2.2,GAPAT=54.2,V=v=>v+LEAD+(v>GAPAT?GAP:0),END=70;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,mx=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)];
const pop=(t,a,d=.45)=>{const x=cl((t-a)/d);if(!x)return 0;const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const blinks=(t,...at)=>Math.max(0,...at.map(a=>1-Math.abs(t-a)/.09));
const talk=(t,...rs)=>rs.some(([a,b])=>t>a&&t<b)?.25+.75*Math.abs(Math.sin(t*13)*Math.cos(t*5.3)):0;
const cam=(cx,cy,z)=>`transform="translate(960 540) scale(${z.toFixed(4)}) translate(${n(-cx)} ${n(-cy)})"`;

/* ---------- extra pieces ---------- */
function towelOn(){let fr='';for(let k=0;k<9;k++)fr+=`M${n(104+k*11.5)},${n(70-k*5)}l3,20`;for(let k=0;k<7;k++)fr+=`M${n(-172+k*10)},${n(-112-k*4)}l-3,17`;ln(fr,5,'#e2c9a2');
 sh('M-178,-116C-160,-176 -150,-216 -96,-246C-40,-272 40,-280 96,-250C140,-226 160,-170 172,-110C182,-60 190,-10 200,28L100,74C98,20 104,-60 84,-128C40,-166 -20,-178 -66,-170C-84,-160 -96,-146 -106,-138z','#f3e4c4',[['M70,-290H230V100H130C150,0 130,-150 70,-240z','#a87a72',18],['M-150,-230C-90,-280 0,-280 60,-264C0,-244 -80,-230 -130,-150H-190z','#fffbe6',10]],
 '<path d="M100,40L196,-4M97,54L199,12" stroke="#d2473d" stroke-width="7" fill="none"/><path d="M-170,-138L-112,-160" stroke="#d2473d" stroke-width="8" fill="none"/><path d="M-60,-250C-70,-220 -84,-190 -92,-160M20,-262C24,-232 20,-206 8,-180M96,-236C116,-180 126,-110 132,-30M136,-200C150,-150 158,-90 164,-40" stroke="#b9918a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>')}
function towelFly(x,y,a){grp(`transform="translate(${n(x)} ${n(y)}) rotate(${n(a)})"`,()=>sh('M-130,-40C-80,-90 -20,-10 40,-50C90,-80 130,-40 140,10C90,40 60,-10 10,40C-40,70 -110,50 -130,-40z','#f3e4c4',[['M-140,10C-60,60 40,60 150,-10V80H-140z','#a87a72',14]],'<path d="M-112,-60q-6,50 24,96M112,-60q24,40 8,90" stroke="#d2473d" stroke-width="12" fill="none"/>'))}
// jacket arm described in left-hand coordinates; the right arm is its mirror image
function armM(side,{E,W,h='palm'}){const S=[1176,770];if(side=='R')P('<g transform="translate(2706 0) scale(-1 1)">');
 const pad=(a,b,r1,r2)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,d=[(b[0]-a[0])/l,(b[1]-a[1])/l];let N=[d[1],-d[0]];if(N[1]>0||(Math.abs(N[1])<.2&&N[0]>0))N=[-N[0],-N[1]];const o=(p,k)=>[p[0]+N[0]*k,p[1]+N[1]*k],seam=k=>{const c=mx(a,b,k),R=mix(r1,r2,k),p=o(c,R),q=o(c,-R);return `<path d="M${n(p[0])},${n(p[1])}Q${n(c[0]+d[0]*22)},${n(c[1]+d[1]*22)} ${n(q[0])},${n(q[1])}" fill="none" stroke="#182077" stroke-width="7" opacity=".7"/>`};
  sh(cap(a,b,r1,r2),'#3560e8',[[cap(o(a,-r1),o(b,-r2),20),'#1b2585',14],[cap(o(a,r1*.72),o(b,r2*.72),13),'#a4ccff',10]],seam(.3)+seam(.72))};
 pad(S,E,62,60);pad([E[0]-2,E[1]+8],W,58,46);
 const an=Math.atan2(W[1]-E[1],W[0]-E[0]),deg=an*180/Math.PI,rel=((deg+360)%360)-223.5,ha=an+.46;
 const H=[W[0]+Math.cos(ha)*70,W[1]+Math.sin(ha)*70],sk='#d69a6b';
 if(h=='palm')palm(H[0],H[1],1,14+rel);
 else grp(`transform="translate(${n(W[0]+Math.cos(an)*58)} ${n(W[1]+Math.sin(an)*58)}) rotate(${n(deg+180)})"`,()=>{if(h=='point')sh(cap([-10,-22],[-92,-34],15,11),sk,[[cap([-10,-10],[-92,-24],6),'#a8664c',5]]);
  sh('M34,-34C0,-46 -34,-36 -40,-10C-44,20 -20,40 34,34z',sk,[['M-50,8H50V60H-50z','#a8664c',9],['M-40,-50H40V-24H-40z','#ffdba6',8]]);for(const y of[-14,4,20])sh(cap([-16,y],[-38,y+1],10,9),'#dda274',[[cap([-16,y+9],[-38,y+10],5),'#a8664c',4]])});
 grp(`transform="translate(${n(W[0])} ${n(W[1])}) rotate(${n(deg)})"`,()=>sh(rr(-24,-51,48,102,9),'#f0712c',[[rr(-30,side=='R'?-60:14,60,50),'#8f2c3c',9],[rr(-30,side=='R'?30:-56,60,18),'#ffb968',5]]));
 if(side=='R')P('</g>')}
const REST={E:[1222,888],W:[1196,950],h:'fist'},UP={E:[1184,874],W:[1064,772],h:'palm'};
const armMix=(k,up=UP,rest=REST)=>({E:mx(rest.E,up.E,k),W:mx(rest.W,up.W,k),h:k>.45?up.h:'fist'});
// the workbench set, with depth: the back wall moves less than the people, the foreground more
function set(c,A,M,o={}){const[cx,cy,z]=c;ZF=z;const lay=d=>cam(960+(cx-960)*d,540+(cy-540)*d,1+(z-1)*d);
 grp(lay(.72)+' style="filter:blur('+n(1.6+(z-1)*2.6)+'px)"',()=>{room();windowNight();grp('transform="translate(-20 140)"',radiosBack);calendar();valves(0);soft(rr(1100,40,700,600),'#ff3d68',120,.2)});
 grp(cam(cx,cy,z),()=>{beam();const by=1.6*Math.sin(T*1.7);
  grp(`transform="translate(0 ${n(by)})"`,()=>gus(A));grp(`transform="translate(0 ${n(-by+(M.body||0))})"`,()=>hero(M));
  bench();drawers();pool();grp(`transform="translate(${n(-22+(o.px||0))} ${n(o.py||0)})"`,phone);
  if(!o.noTool)grp(`transform="translate(${n(o.tx||0)} ${n(by*.6+(o.ty||0))})"`,handA);
  if(o.armL!==0)armM('L',o.armL||REST);if(o.armR!==0)armM('R',o.armR||REST);if(o.extra)o.extra();light();lamp();
  if(o.wet)drips(o.wet)});
 if(!o.noFg)grp(lay(1.35),foreground)}
function drips(k){for(let i=0;i<5;i++){const x=[1180,1240,1420,1470,1110][i],p=((T*.8+i*.37)%1),y=[560,560,560,640,700][i]+p*p*300;if(y<868)P(`<path d="M${x},${n(y-13)}q-9,14 0,19q9,-5 0,-19z" fill="#bfe6ff" opacity="${k*.9}"/>`);else P(`<ellipse cx="${x}" cy="872" rx="${n(10+(y-868)*.6)}" ry="4" fill="#bfe6ff" opacity="${n(k*cl(1-(y-868)/40))}"/>`)}}

/* ---------- shot 1: the street ---------- */
function runner(x,g,ph,run){// feet on y=g, running to the right
 const s=Math.sin(ph),c=Math.cos(ph),bob=run*8*Math.abs(c);grp(`transform="translate(${n(x)} ${n(g-bob)})"`,()=>{
  const leg=(p,far)=>{const a=p*run,kx=6+a*46,ky=-66,fx=a*78-(a<0?18:0),fy=-8-(a<0?-a*34*run:0);sh(cap([0,-128],[kx,ky],21,18),far?'#1a2145':'#273061');sh(cap([kx,ky],[fx,fy-10],18,14),far?'#1a2145':'#273061',far?[]:[[cap([kx+8,ky],[fx+8,fy-12],7),'#4c5aa5',5]]);sh(`M${n(fx-14)},${n(fy-14)}h20q26,4 28,20h-48z`,far?'#a9b2c9':'#f4f1e6')};
  leg(-s,1);sh(cap([4,-214],[36-s*20*run,-168],20,16),'#1b2585');leg(s,0);
  sh('M-52,-132C-62,-190 -46,-250 6,-254C56,-250 66,-196 56,-132Q2,-114 -52,-132z','#2f55e0',[['M-70,-260H-20C-40,-200 -40,-160 -30,-110H-70z','#1b2585',10],['M30,-250C70,-230 70,-170 60,-130H40z','#ffb27a',7]],'<path d="M-60,-212Q0,-196 66,-212M-60,-172Q0,-154 66,-172" stroke="#182077" stroke-width="5" fill="none" opacity=".7"/>');
  sh('M-34,-240Q6,-214 46,-242L42,-262H-28z','#f0712c');grp(`transform="translate(10 -318) rotate(${n(6*run)}) scale(-.4 .4)"`,()=>hero({headOnly:1,mouth:.7,sweat:0,lx:-3,blink:0}));
  sh(cap([-8,-214],[10+s*34*run,-164],21,17),'#3a63ea',[[cap([-20,-206],[0+s*34*run,-156],9),'#1b2585',7]]);sh(cap([10+s*34*run,-164],[52+s*24*run,-184-s*10*run],17,14),'#3a63ea');sh(el(66+s*24*run,-190-s*10*run,14),'#d69a6b')})}
function street(t){const run=1-ss(t,V(4.35),V(4.6)),x=mix(-140,1500,cl((t-1.15)/(V(4.5)-1.15))),open=ss(t,V(3.95),V(4.3))*(1-ss(t,V(5.1),V(5.45))),z=mix(1.02,1.2,ss(t,0,6.4));ZF=z;
 grp(cam(mix(930,1130,ss(t,.6,5.6)),mix(540,570,ss(t,0,6)),z),()=>{
  sh('M-300,-200H2220V1280H-300z','#1c2850',[['M-300,500H2220V900H-300z','#43407a',120,.8]]);const r=rng(8);
  for(const[bx,by,bw,c]of[[-80,180,260,'#17213f'],[200,60,220,'#1a2548'],[440,250,240,'#141d39'],[660,120,230,'#192447'],[1720,100,340,'#151e3c']]){sh(rr(bx,by,bw,800),c);let w='';for(let j=by+36;j<760;j+=52)for(let i=bx+22;i<bx+bw-30;i+=42)if(r()>.6)w+=rr(i,j,18,26);P(`<path d="${w}" fill="#ffc468" opacity=".65"/>`)}
  // shop front
  sh(rr(860,170,880,720,8),'#24565c',[[rr(860,170,200,720),'#15344a',60],[rr(1500,170,260,720),'#17324a',50],[rr(1000,190,560,170),'#4d8c86',40,.8]]);sh(rr(836,150,928,40,5),'#8a4b36',[[rr(836,172,928,24),'#4c2739',8]]);
  sh(rr(910,390,500,370,4),'#5a3341');let e=`<rect x="926" y="406" width="468" height="338" fill="#e59a4c"/>`;sh(rr(926,406,468,338,2),'#d98a45',[[el(1190,560,190,150),'#ffe09a',50],[rr(926,406,90,338),'#8a4636',34],[rr(1320,406,90,338),'#8a4636',30]]);
  P('<clipPath id="shopwin"><rect x="926" y="406" width="468" height="338"/></clipPath><g clip-path="url(#shopwin)">');grp('transform="translate(926 420) scale(.36)"',()=>{gus({});});P('</g>');P('<path d="M1168,406v52" stroke="#3a2338" stroke-width="5"/>');sh('M1144,456h48l30,44h-108z','#b8362f');P(rr(1,1,1,1)?`<path d="${rr(926,700,468,44)}" fill="#5e3430"/>`:'');
  for(const[q,w,c]of[[1236,70,'#4f7f82'],[1316,56,'#7c4736']])sh(rr(q,656,w,46,8),c);
  P('<path d="M1156,406v338M926,520h468" stroke="#5a3341" stroke-width="9"/>');P('<path d="M960,406l120,338h60l-120,-338z" fill="#fff" opacity=".12"/>');
  // awning
  let aw='';for(let i=0;i<9;i++)aw+=`<path d="M${892+i*60},352h60l10,62q-34,26 -70,0z" fill="${i%2?'#efe0c0':'#c2413a'}"/>`;P(aw);P('<path d="M892,352h540l4,20H890z" fill="#fff" opacity=".18"/>');
  // door
  sh(rr(1466,392,196,498,4),'#5a3341');sh(rr(1482,408,164,482,2),'#ffcf83',[[rr(1482,700,164,200),'#c97a42',40]]);
  const dw=164*(1-open*.82);sh(rr(1482,408,dw,482,2),'#97392f',[[rr(1482,408,dw,60),'#d25a43',20],[rr(1482,760,dw,140),'#5d1836',30]],open>.05?'':'');sh(rr(1482+dw*.14,436,dw*.72,250,2),'#f0b061',[[rr(1482,436,dw,60),'#ffe09a',20]]);if(open<.4){sh(rr(1506,540,dw*.7,54,2),'#f3e4c4');tx(1482+dw/2,577,'OPEN',30,'#97392f',{ls:2})}sh(el(1482+dw*.88,724,8),'#f0b840');
  // neon
  grp('style="mix-blend-mode:screen"',()=>{const k=neon();for(const[b,o,c]of[[30,.9*k,'#ff2f5e'],[9,.9*k,'#ff4a6e'],[0,.3+.7*k,'#ffd0d0']])P(`<text x="1162" y="308" font-family="Futura" font-weight="500" font-size="138" letter-spacing="12" text-anchor="middle" fill="none" stroke="${c}" stroke-width="${b?11:5}" opacity="${o}" style="filter:blur(${b}px)">RADIO</text>`)});
  tx(1564,300,'REPAIRS',40,'#f3e4c4',{ls:3});
  // pavement and reflections
  sh('M-300,884H2220V1300H-300z','#222b4f',[['M-300,870H2220V910H-300z','#5a5f95',14],['M880,890H1440L1560,1200H760z','#d98a45',50,.75],['M1470,890H1660L1760,1200H1440z','#ffbf6d',36,.35+.65*open]]);
  soft(rr(960,930,420,150),'#ff3d68',34,.5*neon());let pd='';for(const[a,b,w]of[[300,960,130],[760,1010,170],[1300,985,120],[1690,1020,150]])pd+=el(a,b,w,13);P(`<path d="${pd}" fill="#7d86c4" opacity=".28"/>`);
  // street lamp
  sh(rr(330,250,14,650,4),'#11182f');sh('M296,232h82l20,34H276z','#11182f');soft(el(337,280,70,40),'#ffd27a',26,.9);soft('M290,270H384L560,900H120z','#ffd27a',30,.22);
  if(t>1&&t<V(5.2)){const inside=ss(t,V(4.5),V(5.0));P(`<g opacity="${n(1-ss(t,V(4.75),V(5.05)))}">`);grp(`style="filter:blur(3px)" opacity=".28" transform="translate(0 1800) scale(1 -1)"`,()=>runner(x+inside*46,892,t*13,run));runner(x+inside*46,896-inside*8,t*13,run);P('</g>');
   if(run>.5)for(let i=0;i<7;i++){const p=(t*4.1+i*.31)%1,a=i-3;P(`<circle cx="${n(x+a*10+a*24*p)}" cy="${n(892-46*p+70*p*p)}" r="${n(4*(1-p)+1)}" fill="#cfe4ff" opacity="${n(.9-p*.8)}"/>`)}}
  const q=rng(31);for(const[N,l,w,o,s]of[[170,34,2,.35,1500],[60,70,3.4,.4,2300]]){let d='';for(let i=0;i<N;i++){const X=-150+q()*2250,Y=-120+(q()*1300+T*s)%1300;d+=`M${n(X-(Y*.12))},${n(Y)}l${n(-l*.12)},${l}`}ln(d,w,'#b9d2f2',o)}
  let sp='';for(let i=0;i<46;i++){const X=q()*2000,Y=905+q()*200,p=(T*2.4+q())%1;sp+=el(+n(X),+n(Y),+n(3+p*13),+n(1+p*4))}P(`<path d="${sp}" fill="none" stroke="#b9d2f2" stroke-width="1.6" opacity=".4"/>`)})}

/* ---------- shots 2 and 5: hands on the glass ---------- */
function handPush(x,y){const sk='#d69a6b',mid='#a8664c',lit='#ffdba6';sh(cap([x+560,y+40],[x+262,y+14],64,52),'#3560e8',[[cap([x+560,y+96],[x+262,y+62],20),'#1b2585',12],[cap([x+560,y],[x+262,y-22],12),'#a4ccff',9]],`<path d="M${x+440},${y-40}q-26,60 0,130M${x+330},${y-40}q-26,56 0,110" stroke="#182077" stroke-width="7" fill="none" opacity=".7"/>`);
 sh(`M${x+90},${y-30}C${x+130},${y-54} ${x+190},${y-46} ${x+214},${y-34}V${y+52}C${x+170},${y+64} ${x+110},${y+54} ${x+86},${y+30}z`,sk,[[rr(x+80,y+20,150,60),mid,10],[rr(x+90,y-60,130,30),lit,9]]);
 for(const[a,b]of[[-26,-30],[-6,-8],[14,14],[32,34]])sh(cap([x+110,y+a],[x+20+Math.abs(b)*.5,y+b],14,11.5),sk,[[cap([x+110,y+a+13],[x+24,y+b+11],5),mid,5],[cap([x+110,y+a-12],[x+24,y+b-10],4),lit,4]]);
 sh(rr(x+204,y-46,58,112,10),'#f0712c',[[rr(x+200,y+24,70,50),'#8f2c3c',9],[rr(x+200,y-52,70,18),'#ffb968',5]])}
function handPress(x,y){const sk='#e9ab82',lit='#ffd9a3',mid='#c57a63',dk='#874659';// fingertip at x,y
 sh(cap([x-560,y+30],[x-250,y-52],78,54),'#2f6f74',[[cap([x-560,y+96],[x-250,y],26),'#173a55',16],[cap([x-560,y-40],[x-250,y-98],14),'#8fd0a8',11]]);
 sh(`M${x-264},${y-104}L${x-196},${y-92}L${x-206},${y+10}L${x-262},${y+2}z`,'#4b9a90',[[rr(x-280,y-30,90,50),'#1f4d60',10]]);
 sh(`M${x-206},${y-86}C${x-160},${y-108} ${x-112},${y-96} ${x-98},${y-64}C${x-100},${y-20} ${x-150},${y-2} ${x-208},${y-6}z`,sk,[[rr(x-220,y-34,130,40),dk,12],[rr(x-200,y-110,110,24),lit,9]]);
 for(const[a,b,c]of[[-34,-84,-12],[-22,-106,4]])sh(cap([x-128,y+a],[x+b,y+c],15,12),sk,[[cap([x-128,y+a+13],[x+b,y+c+10],6),mid,5]]);
 sh(cap([x-122,y-72],[x-58,y-52],16,14),sk,[[cap([x-122,y-86],[x-58,y-64],5),lit,4]]);sh(cap([x-58,y-52],[x-8,y-11],14,11),sk,[[cap([x-66,y-40],[x-18,y-1],5),mid,5],[cap([x-52,y-62],[x,y-20],4),lit,4]]);ln(`M${x-12},${y-20}q8,2 12,8`,3,'#fff1dc',.8)}

/* ---------- shot 4: the scales ---------- */
function oldComputer(x,b,w,h,c,s){sh(rr(x,b-h,w,h,6),c,[[rr(x+w*.62,b-h-6,w*.5,h+12),'#232a4d',22],[rr(x-4,b-h-4,18,h+8),'#d5c9a0',7]]);const r=rng(s);
 if(s%3==0){for(const q of[.28,.7]){sh(el(x+w*q,b-h*.62,w*.17),'#e8d9b0',[[el(x+w*q+8,b-h*.62+8,w*.12),'#8a7a78',7]]);const a=T*3+q*4;for(let i=0;i<3;i++)ln(`M${n(x+w*q)},${n(b-h*.62)}l${n(Math.cos(a+i*2.09)*w*.13)},${n(Math.sin(a+i*2.09)*w*.13)}`,5,'#4a3a55');P(`<circle cx="${n(x+w*q)}" cy="${n(b-h*.62)}" r="7" fill="#2b2038"/>`)}P(`<path d="${rr(x+w*.14,b-h*.28,w*.72,h*.12,4)}" fill="#2b2038"/>`)}
 else{let o='',f='';for(let j=0;j<Math.floor(h/26)-1;j++)for(let i=0;i<Math.floor(w/22)-1;i++){(Math.sin(T*6+r()*40)>.2?o+=el(x+20+i*22,b-h+22+j*26,5):f+=el(x+20+i*22,b-h+22+j*26,5))}P(`<path d="${f}" fill="#4b3550"/><path d="${o}" fill="#ffb347"/>`)}}
function scales(t){ZF=1;const d=ss(t,V(14.55),V(14.95)),k=pop(t,V(14.55),.6)*17*(t>V(14.55)?1:0),fly=cl((t-V(14.75))/1.5),a=(-4*Math.sin(T*1.2)*(1-d)+k)*Math.PI/180;
 sh('M-10,-10H1930V1090H-10z','#232b4d',[[el(960,420,760,430),'#454a78',130],['M-10,900H1930V1090H-10z','#141a35',40]]);
 const q=t>V(15.95)?Math.exp(-(t-V(15.95))*5)*14:0;grp(cam(960+q*Math.sin(t*61),540+q*Math.sin(t*83),mix(1,1.05,ss(t,V(12.9),V(18)))),()=>{const cx=960,cy=380,R=560,L=[cx-R*Math.cos(a),cy-R*Math.sin(a)],Q=[cx+R*Math.cos(a),cy+R*Math.sin(a)];
  P('<ellipse cx="960" cy="948" rx="330" ry="26" fill="#0f1430" opacity=".6"/>');sh('M930,390h60l22,500h-104z','#c98a3a',[['M970,380h60v520h-50z','#6b3a35',14],['M926,390h14l-10,500h-24z','#ffe09a',6]]);sh('M790,900q170,-60 340,0l20,44H770z','#a8652f',[['M980,860h200v100h-200z','#4c2739',26]]);
  const pan=(p,w)=>{ln(`M${n(p[0])},${n(p[1])}L${n(p[0]-w)},${n(p[1]+330)}M${n(p[0])},${n(p[1])}L${n(p[0]+w)},${n(p[1]+330)}`,5,'#e0b060');sh(`M${n(p[0]-w-26)},${n(p[1]+326)}h${2*w+52}q-20,54 ${-w-26},54q${-w-6},0 ${-w-26},-54z`,'#c98a3a',[[`M${n(p[0])},${n(p[1]+320)}h${w+40}v70h${-w-40}z`,'#6b3a35',18],[`M${n(p[0]-w-26)},${n(p[1]+322)}h${2*w+52}v12h${-2*w-52}z`,'#ffe09a',4]])};
  const up=-fly*1500+fly*fly*250,base=L[1]+328;const C=[[-210,150,180,'#7b8a86',3],[-52,120,230,'#8e8068',1],[78,140,170,'#6d7f92',6],[-160,120,150,'#8e8068',2,170],[-30,150,140,'#7b8a86',9,222],[-90,130,120,'#6d7f92',4,350]];
  if(t<V(15.7))C.forEach(([x,w,h,c,s,o=0],i)=>grp(`transform="translate(${n(fly*(i-2.5)*95)} ${n(up*(1+.12*i))}) rotate(${n(fly*(i%2?70:-85))} ${n(L[0]+x+w/2)} ${n(base-o-h/2)})"`,()=>oldComputer(L[0]+x,base-o,w,h,c,s)));
  pan(L,250);pan(Q,170);grp(`transform="translate(${n(Q[0]-930*.62)} ${n(Q[1]+328-975*.62)}) scale(.62)"`,()=>{sh('M852,912Q858,906 870,906L1086,906Q1100,906 1104,914L1130,968Q1134,984 1116,984L832,984Q814,984 818,968z','#aeb8d6');sh('M860,914Q864,910 872,910L1084,910Q1094,910 1098,917L1121,963Q1124,974 1112,974L838,974Q824,974 828,963z','#0c1024',[['M930,905H1010L1040,980H880z','#33406e',22]])});
  ln(`M${n(L[0])},${n(L[1])}L${n(Q[0])},${n(Q[1])}`,24,'#a8652f');ln(`M${n(L[0])},${n(L[1]-6)}L${n(Q[0])},${n(Q[1]-6)}`,7,'#ffe09a');sh(el(960,380,34),'#f0b840',[[el(974,394,24),'#8a4b36',8]]);
  // what goes up: the machines land in a heap below the empty pan
  const H=[[250,1000,-12],[620,1000,84],[440,1000,9],[150,846,-74],[350,838,24],[520,850,-31]];C.forEach(([x,w,h,c,s],i)=>{const tl=V(15.72)+i*.055,k=cl((t-tl)/.24);if(k<=0)return;const[hx,hy,ha]=H[i],a=ha*Math.PI/180,half=(Math.abs(Math.cos(a))*h+Math.abs(Math.sin(a))*w)/2,b=t>tl+.24?Math.exp(-(t-tl-.24)*7)*Math.abs(Math.sin((t-tl-.24)*13))*46:0,y=mix(-260,hy-half,k*k)-b;grp(`transform="translate(${hx} ${n(y)}) rotate(${n(ha+(1-k)*120+b*.25)})"`,()=>oldComputer(-w/2,h/2,w,h,c,s))});
  for(let i=0;i<8;i++){const p=(t-V(15.95)-i*.03)/1.5;if(p>0&&p<1)soft(el(400+(i-3.5)*(60+110*Math.sqrt(p)),985-60*p-(i%3)*18,40+80*p),'#aab0d8',16,.5*(1-p)*(1-p),'normal')}})}

/* ---------- shot 8: the shelf of repairs ---------- */
function tagOn(x,y,l1,l2,i){grp(`transform="translate(${x} ${y}) rotate(${n(6*Math.sin(T*1.6+i*2)-3)})"`,()=>{ln('M0,0q8,30 0,58',4,'#d8c29a');sh('M-112,72L-88,52H112V166H-112z','#f3e4c4',[['M-120,130H120V180H-120z','#c79b7c',18]]);P('<circle cx="0" cy="66" r="7" fill="#6d4238"/>');tx(0,106,l1,25,'#7d2f2f');tx(0,142,l2,25,'#7d2f2f')})}
function shelf(t){const k=ss(t,V(26.3),V(30.2));ZF=1.1;grp(cam(mix(820,1640,k),540,1.1),()=>{
 sh('M-300,-200H3000V1280H-300z','#26375a',[['M-300,-200H3000V160H-300z','#141a35',90],[el(1300,480,900,330),'#48618a',120,.8]]);
 sh(rr(-300,690,3300,44),'#8a4f3a',[[rr(-300,712,3300,30),'#3a2333',10],[rr(-300,684,3300,16),'#e39a5e',6]]);
 // radio with a burst spring
 sh(rr(300,420,380,270,26),'#c2563c',[[rr(560,400,160,310),'#5d1836',34],[rr(290,410,380,34),'#ff9d6a',12]]);sh(rr(336,462,190,186,12),'#ecd6a4',[[rr(336,590,190,70),'#a87a62',16]]);for(let i=0;i<8;i++)ln(`M350,${486+i*20}h162`,5,'#8a5c4c');sh(el(602,530,48),'#f6e7c0',[[el(614,544,36),'#a87a62',12]]);ln('M602,530l-22,28',7,'#c2413a');
 let sp='M470,420';const w=1+.06*Math.sin(T*9);for(let i=0;i<7;i++)sp+=`q34,${n(-12*w)} 0,${n(-24*w)}q-34,${n(-2*w)} 0,${n(6*w)}`;ln(sp,7,'#c9d2e0');tagOn(490,700,'FINE THIS','MORNING',0);
 // cathedral radio, cracked, smoking
 sh('M900,690V470C900,330 1220,330 1220,470V690z','#8a4b32',[['M1100,320h160v380h-120z','#3f2038',34],['M900,470C900,360 1000,340 1050,340C960,380 930,440 930,690H890z','#e08a50',14]]);sh(el(1060,480,92),'#33203a');for(const q of[-54,-18,18,54])ln(`M${1060+q},${n(480-Math.sqrt(92*92-q*q)+6)}V${n(480+Math.sqrt(92*92-q*q)-6)}`,9,'#b06c44');sh(rr(1000,602,120,40,6),'#f0dcaa');ln('M966,400l34,46l-18,30l40,50',6,'#1f1330');
 for(let i=0;i<6;i++){const p=(T*.35+i/6)%1;soft(el(1130+30*Math.sin(p*7+i),352-p*230,18+p*46),'#c9cfe6',10,.38*(1-p),'normal')}tagOn(1060,700,'NOBODY','TOUCHED IT',1);
 // toaster with a fork in it
 ln('M1610,470l40,-190M1632,476l38,-190M1621,473l39,-190M1636,376l26,-126',7,'#d5dbea');sh('M1430,690V540q0,-86 86,-86h190q86,0 86,86v150z','#b9c3d6',[['M1690,440h130v260h-110z','#4d5680',30],['M1430,540q0,-86 90,-88l-24,240h-70z','#fff',14]]);P(`<path d="${rr(1520,462,180,15,7)}" fill="#232a4d"/>`);ln('M1540,566q36,-26 72,0t72,0M1540,606q36,-26 72,0t72,0',7,'#5c668f');sh(rr(1424,676,376,18,6),'#2b2038');sh(el(1812,590,13,22),'#2b2038');
 if((T*3)%1<.35)ln('M1590,452l-26,-34l20,-6l-22,-34M1690,452l30,-30l-20,-10l24,-28',5,'#ffe27a');tagOn(1612,700,'IT JUST','STOPPED',2);
 sh(rr(1990,470,330,220,20),'#4f7f82',[[rr(2200,460,140,250),'#1c3a4c',30]]);sh(rr(2020,506,150,148,10),'#223449');tagOn(2150,700,'WAS LIKE','THAT',3);
 });}

/* ---------- shot 10: everything inside the glass ---------- */
function telephone(){sh('M-120,120C-130,60 -90,20 -50,0H50C90,20 130,60 120,120z','#c8413a',[['M40,-10H140V130H60z','#5d1836',18],['M-120,120C-130,60 -90,20 -50,0H-20C-60,30 -90,70 -90,120z','#ff9d6a',10]]);sh(el(0,66,48),'#f0dcaa',[[el(10,76,36),'#a87a62',12]]);let d='';for(let i=0;i<10;i++){const a=i*.56-1.2;d+=el(+n(Math.cos(a)*33),+n(66+Math.sin(a)*33),6.5)}P(`<path d="${d}" fill="#2b2038"/><circle cx="0" cy="66" r="13" fill="#2b2038"/>`);sh('M-140,-30C-140,-84 -80,-92 0,-92C80,-92 140,-84 140,-30C140,-4 84,-4 80,-30C76,-50 -76,-50 -80,-30C-84,-4 -140,-4 -140,-30z','#c8413a',[['M-130,-60C-90,-90 90,-90 130,-60L120,-74H-120z','#ff9d6a',6],['M60,-60H150V0H60z','#5d1836',12]])}
function camera(){sh(rr(-130,-60,260,160,18),'#5a3431',[[rr(50,-70,100,190),'#2b1730',24]]);sh(rr(-130,-76,260,46,14),'#cfd6e4',[[rr(20,-80,130,54),'#6a7398',16]]);sh(rr(-40,-104,80,36,8),'#cfd6e4',[[rr(4,-110,50,46),'#6a7398',8]]);sh(el(-96,-84,16,10),'#c2413a');sh(el(0,30,68),'#2b2038');sh(el(0,30,54),'#cfd6e4',[[el(16,46,44),'#5b6488',12]]);sh(el(0,30,40),'#17203f',[[el(-12,16,18),'#6f9ad8',10],[el(14,46,14),'#8a4a8a',9]]);P('<circle cx="-14" cy="14" r="8" fill="#fff"/>')}
function mapp(){for(const[i,x]of[[0,-150],[1,-50],[2,50]])sh(`M${x},${i%2?-100:-80}L${x+100},${i%2?-80:-100}V${i%2?100:80}L${x},${i%2?80:100}z`,'#e9dcae',[[`M${x+50},-120h60v240h-60z`,i%2?'#a89a86':'#fff6d4',16]],`<path d="M${x-10},${-20+i*18}q50,-40 120,10v60q-60,30 -120,-10z" fill="#8fc09a" opacity=".8"/>`);ln('M-120,50C-60,-10 -20,60 30,0S90,-40 110,-46',7,'#c2413a');sh('M110,-52C70,-104 84,-140 110,-140C136,-140 150,-104 110,-52z','#c2413a',[['M112,-140h40v90h-40z','#5d1836',8]]);P('<circle cx="110" cy="-112" r="11" fill="#fff1dc"/>')}
function recordPlayer(){sh(rr(-160,-10,320,120,14),'#4f8f86',[[rr(60,-20,120,140),'#1c3a4c',26],[rr(-160,-14,320,18),'#b5e3c4',7]]);sh(el(-24,-6,124,34),'#17142c',[[el(-60,-14,50,10),'#5a5a8a',8]]);P(`<ellipse cx="-24" cy="-6" rx="88" ry="24" fill="none" stroke="#3b3860" stroke-width="2.5"/><ellipse cx="-24" cy="-6" rx="40" ry="11" fill="#e0713c"/><ellipse cx="${n(-24+18*Math.cos(T*5))}" cy="${n(-6+5*Math.sin(T*5))}" rx="7" ry="2.4" fill="#ffe09a"/>`);ln('M130,-40L118,-22L44,-10',9,'#dfe4f0');sh(el(130,-36,15),'#dfe4f0');for(let i=0;i<3;i++){const p=(T*.6+i/3)%1;P(`<text x="${n(40+i*40+14*Math.sin(p*6))}" y="${n(-60-p*110)}" font-size="54" fill="#ffe09a" opacity="${n(1-p)}">${'♪♫♪'[i]}</text>`)}}
function book(c,l){sh(rr(-66,-86,132,172,8),c,[[rr(10,-90,70,190),'#2b1730',20,.7],[rr(-66,-86,24,172),'#fff',12,.35]]);P(`<path d="${rr(-34,-52,76,30,3)}" fill="#f3e4c4"/><path d="M-20,-42h48M-20,-32h34" stroke="#6d4238" stroke-width="3.5"/>`);P(`<path d="M-66,78h132v8h-132z" fill="#f3e4c4"/>`)}
function inside(t){ZF=1;const z=mix(1,1.07,ss(t,V(32),V(39.6)));sh('M-10,-10H1930V1090H-10z','#1f284c',[[el(960,760,700,420),'#4b4f86',150],['M-10,-10H1930V150H-10z','#121732',80]]);
 grp(cam(960,540,z),()=>{sh('M-200,900H2120V1200H-200z','#7a4436',[[el(960,940,600,70),'#e39a55',50],['M-200,980H2120V1200H-200z','#2c1a35',50]]);
 P(`<path d="M800,900L300,-60H1620L1120,900z" fill="url(#up)" style="mix-blend-mode:screen;filter:blur(14px)"/>`);
 const out1=(at,x,y,s,fn,r=0)=>{const p=pop(t,at,.55);if(p<=0)return;const k=cl((t-at)/.4);grp(`transform="translate(${n(mix(960,x,1-(1-k)**3))} ${n(mix(900,y,1-(1-k)**3)+7*Math.sin(T*2+x))}) rotate(${n(r+(1-k)*60+2*Math.sin(T*1.6+y))}) scale(${n(Math.max(.02,p*s))})"`,fn)};
 // books first so the named objects stay in front
 const r=rng(44),c=['#c2563c','#3f8a86','#d99a3a','#5b5fae','#8a3f5e','#6f9a5a'];for(let i=0;i<46;i++){const at=V(37.45)+i*.036+r()*.05,x=70+r()*1780,y=90+r()*640,q=r();if(t>at){const k=cl((t-at)/.55),e=1-(1-k)**3,yy=mix(900,y,e)-240*Math.sin(Math.PI*k)*.4;grp(`transform="translate(${n(mix(960,x,e))} ${n(yy+6*Math.sin(T*2+i))}) rotate(${n(-50+q*100+(1-e)*300)}) scale(${n(.35+.65*e)})"`,()=>book(c[i%6]))}}
 out1(V(33.12),330,400,1.35,telephone,-8);out1(V(34.65),760,300,1.25,camera,6);out1(V(35.5),1190,310,1.35,mapp,-4);out1(V(36.3),1580,430,1.3,recordPlayer,5);
 grp('transform="translate(960 930) scale(1.45) translate(-974 -945)"',()=>{sh('M852,912Q858,906 870,906L1086,906Q1100,906 1104,914L1130,968Q1134,984 1116,984L832,984Q814,984 818,968z','#aeb8d6',[['M800,960H1140V990H800z','#5a628f',8]]);sh('M860,914Q864,910 872,910L1084,910Q1094,910 1098,917L1121,963Q1124,974 1112,974L838,974Q824,974 828,963z','#0c1024');P('<path d="M866,914H1090L1112,968H838z" fill="#9fc4ff" opacity=".55" style="filter:blur(6px)"/>')})})}

/* ---------- shot 15: asleep beside it ---------- */
function bed(t){const z=mix(1.05,1.14,ss(t,V(60.7),V(63)));ZF=z;const br=5*Math.sin(T*2.1);grp(cam(960,540,z),()=>{
 sh('M-300,-200H2220V1280H-300z','#31406f',[['M-300,-200H600V1280H-300z','#1a2347',160],['M1100,-200H1700L1500,1280H700z','#5f74ab',90,.7]]);
 sh('M500,150C640,110 860,120 960,160C990,280 980,420 950,520C800,560 620,560 500,510C470,400 470,250 500,150z','#c9d3ea',[['M480,430C640,520 820,520 980,430V600H480z','#6677aa',36],[el(700,240,150,60),'#fff',36]]);
 sh('M1010,140C1160,96 1480,100 1620,150C1656,280 1650,440 1610,540C1440,590 1180,590 1020,530C980,420 980,250 1010,140z','#c9d3ea',[['M1000,430C1160,540 1460,540 1640,430V620H1000z','#6677aa',40],[el(1300,210,220,60),'#fff',40]]);
 // the phone, tucked in
 grp('transform="rotate(-5 730 430)"',()=>{sh(rr(622,226,216,430,34),'#aeb8d6',[[rr(790,220,60,440),'#5a628f',12]]);sh(rr(634,238,192,406,24),'#0c1024',[['M700,220H760L660,660H600z','#33406e',24]]);P('<circle cx="730" cy="260" r="6" fill="#2c3868"/>');});
 grp('transform="translate(1330 400) rotate(8) scale(1.12)"',()=>hero({headOnly:1,blink:1,mouth:0,smile:1,sweat:0,brow:8}));
 grp(`transform="translate(0 ${n(br)})"`,()=>{sh('M330,560C560,500 760,560 930,540C1140,510 1380,560 1720,520L1900,1300H200z','#d8653c',[['M330,900H1900V1300H200z','#6d2238',90],['M330,570C560,510 760,570 930,550C1140,520 1380,570 1720,530L1726,570C1380,610 1140,560 930,590C760,610 560,550 330,606z','#ffd39a',10]],Array.from({length:7},(_,i)=>`<path d="M${200+i*270},540L${120+i*290},1300M150,${700+i*110}Q960,${660+i*110} 1950,${700+i*110}" stroke="#f0a45c" stroke-width="12" fill="none" opacity=".45"/>`).join(''));
  sh('M318,556C560,494 760,556 930,534C1140,504 1380,554 1730,512L1740,600C1380,646 1140,590 930,622C760,644 560,590 316,644z','#f0e3c6',[['M316,610H1740V680H316z','#8d86a8',18]])});
 // his hand resting on the blanket by the phone
 sh(cap([1270,640+br],[960,572+br*.6],58,44),'#5b74c4',[[cap([1270,686+br],[960,608+br*.6],22),'#2c3a80',12],[cap([1270,600+br],[960,540+br*.6],12),'#c3d4ff',9]],`<path d="M1190,${n(570+br)}q-22,50 -14,116M1080,${n(546+br)}q-20,48 -12,104" stroke="#e6ecff" stroke-width="7" fill="none" opacity=".6"/>`);
 grp(`transform="translate(880 ${n(560+br*.6)}) rotate(8)"`,()=>{for(const[y,l]of[[-22,-74],[-4,-84],[14,-80],[30,-66]])sh(cap([0,y],[l,y-4],13,10.5),'#c08c70',[[cap([0,y+12],[l,y+7],5),'#7f5663',5]]);sh('M-14,-38C20,-52 60,-36 66,-6L60,40C30,52 0,48 -16,36z','#c08c70',[['M-20,12H80V60H-20z','#7f5663',12]])});
 P('<path d="M-300,-200H2220V1280H-300z" fill="#2a3b86" opacity=".34" style="mix-blend-mode:multiply"/>');
 for(let i=0;i<3;i++){const p=(T*.4+i/3)%1;tx(n(1500+p*120+20*Math.sin(p*8)),n(230-p*150),'z',46+p*50,'#e6ecff',{o:n(.9*(1-p))})}})}

/* ---------- the film ---------- */
function film(t){T=t;
 if(t<V(5.8))return street(t);
 if(t<V(9.2)){const k=1-(1-cl((t-V(5.95))/(V(7.35)-V(5.95))))**3,a=ss(t,V(8),V(8.8)),sx=(1-k)*560+a*0,thud=Math.exp(-Math.max(0,t-V(7.3))*9)*(t>V(7.3)?1:0);
  return set([930,846+8*thud*Math.sin(t*70),mix(2.0,2.16,ss(t,V(5.8),V(9.2)))],{ly:10},{},{px:sx,armL:0,noFg:1,tx:-26,wet:1,extra:()=>handPush(1040+sx+a*520,948+a*30)})}
 if(t<V(12.9)){const u=ss(t,V(9.2),V(9.7)),b=Math.sin(t*7)*.12,g={E:[1184,874],W:[1050,790],h:'palm'};
  return set([mix(1010,1050,ss(t,V(9.2),V(12.9))),mix(520,505,ss(t,V(9.2),V(12.9))),mix(1.12,1.22,ss(t,V(9.2),V(12.9)))],{lx:8,ly:-4,blink:blinks(t,V(11.3)),brow:-6*ss(t,V(10.4),V(10.8))},{hr:3*Math.sin(t*3.1),hy:5*Math.sin(t*6.2),mouth:talk(t,[V(9.3),V(12.6)]),smile:1,brow:-7,lx:-7,ly:4,sweat:0,blink:blinks(t,V(10.2),V(12.2))},{wet:1,armL:armMix(u+b,g),armR:armMix(u-b,{E:[1184,874],W:[1070,750],h:'palm'})})}
 if(t<V(18.0))return scales(t);
 if(t<V(21.08)){const d=ss(t,V(18.15),V(18.52)),lift=(a)=>26*Math.sin(Math.PI*cl((t-a)/.24)),y=904+40*1-(1-d)*150-lift(V(19.45))-lift(V(20.35))-lift(V(20.6));
  return set([925,mix(856,850,ss(t,V(18),V(21))),mix(2.05,2.2,ss(t,V(18),V(21)))],{ly:10},{},{noTool:1,armL:0,noFg:1,wet:1,extra:()=>{P(`<ellipse cx="962" cy="946" rx="${n(20+(944-y)*.3)}" ry="6" fill="#000" opacity="${n(.55-(944-y)*.003)}"/>`);handPress(960-(1-d)*110,y)}})}
 if(t<V(23.1))return set([1310,425,mix(1.72,1.8,ss(t,V(21.1),V(23.1)))],{},{lx:-6,ly:mix(3,-4,ss(t,V(21.9),V(22.2))),mouth:talk(t,[V(21.12),V(21.8)]),smile:t>V(22),brow:t>V(21.9)?-9:2,sweat:t>V(22)?1:0,hr:t>V(21.9)?-3:1,blink:blinks(t,V(22.5)),hy:-7*ss(t,V(21.95),V(22.2))+7*ss(t,V(22.6),V(22.9))},{noFg:1,wet:1});
 if(t<V(26.4)){const k=ss(t,V(23.1),V(26.4));return set([mix(640,625,k),mix(420,408,k),mix(1.62,1.86,k)],{lx:mix(6,-2,ss(t,V(24.6),V(24.9))),ly:mix(0,6,ss(t,V(24.6),V(24.9))),blink:blinks(t,V(23.6))+cl(1-Math.abs(t-V(25.55))/.28)*.999,brow:-9*ss(t,V(25.8),V(26.05)),hr:-3*k,hy:3*k},{},{noFg:1})}
 if(t<V(30.1))return shelf(t);
 if(t<V(32.05)){const u=ss(t,V(30.35),V(30.75)),w=Math.sin(t*15)*16*u;return set([mix(1250,1290,ss(t,V(30.1),V(32))),470,mix(1.36,1.44,ss(t,V(30.1),V(32)))],{},{mouth:0,smile:1,lx:-6,ly:-4,brow:-7*u,sweat:0,hr:4*u+w*.1,blink:blinks(t,V(30.9))},{noFg:1,wet:1,armR:armMix(u,{E:[1190,874],W:[1092+w,752],h:'palm'})})}
 if(t<V(39.62))return inside(t);
 if(t<V(46.62)){const u=ss(t,V(40.5),V(41.0))*(1-ss(t,V(43.2),V(43.6))),land=V(45.05),st=V(44.35),f=cl((t-st)/(land-st)),on=t>=land,j=on?Math.exp(-(t-land)*6)*16*Math.sin((t-land)*22):0,th=ss(t,V(43.9),V(44.3))*(1-ss(t,V(44.7),V(45.1)));
  return set([mix(980,1000,ss(t,V(39.6),V(46.6))),520,mix(1.08,1.17,ss(t,V(39.6),V(46.6)))],{lx:8,ly:-4,blink:blinks(t,V(42.9),V(46.1))+cl(1-Math.abs(t-V(43.3))/.2)*.9,brow:-10*ss(t,V(41.9),V(42.2))+8*ss(t,V(43.2),V(43.5)),hr:on?2:0,hx:-10*th},{lx:on?-5:-3,ly:on?2:mix(0,-9,u),mouth:on?.35:talk(t,[V(40),V(42.7)]),smile:1,brow:on?-10:-6*u,sweat:0,towel:on,hy:j,hr:(on?0:-4*u)+j*.15,blink:on?blinks(t,land+.12,V(46)):blinks(t,V(41.4))},{wet:on?0:1,armL:armMix(u,{E:[1186,868],W:[1112,716],h:'point'}),ty:-50*th,tx:-20*th,extra:()=>{if(f>0&&!on)towelFly(mix(720,1330,f),mix(700,250,f)-260*Math.sin(Math.PI*f)*.55,f*320)}})}
 if(t<V(50.95)){const k=ss(t,V(46.62),V(50.95));return set([mix(900,820,k),mix(520,490,k),mix(1.1,1.34,k)],{hx:34*ss(t,V(47),V(48.6)),hy:16*ss(t,V(47),V(48.6)),hr:5*ss(t,V(47),V(48.6)),lx:9,ly:-2,blink:blinks(t,V(47.7),V(50.3)),brow:-6*ss(t,V(49.8),V(50.2))},{towel:1,mouth:0,smile:1,lx:-6,ly:-2,sweat:0,blink:blinks(t,V(48.4),V(48.6))},{})}
 if(t<V(53.3))return set([mix(650,640,ss(t,V(51),V(53.3))),412,mix(1.7,1.84,ss(t,V(51),V(53.3)))],{hx:34,hy:16,hr:4,lx:9,ly:-2,brow:-9*ss(t,V(51.5),V(51.9)),mouth:talk(t,[V(52.02),V(52.86)]),blink:blinks(t,V(51.5))},{towel:1},{noFg:1});
 const Hs=V(53.3),He=V(54.62);
 if(t<He){const u=ss(t,Hs+.35,Hs+1.0),lk=ss(t,Hs+1.7,Hs+1.95),lk2=ss(t,Hs+2.5,Hs+2.75);// nothing comes out
  return set([960,540,mix(1.015,1.06,ss(t,Hs,He))],{hx:14,hy:6,hr:2,lx:8,ly:-3,blink:blinks(t,Hs+1.45,Hs+2.95),brow:-8},{towel:1,mouth:ss(t,Hs+.5,Hs+.85)*.95,lx:mix(mix(0,7,lk),-6,lk2),ly:mix(mix(3,-10,lk),2,lk2),brow:-5*u,sweat:ss(t,Hs+1.1,Hs+1.6),blink:blinks(t,Hs+.4,Hs+2.2,Hs+3.05)},{armL:armMix(u),armR:armMix(u)})}
 if(t<V(60.72)){const k=ss(t,He,V(60.7));return set([mix(1300,1316,k),mix(440,415,k),mix(1.42,1.92,k)],{},{towel:1,mouth:.95-.06*Math.sin(t*2),lx:mix(-6,0,ss(t,V(57.3),V(57.6))),ly:mix(2,6,ss(t,V(57.3),V(57.6))),brow:-5,sweat:1+cl((t-He)/6)*1.6,blink:blinks(t,V(55.6),V(57.35),V(59.3))},{noFg:1,armL:UP,armR:UP})}
 if(t<V(62.95))return bed(t);
 {const s=V(62.95),c=ss(t,V(65.1),V(65.6));return set([mix(1240,960,ss(t,V(64.75),V(65.85))),mix(450,540,ss(t,V(64.75),V(65.85))),mix(1.5,1.02,ss(t,V(64.75),V(65.85)))],{hx:14,hy:6,lx:mix(8,-3,ss(t,V(66),V(66.2))),ly:-2,brow:-6,blink:blinks(t,V(65.8))},{towel:1,mouth:.95*(1-c),lx:mix(-4,-5,c),ly:mix(-2,7,c),brow:mix(-5,4,c),sweat:1,hy:8*c,blink:blinks(t,V(63.4),V(65.3))},{armL:armMix(1-ss(t,V(65.3),V(65.9))),armR:armMix(1-ss(t,V(65.4),V(66)))})}}
function frame(t){out=[];defs=[];uid=0;filt={};ZF=1;film(t);const fade=Math.max(1-ss(t,0,.5),ss(t,END-.65,END-.08));
 return `<defs>${defs.join('')}<linearGradient id="beam" x1="0" y1="444" x2="0" y2="960" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffdf96" stop-opacity=".5"/><stop offset="1" stop-color="#ffb35a" stop-opacity=".04"/></linearGradient><linearGradient id="up" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0ff" stop-opacity="0"/><stop offset="1" stop-color="#a9ccff" stop-opacity=".55"/></linearGradient><radialGradient id="vig" cx="960" cy="560" r="1120" gradientUnits="userSpaceOnUse"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#4a4478"/></radialGradient></defs>${out.join('')}<rect width="1920" height="1080" fill="url(#vig)" style="mix-blend-mode:multiply"/>${fade>0?`<rect width="1920" height="1080" fill="#0b0e1f" opacity="${n(fade)}"/>`:''}`}
if(typeof document!='undefined')window.renderAt=t=>{document.querySelector('svg').innerHTML=frame(t)};
