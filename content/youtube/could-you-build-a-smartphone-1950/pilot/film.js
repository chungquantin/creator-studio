// Style frame 2: Ada's workbench at night, 1950. No outlines: flat shapes modelled with grainy light and shadow.
let out,defs,uid,filt,T=0,ZF=1;
const P=s=>out.push(s),n=v=>(+v).toFixed(1);
function rng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const rr=(x,y,w,h,r=0)=>`M${x+r},${y}h${w-2*r}q${r},0 ${r},${r}v${h-2*r}q0,${r} ${-r},${r}h${-(w-2*r)}q${-r},0 ${-r},${-r}v${-(h-2*r)}q0,${-r} ${r},${-r}z`;
const el=(x,y,a,b=a)=>`M${x-a},${y}a${a},${b} 0 1,0 ${2*a},0a${a},${b} 0 1,0 ${-2*a},0z`;
// grain filter: blurs a shape, then breaks its edge into fine speckle, like sprayed gouache
function spray(col,b){const k=col+b+'z'+ZF.toFixed(2);if(!filt[k]){const id='s'+Object.keys(filt).length;filt[k]=id;defs.push(`<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="${b}" result="b"/><feTurbulence type="fractalNoise" baseFrequency="${(.85*ZF).toFixed(3)}" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0" result="n"/><feComposite in="b" in2="n" operator="arithmetic" k2="3.4" k3="5" k4="-3.7" result="m"/><feFlood flood-color="${col}"/><feComposite in2="m" operator="in"/></filter>`)}return filt[k]}
// shape: base colour + sprayed passes [path,colour,blur,opacity], all clipped to it
function sh(d,fill,passes=[],inner=''){const id='c'+(++uid);defs.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`);P(`<path d="${d}" fill="${fill}"/>`);if(passes.length||inner)P(`<g clip-path="url(#${id})">${passes.map(([p,c,b=14,o=1])=>`<path d="${p}" fill="${c}" filter="url(#${spray(c,b)})" opacity="${o}"/>`).join('')}${inner}</g>`)}
const ln=(d,w,c,o=1)=>P(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`);
const soft=(d,c,b,o=1,mode='screen')=>P(`<path d="${d}" fill="${c}" opacity="${o}" style="mix-blend-mode:${mode};filter:blur(${b}px)"/>`);
const tx=(x,y,s,z,c,o={})=>P(`<text x="${x}" y="${y}" font-family="${o.f||'Futura'}" font-weight="${o.w||700}" font-size="${z}" fill="${c}" text-anchor="middle" letter-spacing="${o.ls||0}" opacity="${o.o||1}">${s}</text>`);
const grp=(attr,fn)=>{P(`<g ${attr}>`);fn();P('</g>')};
// capsule from a to b, outlined as a path so it can take light
function cap(a,b,r1,r2=r1){const t=Math.atan2(b[1]-a[1],b[0]-a[0]),s=Math.sin(t),c=Math.cos(t);return `M${n(a[0]+s*r1)},${n(a[1]-c*r1)}L${n(b[0]+s*r2)},${n(b[1]-c*r2)}A${r2},${r2} 0 0,1 ${n(b[0]-s*r2)},${n(b[1]+c*r2)}L${n(a[0]-s*r1)},${n(a[1]+c*r1)}A${r1},${r1} 0 0,1 ${n(a[0]+s*r1)},${n(a[1]-c*r1)}z`}

