/* The sign person: a flat figure cut from a road sign. Uses film.js helpers and face() from simple.js. */
const W0='#fff3da',WD='#d9b79a',TE='#2f7f86';
const Q=(a,b,c)=>`M${n(a[0])},${n(a[1])}Q${n(b[0])},${n(b[1])} ${n(c[0])},${n(c[1])}`;
const SP={
 stand:{h:[0,-455],r:0,la:[[-46,-338],[-92,-270],[-78,-186]],ra:[[46,-338],[92,-270],[78,-186]],ll:[[-31,-190],[-33,-100],[-36,-18]],rl:[[31,-190],[33,-100],[36,-18]]},
 wave:{h:[0,-455],r:4,la:[[-46,-338],[-92,-270],[-78,-186]],ra:[[46,-332],[118,-352],[136,-452]],ll:[[-31,-190],[-33,-100],[-38,-18]],rl:[[31,-190],[33,-100],[42,-18]]},
 cold:{h:[0,-446],r:-4,la:[[-46,-334],[-104,-236],[22,-262]],ra:[[46,-334],[104,-226],[-22,-290]],ll:[[-24,-190],[-14,-100],[-24,-18]],rl:[[24,-190],[14,-100],[24,-18]]},
 float:{h:[6,-452],r:8,la:[[-46,-332],[-112,-338],[-142,-262]],ra:[[46,-332],[112,-352],[150,-410]],ll:[[-31,-190],[-70,-130],[-58,-52]],rl:[[31,-190],[82,-150],[104,-70]]},
 fall:{h:[0,-450],r:-6,la:[[-46,-336],[-120,-372],[-128,-470]],ra:[[46,-336],[120,-372],[132,-466]],ll:[[-31,-190],[-78,-140],[-50,-58]],rl:[[31,-190],[60,-120],[116,-78]]},
 hold:{h:[0,-448],r:0,la:[[-46,-334],[-134,-404],[-96,-520]],ra:[[46,-334],[134,-404],[96,-520]],ll:[[-31,-190],[-66,-110],[-50,-18]],rl:[[31,-190],[66,-110],[50,-18]]},
 apart:{h:[0,-545],r:-7,la:[[-112,-352],[-164,-296],[-172,-206]],ra:[[112,-352],[164,-296],[172,-206]],ll:[[-52,-128],[-58,-56],[-64,18]],rl:[[52,-128],[58,-56],[64,18]],apart:1}};
function sp(p,f={},o={}){const k=SP[p],b=o.base||W0,s=o.side||TE,d=o.dk||WD,off=o.off??10,y0=k.dy||0,T0=`M-57,${-332+y0}Q-57,${-358+y0} -33,${-358+y0}H33Q57,${-358+y0} 57,${-332+y0}V${-178+y0}H-57z`;
 const flat=o.flat,limb=(a,w)=>{P(`<g transform="translate(${off} ${off})">`);ln(Q(...a),w,s);P('</g>');ln(Q(...a),w,b)};
 if(k.apart)for(const[a,c]of[[[0,-362],[0,-450]],[[-62,-338],k.la[0]],[[62,-338],k.ra[0]],[[-34,-176],k.ll[0]],[[34,-176],k.rl[0]]])P(`<path d="M${a}L${c}" stroke="#fff3d8" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>`);
 if(!o.armsFront)limb(k.la,38);
 // body and legs read as one cut-out: every edge first, then every face
 P(`<g transform="translate(${off} ${off})">`);ln(Q(...k.ll),52,s);ln(Q(...k.rl),52,s);P(`<path d="${T0}" fill="${s}"/></g>`);
 ln(Q(...k.ll),52,b);ln(Q(...k.rl),52,b);flat?P(`<path d="${T0}" fill="${b}"/>`):sh(T0,b,[[`M36,${-350+y0}H80V${-262+y0}L52,${-226+y0}z`,d,16,.7]]);
 grp(`transform="translate(${k.h[0]} ${k.h[1]}) rotate(${k.r})"`,()=>{P(`<circle cx="${off}" cy="${off}" r="76" fill="${s}"/>`);flat?P(`<circle r="76" fill="${b}"/>`):sh(el(0,0,76),b,[[el(64,38,48,70),d,22,.7]]);if(!o.noface)face({look:[5,2],...f},1)});
 if(o.armsFront)limb(k.la,38);limb(k.ra,38)}