/* ---------- back of the room ---------- */
function room(){
 sh('M-300,-200H2220V1280H-300z','#232b4d',[['M560,-100H1360L1500,900H420z','#3a3f63',90,.8],['M0,0H260V1080H0z','#141a35',90],['M0,-60H1920V40H0z','#141a35',60]]);
 for(let x=20;x<1180;x+=92)ln(`M${x},0V900`,2,'#141a35',.35);
}
function windowNight(){const x=1190,y=70,w=520,h=470;
 sh(rr(x-26,y-26,w+52,h+52,6),'#4a2f3a',[[rr(x-26,y+h,w+52,40),'#2a1c30',14],[rr(x-30,y-30,24,h+60),'#8a5140',8]]);
 let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1a2f55"/>`;const r=rng(5);
 for(const[bx,by,bw,c]of[[1180,240,130,'#152446'],[1300,150,110,'#1b2d55'],[1405,280,120,'#13203f'],[1515,190,100,'#1a2a50'],[1610,260,120,'#142142']]){s+=`<rect x="${bx}" y="${by}" width="${bw}" height="400" fill="${c}"/>`;for(let j=by+18;j<520;j+=30)for(let i=bx+12;i<bx+bw-14;i+=24)if(r()>.58)s+=`<rect x="${i}" y="${j}" width="11" height="15" fill="${r()>.3?'#ffc468':'#8fd0e0'}" opacity="${n(.45+.5*r())}"/>`}
 sh(rr(x,y,w,h,3),'#1a2f55',[],s);
 // neon sign outside, read from behind
 grp(`transform="translate(1588 214) scale(-1 1)" style="mix-blend-mode:screen"`,()=>{for(const[b,o,c]of[[26,.9*neon(),'#ff2f5e'],[8,.9*neon(),'#ff4a6e'],[0,.3+.7*neon(),'#ffc2c4']])P(`<text x="0" y="0" font-family="Futura" font-weight="500" font-size="78" letter-spacing="3" text-anchor="middle" fill="none" stroke="${c}" stroke-width="${b?7:3.2}" opacity="${o}" style="filter:blur(${b}px)">Radio</text>`)});
 // rain on the glass
 let d='',e='';for(let i=0;i<150;i++){const l=6+r()*26,b=y+(r()*h+T*(380+l*14))%h,a=x+r()*w;d+=`M${n(a)},${n(b)}l${n(-l*.22)},${n(l)}`;const q=[r(),r(),r()];if(i%3==0)e+=el(+n(x+q[0]*w),+n(y+(q[1]*h+T*9*q[2])%h),+n(1.5+q[2]*2.6))}ln(d,1.8,'#a8c8ea',.45);P(`<path d="${e}" fill="#e2efff" opacity=".6"/>`);
 P(`<path d="${rr(x+w/2-7,y,14,h)}${rr(x,y+214,w,12)}" fill="#4a2f3a"/><path d="${rr(x+w/2-7,y,4,h)}${rr(x,y+214,w,4)}" fill="#a35d49"/>`);
}
const neon=()=>{const q=(T*1.7)%7;return (q>5.2&&q<5.3)||(q>5.42&&q<5.5)?.25:.92+.08*Math.sin(T*50)};
const PARTS=['CHIP','MEMORY','SCREEN','TOUCH','CAMERA','RADIO','BATTERY'];
function valve(x,b,on){// one glass valve per missing part, dark until it exists
 sh(rr(x-25,b-28,50,28,5),'#5b3a35',[[rr(x+4,b-30,30,34),'#a8654a',8]]);
 const g=`M${x-23},${b-26}V${b-84}C${x-27},${b-122} ${x-8},${b-126} ${x},${b-136}C${x+8},${b-126} ${x+27},${b-122} ${x+23},${b-84}V${b-26}z`;
 P(`<path d="${g}" fill="#7f93b8" opacity=".34"/><path d="${rr(x-11,b-84,22,44,3)}" fill="#171c33"/>`);ln(`M${x-11},${b-40}v14M${x+11},${b-40}v14M${x},${b-84}v-22`,2.5,'#171c33');
 ln(`M${x+15},${b-104}q5,20 3,62`,4,'#ffd9a0',.75);ln(`M${x-16},${b-100}q-3,18 -2,40`,2.5,'#c7dcf5',.5);
 if(on){soft(el(x,b-66,44,60),'#ff8a2b',16,.9);P(`<path d="${rr(x-7,b-80,14,36,3)}" fill="#ffe3a0"/>`)}
}
function valves(done){for(const[y,from,to]of[[196,0,4],[410,4,7]]){const w=(to-from)*99+22;sh(rr(28,y,w,20,3),'#6d4238',[[rr(w-120,y-6,200,30),'#b06c48',22],[rr(20,y+12,w+20,14),'#3a2333',6]]);
 for(let i=from;i<to;i++){const x=88+(i-from)*99,p=PARTS[i];valve(x,y,i<done);sh(rr(x-44,y+25,88,28,2),'#d8bf95',[[rr(x-50,y+20,34,38),'#8f7a70',14,.5]]);tx(x,y+45,p,15,'#2b1c33',{ls:.4})}
 soft(rr(28,y+22,w,50),'#0d1230',16,.35,'multiply')}}
function radiosBack(){const y=520;sh(rr(-10,y,420,20),'#5a3835',[[rr(-10,y+10,420,14),'#2c1c30',6]]);
 const body=(d,c,l)=>sh(d,c,[[d.replace(/^M/,'M'),c,1],l]);
 sh('M40,520V420C40,350 150,350 150,420V520z','#7c4736',[['M110,340h60v190h-60z','#b86f47',16],['M30,340h30v190h-30z','#3f2534',14]]);P(`<path d="${el(95,425,30)}" fill="#33203a"/>`);for(const q of[-14,0,14])ln(`M${95+q},400v52`,4,'#a7643f');
 sh(rr(180,420,190,100,14),'#4f7f82',[[rr(320,410,70,120),'#8fbfae',18],[rr(170,480,210,50),'#28435a',16]]);P(`<path d="${rr(196,438,84,64,6)}" fill="#22344c"/>`);for(let i=0;i<5;i++)ln(`M204,${448+i*11}h68`,2.5,'#6c9a97');sh(el(325,468,28),'#e4c78f',[[el(312,480,22),'#a07b62',10]]);ln('M325,468l14,-14',4,'#c33f3b')}
function calendar(){sh(rr(858,40,170,150,4),'#e8d2a6',[[rr(850,120,190,90),'#b28d78',26,.75]]);sh(rr(858,40,170,40,4),'#c2413a',[[rr(850,60,80,30),'#7c2738',14]]);tx(943,68,'MARCH',22,'#f6e3bd',{ls:3});tx(943,146,'1950',58,'#2d2140',{f:'Futura',w:800});let d='';for(let j=0;j<2;j++)for(let i=0;i<9;i++)d+=rr(876+i*15.6,160+j*12,8,6,1);P(`<path d="${d}" fill="#6a4d58" opacity=".6"/>`)}

/* ---------- Ada ---------- */
function ada(A){A={hx:0,hy:0,hr:0,lx:0,ly:0,blink:0,brow:0,mouth:0,...A};
 const sk='#e3a57e',lit='#ffd9a3',mid='#c57a63',dk='#874659';
 // shoulders and shirt
 sh('M250,1000C250,790 330,690 470,662L610,640C700,660 770,720 800,840L820,1000z','#2f6f74',[['M230,640H420C380,780 360,900 380,1010H230z','#173a55',38],['M640,640C760,680 800,780 830,1000H740C730,860 700,740 640,700z','#7fc0a0',22]]);
 // neck
 sh('M538,470L636,500C630,570 634,620 652,668Q590,730 512,672C534,620 542,560 538,470z',sk,[['M500,460H660V566Q590,580 548,700H500z','#a85a5c',16],['M622,590h40v110h-40z',lit,10]]);
 sh('M470,650L508,664Q580,742 652,664L686,676L640,790L575,732L500,800L440,690z','#3f8a86',[['M430,640L520,700L500,810L420,700z','#1f4d60',14],['M640,690L690,670L650,800z','#a9dcb4',12]]);
 // apron
 sh('M430,860L500,800Q575,812 648,792L740,850L770,1010H400z','#8a4b36',[['M390,800H520L500,1010H390z','#4c2739',26],['M640,780L790,850V1010H730z','#d98a50',18]]);
 ln('M500,805L470,672',17,'#6a3834');ln('M648,796L668,676',17,'#c57a48');
 grp('transform="translate('+n(585+A.hx)+' '+n(400+A.hy)+') rotate('+n(9+A.hr)+')"',()=>{
  // hair, back mass and bun
  sh('M-128,40C-165,-60 -130,-185 0,-196C110,-200 140,-130 128,-60L60,-40L-60,110C-90,110 -118,80 -128,40z','#a3432f',[['M-180,-120C-120,-40 -110,60 -60,130H-180z','#4b1d3c',24],['M20,-210C100,-200 140,-140 130,-60L80,-90z','#f08a45',16]]);
  sh('M-92,-160C-150,-190 -140,-280 -62,-284C10,-288 40,-230 14,-186C-10,-150 -60,-146 -92,-160z','#a3432f',[['M-150,-280C-100,-240 -110,-190 -60,-150H-150z','#4b1d3c',18],['M-30,-290C40,-270 40,-210 10,-180z','#f08a45',14]]);
  ln('M-108,-228Q-60,-262 -16,-236M-100,-200Q-56,-232 -4,-206',4,'#6a2437',.8);
  P('<g transform="rotate(-24 -40 -210)">');sh('M-150,-216h196v14h-196z','#f0b63c',[['M-150,-208h200v10h-200z','#b56a2c',4]]);P('<path d="M46,-216l24,7l-24,7z" fill="#f3d9ae"/><path d="M62,-211l8,2l-8,2z" fill="#2b2038"/><rect x="-164" y="-216" width="16" height="14" fill="#d95d5d"/></g>');
  // ear
  sh('M-84,-22C-120,-40 -132,0 -116,28C-106,48 -84,48 -76,30z',mid,[['M-130,-30H-108V50H-130z',dk,8]]);ln('M-106,-8q14,4 14,24',4,dk);
  // face
  const f='M-88,-70C-92,-150 -30,-168 30,-164C88,-160 108,-120 106,-62C116,-36 116,-6 108,20C104,58 92,96 66,128C48,150 22,158 0,146C-34,128 -62,92 -76,46C-86,14 -88,-30 -88,-70z';
  sh(f,sk,[['M-110,-170H-50C-66,-40 -40,60 10,170H-110z',dk,26],['M-70,60C-20,120 20,140 70,124L40,170H-90z',mid,16],['M70,-150C130,-80 120,20 70,120C96,40 92,-40 70,-150z',lit,12],[el(74,34,26,22),'#ee7f63',12,.55]]);
  // nose
  sh('M58,-34C74,-8 104,24 104,40C102,56 74,60 52,48C46,30 52,0 58,-34z','#f0b88b',[['M50,30Q74,64 108,46V70H46z',mid,7],['M78,-10L112,40L92,30z',lit,6]]);
  P(`<ellipse cx="72" cy="50" rx="7" ry="3.5" fill="${dk}"/>`);
  // far eye, half shut
  sh('M74,-26Q90,-42 106,-26Q104,-6 90,-4Q76,-8 74,-26z','#fff3dc');P(`<ellipse cx="${n(94+A.lx*.5)}" cy="${n(-17+A.ly*.4)}" rx="8" ry="10" fill="#2b2038"/>`);if(A.blink>.5)sh('M72,-28Q90,-44 108,-28Q106,-4 90,-2Q74,-6 72,-28z','#d58f70');sh('M70,-24Q90,-50 110,-26L108,-18Q92,-26 72,-16z','#d58f70');ln(A.blink>.5?'M73,-13Q90,-2 107,-14':'M72,-17Q90,-27 108,-19',4,'#4b1d3c');
  ln(`M66,${n(-62+A.brow*.3)}Q88,${n(-72+A.brow*.3)} 108,${n(-56+A.brow*.3)}`,11,'#7d2f2f');
  // near brow, raised over the loupe
  ln(`M-46,${n(-94+A.brow)}Q-8,${n(-122+A.brow*1.5)} 36,${n(-98+A.brow)}`,13,'#7d2f2f');
  // mouth, pushed to one side
  if(A.mouth>.06){const m=A.mouth*17;sh(`M24,92Q46,${n(84-m*.25)} 70,88Q76,${n(92+m)} 52,${n(96+m*1.3)}Q26,${n(98+m)} 24,92z`,'#6b1f33',[[el(48,98+m*1.2,14,6),'#d9606a',3]]);ln(`M24,92Q46,${n(84-m*.25)} 70,88`,5,'#a13a44')}else sh('M22,94Q44,82 72,86Q78,92 71,97Q48,96 28,105Q18,100 22,94z','#a13a44');ln('M34,117Q48,121 62,113',4,mid);ln('M14,92q-5,6 0,13',4,mid);
  // freckles
  for(const[a,b]of[[18,42],[30,52],[8,54],[24,64],[96,22]])P(`<circle cx="${a}" cy="${b}" r="2.8" fill="${mid}"/>`);
  // hair front sweep
  sh('M-98,-24C-120,-130 -60,-200 30,-190C96,-186 128,-140 112,-88C92,-130 50,-140 10,-128C-40,-116 -66,-86 -72,-40C-76,-10 -92,0 -98,-24z','#b84d31',[['M-130,-150C-90,-110 -90,-40 -70,0H-130z','#5a2340',18],['M20,-200C100,-190 130,-140 112,-84C90,-140 60,-150 10,-160z','#ff9d52',12]]);
  ln('M-70,-110Q-40,-164 30,-164M-84,-70Q-70,-130 -10,-150',4,'#7d2f33',.7);
  // head strap + loupe with an enormous magnified eye
  ln('M-90,-52L-52,-40',12,'#2b2038');
  sh(el(-2,-18,58),'#2b2038',[['M10,-90C80,-60 80,30 20,50C50,20 50,-50 10,-90z','#8f86a8',6]]);
  sh(el(-2,-18,46),'#fff3dc',[['M-60,-70H60V-40Q0,-60 -60,-30z','#c9a99a',10]]);
  P(`<clipPath id="lens${++uid}"><path d="${el(-2,-18,46)}"/></clipPath><g clip-path="url(#lens${uid})"><g transform="translate(${n(A.lx*1.4)} ${n(A.ly)})">`);
  sh(el(12,-10,27),'#3f9a86',[[el(20,2,18),'#a6e0b0',7],[el(4,-26,24,14),'#1d4d5c',7]]);P(`<circle cx="13" cy="-9" r="13" fill="#17122a"/><circle cx="3" cy="-20" r="7" fill="#fff"/><circle cx="22" cy="2" r="3.5" fill="#fff"/></g>`);if(A.blink>.02){const y=-64+A.blink*92;P(`<path d="M-60,-80H60V${n(y-14)}Q0,${n(y+12)} -60,${n(y-14)}z" fill="#d58f70"/>`);ln(`M-50,${n(y-12)}Q0,${n(y+12)} 48,${n(y-12)}`,6,'#4b1d3c')}P('</g>');
  P('<path d="M-36,-46q14,-18 36,-16l-40,56q-8,-20 4,-40z" fill="#fff" opacity=".28"/>');
 });
}
function handA(){// Ada's arm on the bench with the screwdriver
 const sk='#e9ab82',lit='#ffd9a3',mid='#c57a63',dk='#874659';
 sh('M300,820C330,760 420,760 470,800L640,872L620,950L420,960C330,950 280,900 300,820z','#2f6f74',[['M280,880L640,930V980H280z','#173a55',22],['M400,770L650,868L640,890L420,800z','#8fd0a8',12]]);
 sh('M600,852L664,872L648,948L592,944z','#4b9a90',[['M590,915H670V960H590z','#1f4d60',10],['M610,850l60,18v14z','#c5ecbd',7]]);
 sh('M646,878C690,868 724,866 752,880L748,934C716,946 680,946 640,938z',sk,[['M640,915H760V950H640z',dk,10],['M650,870L756,872V888H650z',lit,7]]);
 // screwdriver: tip just above the phone
 P('<g transform="translate(792 884) rotate(-7)">');sh(rr(-64,-15,104,30,13),'#d8402f',[[rr(-64,2,110,20),'#7f2038',6],[rr(-60,-16,100,9),'#ff9a68',4]]);for(const q of[-7,1,9])ln(`M-50,${q}h70`,2.4,'#8c2536',.7);sh('M40,-8h12l4,3h76l8,-3v14l-8,-2h-76l-4,3h-12z','#b8c4d2',[['M36,1h110v10h-110z','#5b6685',4],['M50,-7h90v5h-90z','#fff',2]]);P('</g>');
 for(const[a,b,r]of[[[738,872],[786,860],16],[[744,892],[798,884],16],[[742,912],[794,908],15],[[736,930],[780,928],14]]){sh(cap(a,b,r+1,r-1),sk,[[cap([a[0],a[1]+r],[b[0],b[1]+r],8),mid,5],[cap([a[0],a[1]-r],[b[0]+4,b[1]-r],5),lit,4]])}
}
// bent sleeve: outline of a thick quadratic curve, w1 at the shoulder to w2 at the wrist
function sleeveD(a,b,c,w1,w2,off=0,k=1){const L=[],R=[];for(let i=0;i<=22;i++){const t=i/22,u=1-t,x=u*u*a[0]+2*u*t*b[0]+t*t*c[0],y=u*u*a[1]+2*u*t*b[1]+t*t*c[1],dx=u*(b[0]-a[0])+t*(c[0]-b[0]),dy=u*(b[1]-a[1])+t*(c[1]-b[1]),l=Math.hypot(dx,dy),w=(w1+(w2-w1)*t)/2,px=-dy/l,py=dx/l;L.push(n(x+px*w*(off+k))+','+n(y+py*w*(off+k)));R.unshift(n(x+px*w*(off-k))+','+n(y+py*w*(off-k)))}return 'M'+L.join('L')+'L'+R.join('L')+'z'}
/* ---------- the traveller ---------- */
function hero(M){M={hx:0,hy:0,hr:0,lx:0,ly:0,blink:0,brow:0,mouth:1,sweat:1,towel:0,body:0,...M};const sk='#cf9163',lit='#ffd296',mid='#a8664c',dk='#69384a';if(!M.headOnly){
 // puffer jacket: quilted rows
 const J='M1068,1010C1070,860 1090,730 1190,680L1290,640L1420,650C1540,680 1600,780 1620,1010z';
 sh(J,'#2f55e0',[['M1480,640H1640V1010H1500C1540,880 1530,760 1480,640z','#1b2585',40],['M1050,1010C1060,840 1100,720 1200,670L1180,1010z','#6fa6ff',30],['M1575,760C1600,830 1612,900 1616,1010H1640V740z','#ff5a7a',9,.9]],
  [716,776,838,902,966].map((y,i)=>`<path d="M1040,${y+18}Q1340,${y+62-i*6} 1650,${y+8}" fill="none" stroke="#182077" stroke-width="7" opacity=".75"/><path d="M1040,${y+28}Q1340,${y+72-i*6} 1650,${y+18}" fill="none" stroke="#8dbaff" stroke-width="5" opacity=".5"/>`).join(''));
 ln('M1322,700V1010',9,'#182077');ln('M1314,700V1010',3,'#a8caff',.8);
 // neck, orange hoodie collar
 sh('M1274,500L1392,500C1386,570 1392,630 1412,676Q1330,730 1244,676C1268,630 1276,570 1274,500z',sk,[['M1250,530H1400V590Q1330,610 1250,585z',dk,14],['M1340,560H1410V720H1340z',dk,18],['M1254,600h26v90h-26z',lit,9]]);
 sh('M1196,682C1210,640 1244,632 1262,636Q1326,706 1392,632C1420,632 1450,650 1456,692Q1400,760 1322,764Q1240,752 1196,682z','#f0712c',[['M1370,620H1470V780H1370z','#8f2c3c',20],['M1190,640H1260V740H1190z','#ffc061',16]]);
 ln('M1282,722q-6,40 2,74M1362,724q8,36 2,66',7,'#ffe9c8');
 }grp(M.headOnly?'':'transform="translate('+n(1322+M.hx)+' '+n(412+M.hy)+') rotate('+n(-4+M.hr)+')"',()=>{
  // hair behind the head
  sh('M-112,-60C-140,-140 -112,-214 -54,-234C20,-262 120,-226 136,-146C144,-96 128,-44 112,-6L88,-40L-92,-60z','#1e1b36',[['M118,-206C160,-140 140,-60 116,-2L111,-10C126,-70 134,-130 104,-196z','#ff5a7a',4,.8]]);
  // ear
  sh('M92,-20C128,-40 142,0 126,30C116,50 94,50 84,32z',mid,[['M118,-30H146V50H118z','#ff5a7a',7,.6]]);ln('M114,-8q-14,4 -14,26',4,dk);
  // face
  sh('M106,-70C112,-150 40,-156 -24,-154C-92,-150 -116,-110 -112,-56C-118,-20 -116,20 -108,46C-98,100 -58,146 -6,148C50,148 88,112 100,56C108,20 106,-30 106,-70z',sk,[['M50,-160H130V160H0C70,100 80,0 50,-160z',dk,28],['M-100,70C-50,130 20,140 80,90L70,170H-100z',mid,14],['M-120,-120C-80,-90 -92,60 -40,140H-130z',lit,18],[el(-74,40,24,20),'#f0764e',12,.55]]);
  // nose
  sh('M-54,-6C-66,10 -92,22 -96,39C-96,57 -64,62 -44,50C-38,34 -46,10 -54,-6z','#dca072',[['M-104,44Q-70,68 -42,48V74H-104z',mid,6],['M-70,6L-104,36L-84,38z','#ffe0ae',6]]);
  P(`<ellipse cx="-70" cy="54" rx="7" ry="3.5" fill="${dk}"/>`);
  // wide eyes, looking down at the phone
  for(const[x,rx]of[[-88,20],[4,31]]){const k=1-M.blink;if(k>.12){P(`<g transform="translate(0 ${n(-22*M.blink)}) scale(1 ${n(k)})">`);sh(`M${x-rx},-30C${x-rx*.7},-64 ${x+rx*.6},-66 ${x+rx+3},-34C${x+rx*.7},-6 ${x-rx*.6},-4 ${x-rx},-30z`,'#fff6e2',[[rr(x-rx-6,-72,2*rx+12,20),'#c9a49a',7]]);const ix=x-rx*.32+M.lx*rx/31;P(`<ellipse cx="${n(ix)}" cy="${n(-25+M.ly)}" rx="${rx*.46}" ry="14.5" fill="#2a1730"/><circle cx="${n(ix-4)}" cy="${n(-32+M.ly)}" r="4.4" fill="#fff"/>`);ln(`M${x-rx-1},-32C${x-rx*.7},-66 ${x+rx*.6},-68 ${x+rx+7},-34`,6,'#2a1730');P('</g>')}else ln(`M${x-rx-1},-24Q${x},-8 ${x+rx+5},-26`,6,'#2a1730')}
  if(M.mouth>.1)P(`<g transform="translate(0 ${n(88*(1-(.25+.75*M.mouth)))}) scale(1 ${n(.25+.75*M.mouth)})">`);if(M.mouth>.1){
  sh('M-66,88C-52,78 -40,84 -30,82C-14,78 0,82 4,92C4,112 -12,122 -32,122C-52,122 -68,108 -66,88z','#5a1f33',[[el(-30,120,24,11),'#d9606a',4]],'<path d="M-55,85Q-30,79 -5,86Q-6,95 -14,95Q-30,92 -46,95Q-54,95 -55,85z" fill="#fff1dc"/>');
  ln('M-70,84q-4,4 -3,10M8,84q5,4 3,11',4,dk,.8);
  P('</g>');ln('M-46,134q16,5 32,0',4,mid)}else{ln('M-62,96Q-34,'+(M.smile?112:88)+' 0,92',7,'#8a3b45');ln('M-42,116q14,4 26,0',4,mid)}
  // fringe: thick loose locks swept to one side, ends broken up
  sh('M-116,-56C-128,-84 -134,-112 -126,-140L-142,-146C-128,-160 -122,-176 -108,-192L-120,-206C-98,-208 -84,-222 -62,-232L-62,-250C-38,-240 -14,-250 10,-250L20,-266C34,-250 62,-246 80,-232L100,-236C104,-218 122,-200 126,-178C134,-142 124,-92 106,-28C100,-52 100,-80 86,-106C80,-118 72,-126 62,-134C64,-118 56,-106 42,-98C46,-114 44,-126 36,-136C22,-112 0,-98 -28,-94C-16,-108 -12,-122 -16,-134C-36,-112 -62,-100 -86,-94C-78,-106 -74,-116 -76,-126C-96,-106 -110,-84 -116,-56z','#262342',[['M-140,-150C-110,-210 -60,-240 0,-244C-50,-210 -92,-170 -112,-90z','#8a7596',13,.8],['M70,-250H150V-20H98C108,-100 104,-160 70,-210z','#12102a',18]]);
  for(const q of['M4,-228C-40,-212 -78,-176 -94,-128','M24,-232C2,-206 -20,-172 -32,-130','M48,-226C44,-196 38,-168 36,-144','M74,-214C84,-184 82,-160 74,-138','M-40,-222C-74,-204 -100,-180 -112,-150'])ln(q,4,'#57517c',.75);
  ln(`M-22,${n(-82+M.brow)}Q10,${n(-104+M.brow*1.4)} 44,${n(-82+M.brow)}`,11,'#1c1830');ln(`M-108,${n(-80+M.brow)}Q-92,${n(-96+M.brow*1.4)} -68,${n(-84+M.brow)}`,10,'#1c1830');
  // one drop of sweat
  if(M.sweat>0)grp(`transform="translate(0 ${n((M.sweat-1)*26)})"`,()=>sh('M84,-66q-20,30 0,40q20,-10 0,-40z','#bfe6ff',[[el(78,-34,6),'#fff',3]]));if(M.towel)towelOn();
 });
}
function palm(x,y,flip,rot){// open hand, palm up
 const sk='#d69a6b',lit='#ffdba6',mid='#a8664c';
 grp(`transform="translate(${x} ${y}) scale(${flip} 1) rotate(${rot})"`,()=>{
  for(const[b,r]of[[[-72,-58],12],[[-88,-30],12.5],[[-86,0],12.5],[[-70,24],11]])sh(cap([-18,b[1]*.42],b,r+4,r),sk,[[cap([-18,b[1]*.42+15],[b[0],b[1]+r],6),mid,5],[cap([-20,b[1]*.42-14],[b[0],b[1]-r],5),lit,4]]);
  sh('M-34,-34C-10,-48 26,-34 40,-8L46,30C26,48 -10,42 -30,24C-42,6 -44,-20 -34,-34z',sk,[['M-40,10Q0,40 50,14V60H-40z',mid,9],['M-44,-44H20V-20H-44z',lit,9]]);
  sh(cap([6,-26],[-8,-82],16,11),'#dda274',[[cap([-10,-26],[-20,-82],6),lit,4],[cap([20,-26],[4,-80],6),mid,5]]);ln('M-22,-6q20,6 34,26',3.5,mid,.8);
 })}