const EX=[{smile:1},{brow:1,look:[8,-6]},{wide:1,mouth:1.1},{look:[-10,8]},{brow:1,look:[-14,2],smile:1},{wide:1,mouth:.3,look:[0,-10]}];
function sheet(){ZF=.9;sh('M-20,-20H2620V1820H-20z','#efe0c4');
 const tile=(x,y,w,h,c,fn,id)=>{sh(rr(x,y,w,h,44),c[0],[[el(x+w/2,y+h*.45,w*.42,h*.34),c[1],Math.min(w,h)*.14,.9]]);P(`<clipPath id="${id}"><path d="${rr(x,y,w,h,44)}"/></clipPath><g clip-path="url(#${id})">`);grp(`transform="translate(${x} ${y})"`,fn);P('</g>')};
 // hero: he has stepped off his own sign, leaving a hole
 tile(30,30,800,1740,['#e2703f','#ffb163'],()=>{
  grp('transform="translate(44 96) scale(.86)"',()=>{
  sh('M556,560h22V1700h-22z','#77809a',[['M568,560h20V1700h-20z','#3b4266',8]]);P('<g transform="translate(567 420) rotate(45)">');sh(rr(-212,-212,424,424,44),'#f7c23c',[[rr(20,-230,230,460),'#d98a2c',44,.8]]);P(`<path d="${rr(-190,-190,380,380,30)}" fill="none" stroke="#1c1a35" stroke-width="13"/></g>`);
  P('<g transform="translate(567 612) scale(.7)">');for(const q of[SP.wave.la,SP.wave.ra])ln(Q(...q),38,'#a8442e');for(const q of[SP.wave.ll,SP.wave.rl])ln(Q(...q),52,'#a8442e');P('<path d="M-57,-332Q-57,-358 -33,-358H33Q57,-358 57,-332V-178H-57z" fill="#a8442e"/><circle cx="0" cy="-455" r="76" fill="#a8442e"/></g>');
  });
  sh('M-20,1540H820V1760H-20z','#b8432f',[['M-20,1640H820V1760H-20z','#7d2b3a',50]]);soft(el(300,1660,170,20),'#1c1a35',12,.5,'multiply');grp('transform="translate(290 1655) scale(1.75)"',()=>sp('wave',{smile:1}))},'h');
 EX.forEach((f,i)=>{const x=1006+i*285,c=['#2e6f74','#2c3a6e','#c9483a','#6b5b95','#d99a2e','#3f7fb5'][i];sh(el(x,170,128),c);grp(`transform="translate(${x-4} 168) scale(1.16)"`,()=>{P(`<circle cx="9" cy="9" r="76" fill="${i==0?'#1c4a50':TE}"/>`);sh(el(0,0,76),W0,[[el(64,38,48,70),WD,22,.7]]);face({look:[5,2],...f})})});
 const w=550,h=690,X=i=>880+(i%3)*572,Y=i=>350+(i/3|0)*730,lab=t=>P(`<text x="34" y="62" font-family="Futura" font-weight="700" font-size="30" fill="#fff3d8" letter-spacing="3">${t}</text>`);
 const sc=[
 ['FROZEN',['#2d5f9a','#7fb8dc'],()=>{sh('M-10,600H560V700H-10z','#e8f4fb',[['M-10,640H560V700H-10z','#8fb4d6',18]]);grp('transform="translate(275 606) scale(.98)"',()=>sp('cold',{wide:1,mouth:.4},{armsFront:1,side:'#3f7fb5',dk:'#9fc6e6',base:'#e6f3fb'}));
   P(`<path d="${rr(112,82,330,538,26)}" fill="#bfe6fb" opacity=".34"/><path d="${rr(112,82,330,538,26)}" fill="none" stroke="#eefaff" stroke-width="7" opacity=".9"/>`);ln('M142,190V120H200M412,520V584H360',9,'#fff',.9);ln('M142,250V224',9,'#fff',.9)}],
 ['WEIGHTLESS',['#1e2350','#3c4486'],()=>{const r=rng(9);for(let i=0;i<46;i++)P(`<circle cx="${n(r()*550)}" cy="${n(80+r()*600)}" r="${n(1.4+r()*2.6)}" fill="#ffe9c8" opacity="${n(.4+r()*.6)}"/>`);sh(el(120,760,330,210),'#3f9a94',[[el(260,800,250,200),'#174254',40],[el(40,620,90,40),'#a6e0b4',20]]);
   grp('transform="translate(310 545) rotate(-20) scale(.8)"',()=>{sp('float',{look:[8,-8],mouth:.8,wide:1});P('<circle cx="6" cy="-452" r="112" fill="#cfe9ff" opacity=".2"/><circle cx="6" cy="-452" r="112" fill="none" stroke="#dff1ff" stroke-width="7"/>');ln('M-66,-500Q-46,-540 -6,-548',9,'#fff',.9)})}],
 ['FALLING',['#3f93b8','#9fdcea'],()=>{for(const[x,y,k]of[[90,230,1],[470,420,1.2],[120,590,1.3]])grp(`transform="translate(${x} ${y}) scale(${k})"`,()=>P('<path d="M-70,22a28,28 0 0 1 8,-54a44,44 0 0 1 82,-8a34,34 0 0 1 50,62z" fill="#f2fbff" opacity=".85"/>'));for(const[x,y,l]of[[170,120,90],[390,90,120],[430,190,60],[205,240,50]])ln(`M${x},${y}v${l}`,8,'#fff',.8);grp('transform="translate(250 625) rotate(14) scale(.86)"',()=>sp('fall',{wide:1,mouth:1.3}))}],
 ['COPIED',['#7a3f6d','#b5688f'],()=>{for(let r=0;r<5;r++)for(let c=0;c<7;c++){const me=r==3&&c==4,x=32+c*82+(r%2?34:0)-8,y=268+r*104;grp(`transform="translate(${x} ${y}) scale(.3)"`,()=>sp(me?'wave':'stand',{smile:me?1:0},me?{base:'#ffc247',side:'#8a3a2c',dk:'#e07b35',off:14}:{flat:1,off:14,side:'#4f2a56'}))}}],
 ['SQUASHED',['#c9483a','#f08a5a'],()=>{sh('M-10,600H560V700H-10z','#7d2b3a',[['M-10,650H560V700H-10z','#4a1c33',20]]);grp('transform="translate(275 606) scale(1.02 .62)"',()=>sp('hold',{wide:1,mouth:.35,look:[0,-8]},{armsFront:1}));
   sh('M150,112H400L446,284H104z','#39406f',[['M300,100H460V300H330z','#1c1f45',26],['M150,112H230L190,284H104z','#6b76b4',22]]);sh('M232,112V84Q275,48 318,84V112H292V94Q275,80 258,94V112z','#39406f');P('<text x="275" y="228" font-family="Futura" font-weight="700" font-size="74" fill="#fff3d8" text-anchor="middle">10 T</text>');ln('M70,330l-34,-16M66,376l-40,4M480,330l34,-16M484,376l40,4',8,'#fff3d8')}],
 ['TAKEN APART',['#2e6f74','#5fae9f'],()=>{let g='';for(let i=0;i<14;i++)g+=`M${i*44},0V700M0,${i*54}H560`;ln(g,2,'#d9fff0',.16);grp('transform="translate(275 628) scale(.8)"',()=>sp('apart',{look:[0,16],mouth:.6,wide:1}))}]];
 sc.forEach(([t,c,fn],i)=>tile(X(i),Y(i),w,h,c,()=>{fn();lab(t)},'t'+i))}
S.sheet=[2600,1800,sheet];
S.icon=[800,800,()=>{ZF=.6;sh('M-20,-20H820V820H-20z','#e2703f',[[el(400,360,290),'#ffb163',110]]);P('<g transform="translate(400 400) rotate(45)">');sh(rr(-262,-262,524,524,60),'#f7c23c',[[rr(20,-290,300,580),'#d98a2c',60,.8]]);P(`<path d="${rr(-234,-234,468,468,42)}" fill="none" stroke="#1c1a35" stroke-width="18"/></g>`);
 grp('transform="translate(392 384) scale(3.05)"',()=>{P(`<circle cx="9" cy="9" r="76" fill="${TE}"/>`);sh(el(0,0,76),W0,[[el(64,38,48,70),WD,22,.7]]);face({look:[6,2],brow:1,smile:1})})}];