function armsH(){
 // two tapered padded sections per arm; the forearm sits in front of the upper arm
 const pad=(a,b,r1,r2,passes,seams)=>sh(cap(a,b,r1,r2),'#3560e8',passes,seams.map(q=>`<path d="${q}" fill="none" stroke="#182077" stroke-width="7" stroke-linecap="round" opacity=".7"/>`).join(''));
 pad([1176,770],[1184,872],62,60,[[rr(1196,700,70,250),'#1b2585',18],[rr(1108,700,24,130),'#7fb0ff',12]],['M1108,790q70,34 144,0']);
 pad([1180,882],[1064,772],58,46,[[cap([1160,950],[1010,810],22),'#1b2585',14],[cap([1210,840],[1086,722],14),'#a4ccff',10]],['M1080,884q56,-14 84,-84','M1034,832q46,-16 72,-74']);
 palm(1040,706,1,14);sh('M1012,764L1092,712L1120,752L1038,806z','#f0712c',[['M1030,800L1124,740V816z','#8f2c3c',8],['M1008,764L1094,708L1098,722L1016,776z','#ffb968',5]]);
 pad([1530,776],[1532,872],62,60,[[rr(1456,700,46,250),'#1b2585',16],[el(1530,740,40,30),'#6f9dff',14]],['M1462,794q70,34 144,0']);
 pad([1536,882],[1660,778],58,46,[[cap([1556,948],[1706,822],22),'#1b2585',14],[cap([1512,836],[1634,728],14),'#8dbaff',10]],['M1636,888q-56,-14 -86,-82','M1690,834q-46,-16 -72,-72']);
 palm(1700,716,-1,14);sh('M1614,762L1644,718L1736,764L1720,810z','#f0712c',[['M1680,730h70v90h-70z','#8f2c3c',10]]);
}
/* ---------- bench ---------- */
function bench(){
 sh('M-300,850H2220V1280H-300z','#7a4436',[['M0,840H330L420,1090H0z','#2c1a35',60],['M1560,840H1920V1090H1480z','#2c1a35',60],[el(950,920,520,95),'#e39a55',46],[el(950,915,270,50),'#ffd98d',30]]);
 const r=rng(11);for(let i=0;i<26;i++){const x=r()*1800,y=862+r()*200,l=80+r()*240;ln(`M${n(x)},${n(y)}q${n(l/2)},${n(-4+r()*8)} ${n(l)},0`,2+r()*2,'#4b2536',.3)}
}
function phone(){// lying flat in the pool of light
 soft('M812,950L1150,950L1130,985L800,985z','#2c1030',10,.8,'multiply');
 sh('M700,900L1200,900L1248,1010L652,1010z','#2f6a5e',[['M650,960H1250V1020H650z','#1b3f4c',18],[el(950,915,200,30),'#8fc79a',22]]);
 let g='';for(let i=0;i<13;i++){const t=i/12;g+=`M${n(708+484*t)},904L${n(664+572*t)},1006`}for(const y of[922,944,972])g+=`M${n(700-(y-900)*.43)},${y}H${n(1200+(y-900)*.43)}`;ln(g,1.8,'#a5d6ad',.28);
 sh('M852,912Q858,906 870,906L1086,906Q1100,906 1104,914L1130,968Q1134,984 1116,984L832,984Q814,984 818,968z','#aeb8d6',[['M800,960H1140V990H800z','#5a628f',8]]);
 sh('M860,914Q864,910 872,910L1084,910Q1094,910 1098,917L1121,963Q1124,974 1112,974L838,974Q824,974 828,963z','#0c1024',[['M930,905H1010L1040,980H880z','#33406e',22]]);
 P('<path d="M925,911L990,911L960,973L880,973z" fill="#fff0c4" opacity=".2"/><path d="M1006,911L1022,911L1004,973L984,973z" fill="#fff0c4" opacity=".16"/><ellipse cx="979" cy="917" rx="8" ry="2.6" fill="#2c3868"/>');
 ln('M872,908H1084',2.5,'#fff');
}
function drawers(){// little chest: the bottom drawer is the only one with a lock
 const x=1698,y=610,w=230;sh(rr(x,y,w,300,6),'#6e3d35',[[rr(x+90,y-10,160,320),'#2f1b34',40],[rr(x-6,y-6,20,320),'#c97b4c',7]]);
 for(let i=0;i<3;i++){const h=i==2?100:82,yy=y+14+i*90;P(`<rect x="${x+14}" y="${yy}" width="190" height="${h-4}" fill="#2b1730"/>`);sh(rr(x+16,yy+2,186,h-10,4),i==2?'#94533b':'#7f4638',[[rr(x+100,yy,110,h),'#40233a',26],[rr(x+14,yy,70,8),'#e39a5e',5]]);
  if(i<2){sh(el(x+90,yy+38,10),'#d9a860',[[el(x+96,yy+44,8),'#6e4040',4]])}
  else{sh(rr(x+64,yy+20,52,56,8),'#f0b840',[[rr(x+90,yy+20,34,60),'#93512f',10],[rr(x+62,yy+18,30,10),'#fff0b4',5]]);P(`<path d="${el(x+90,yy+42,7)}M${x+86.5},${yy+44}h7l4,18h-15z" fill="#2b1730"/>`)}}
}
function lamp(){P(`<g transform="rotate(${n(.35*Math.sin(T*.9))} 1120 -20)">`);// jointed lamp coming down from above
 ln('M1120,-20L1062,150L966,300',15,'#1c2140');ln('M1115,-20L1057,148L962,298',4.5,'#7d86b5',.8);sh(el(1062,150,19),'#2b3158',[[el(1056,144,9),'#9fa9d6',5]]);
 sh('M930,292H996L1008,330C1052,350 1078,396 1084,440H842C848,396 874,350 918,330z','#b8362f',[['M1000,280H1100V450H1020C1040,390 1030,350 1000,330z','#5d1836',22],['M840,446C850,390 880,350 925,335L900,446z','#ff8a5c',12]]);
 P('<ellipse cx="963" cy="440" rx="121" ry="17" fill="#fff3c2"/></g>');
}
function beam(){P(`<path d="M850,444H1076L1300,900H626z" fill="url(#beam)" style="mix-blend-mode:screen;filter:blur(9px)"/>`)}
function pool(){soft(el(955,930,360,60),'#ffb95a',50,.38)}
function light(){
 soft(el(963,446,150,40),'#ffd27a',30,.9);
 const r=rng(21);let d='';for(let i=0;i<60;i++){const y=470+(r()*430+T*9)%430,k=(y-444)/516;d+=el(+n(963+(r()-.5)*(230+500*k)+10*Math.sin(T*.6+i)),+n(y),+n(1+r()*2))}P(`<path d="${d}" fill="#ffe9b5" opacity=".65"/>`)}
function foreground(){
 grp('style="filter:blur(7px)"',()=>{
  P('<path d="M60,1100V880C40,790 90,770 120,742C150,770 200,790 180,880V1100z" fill="#5b4a6a" opacity=".75"/><path d="M88,1100V860h64v240z" fill="#1c1530"/>');P('<path d="M104,1000V880h32v120z" fill="#ff9a3c"/>');ln('M166,840q12,90 4,240',9,'#ffd08a',.8);
  P('<path d="M250,1100V950C240,900 262,884 280,868C298,884 320,900 310,950V1100z" fill="#4a3d60" opacity=".85"/><path d="M270,1060V950h20v110z" fill="#ff8a30"/>');});
 soft(el(120,940,110,150),'#ff7a22',40,.75);soft(el(280,1000,60,90),'#ff7a22',26,.6)}
