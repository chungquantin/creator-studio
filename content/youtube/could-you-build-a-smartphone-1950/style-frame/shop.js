// Style frame: Ada's shop, 1950. Builds one 1920x1080 SVG string from small drawing helpers.
const INK='#1d1a26';
const C={wall:'#a9cdb9',wall2:'#9cc2ae',trim:'#f1e6c8',wood:'#a8693c',woodD:'#7c4728',woodL:'#cf9458',
 teal:'#2b9a95',tealD:'#1d7478',must:'#e6a92b',mustD:'#bd7f17',tee:'#f7efdc',cream:'#f6e2bd',creamD:'#dcb98a',
 brown:'#6b3f2a',apron:'#8a5535',shirt:'#e9d3a6',red:'#c8452f',paper:'#f5ead0',night:'#23262f'};
let out=[],defs=[],uid=0;
const P=s=>out.push(s);
function rng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const n=v=>(+v).toFixed(1);
const rr=(x,y,w,h,r=0)=>`M${x+r},${y}h${w-2*r}q${r},0 ${r},${r}v${h-2*r}q0,${r} ${-r},${r}h${-(w-2*r)}q${-r},0 ${-r},${-r}v${-(h-2*r)}q0,${-r} ${r},${-r}z`;
const ell=(x,y,a,b=a)=>`M${x-a},${y}a${a},${b} 0 1,0 ${2*a},0a${a},${b} 0 1,0 ${-2*a},0z`;
// tapered engraving stroke
function nib(x,y,a,len,w){const dx=Math.cos(a),dy=Math.sin(a),px=-dy*w/2,py=dx*w/2;return `M${n(x+px)},${n(y+py)}L${n(x+dx*len)},${n(y+dy*len)}L${n(x-px)},${n(y-py)}z`}
// hatch: rows of nibs starting on the line (x0,y0)-(x1,y1)
function nibs({x0,y0,x1,y1,a,len,gap=11,w=4.5,seed=1}){const r=rng(seed+uid),L=Math.hypot(x1-x0,y1-y0),k=Math.floor(L/gap);let d='';for(let i=0;i<=k;i++){const t=i/k;d+=nib(x0+(x1-x0)*t,y0+(y1-y0)*t,a*Math.PI/180,len*(.65+.6*r()),w)}return d}
function shape(d,fill,{sw=6,h=[],shade=[],hc=INK,ho=1,extra=''}={}){const id='c'+(++uid);defs.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`);
 P(`<path d="${d}" fill="${fill}"/><g clip-path="url(#${id})">${shade.map(([q,c,o=1])=>`<path d="${q}" fill="${c}" opacity="${o}"/>`).join('')}${h.map(q=>`<path d="${nibs(q)}" fill="${hc}" opacity="${ho}"/>`).join('')}${extra}</g>`);
 if(sw)P(`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`)}
const line=(d,w=5,c=INK,o=1)=>P(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`);
const text=(x,y,s,size,c=INK,o={})=>P(`<text x="${x}" y="${y}" font-family="${o.f||'Rockwell'}" font-weight="${o.w||700}" font-size="${size}" fill="${c}" text-anchor="${o.a||'middle'}" letter-spacing="${o.ls||0}" ${o.t?`transform="${o.t}"`:''}>${s}</text>`);
// limb = quadratic curve with thickness; hatch on side +1/-1
function limb([a,b,c],w,col,{side=1,hatch=.38,o=6,seed=3}={}){const d=`M${a}Q${b} ${c}`;
 P(`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w+2*o}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`);
 if(hatch){const r=rng(seed),L=Math.hypot(c[0]-a[0],c[1]-a[1]),k=Math.floor(L/12);let q='';for(let i=1;i<k;i++){const t=i/k,u=1-t,x=u*u*a[0]+2*u*t*b[0]+t*t*c[0],y=u*u*a[1]+2*u*t*b[1]+t*t*c[1],tx=u*(b[0]-a[0])+t*(c[0]-b[0]),ty=u*(b[1]-a[1])+t*(c[1]-b[1]),an=Math.atan2(ty,tx)+side*Math.PI/2;q+=nib(x+Math.cos(an)*w/2,y+Math.sin(an)*w/2,an+Math.PI-.35*side,w*hatch*(.6+.7*r()),4.5)}P(`<path d="${q}" fill="${INK}"/>`)}}
const finger=(a,b,c,w,col)=>limb([a,b,c],w,col,{hatch:0,o:5});

/* ---------- room ---------- */
function room(){
 P(`<rect width="1920" height="1080" fill="${C.wall}"/>`);
 for(let x=0;x<1920;x+=64)P(`<rect x="${x}" y="0" width="32" height="760" fill="${C.wall2}"/>`);
 const r=rng(7);let d='';for(let i=0;i<34;i++){const x=16+64*Math.floor(r()*30),y=40+r()*620;d+=`M${n(x-7)},${n(y)}l7,-11l7,11l-7,11z`}P(`<path d="${d}" fill="${C.trim}" opacity=".5"/>`);
 shape('M-20,752H1940V1100H-20z','#7fae99',{sw:0});for(let x=-10;x<1930;x+=74)line(`M${x},772V1090`,4,INK,.55);shape(rr(-20,740,1960,26,0),C.trim,{sw:6,h:[{x0:0,y0:766,x1:1920,y1:766,a:-75,len:12,gap:13}]});
 // corner shading in ink
 P(`<path d="${nibs({x0:0,y0:0,x1:0,y1:760,a:12,len:120,gap:15,w:5})}" fill="${INK}" opacity=".35"/>`);
 P(`<path d="${nibs({x0:1920,y0:0,x1:1920,y1:760,a:168,len:150,gap:14,w:5})}" fill="${INK}" opacity=".45"/>`);
 P(`<path d="${nibs({x0:0,y0:0,x1:1920,y1:0,a:80,len:70,gap:16,w:5})}" fill="${INK}" opacity=".3"/>`);
}
function street(){const x=40,y=225,w=400,h=440;
 shape(rr(x-22,y-22,w+44,h+44,6),C.woodD,{sw:7,h:[{x0:x-22,y0:y+h+22,x1:x+w+22,y1:y+h+22,a:-90,len:18,gap:10}]});
 let e='';const b=(bx,by,bw,c,win)=>{e+=`<rect x="${bx}" y="${by}" width="${bw}" height="500" fill="${c}" stroke="${INK}" stroke-width="4"/>`;for(let j=by+22;j<560;j+=46)for(let i=bx+14;i<bx+bw-20;i+=36)e+=`<rect x="${i}" y="${j}" width="18" height="26" fill="${win}" stroke="${INK}" stroke-width="2.5"/>`};
 e+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f8dfae"/><circle cx="330" cy="300" r="42" fill="#fff3cf"/>`;
 b(50,330,120,'#d59a72','#7a4a3a');b(165,270,105,'#e5b98a','#8f5b43');b(268,380,90,'#c78463','#6e3f33');b(352,310,110,'#dba77c','#7f4c3b');
 e+=`<rect x="${x}" y="585" width="${w}" height="90" fill="#cdb893"/><path d="M${x},588h${w}" stroke="${INK}" stroke-width="4"/>`;
 // car
 e+=`<path d="M120,640c-6,-34 14,-40 46,-42c14,-34 34,-42 72,-42c44,0 58,18 70,42c34,2 48,10 46,42z" fill="#7fb0a2" stroke="${INK}" stroke-width="5"/><path d="M186,598c8,-20 20,-26 44,-26v26zM242,572c26,0 36,8 46,26h-46z" fill="#e9f3e6" stroke="${INK}" stroke-width="4"/>`;
 for(const cx of [172,302])e+=`<circle cx="${cx}" cy="642" r="22" fill="${INK}"/><circle cx="${cx}" cy="642" r="10" fill="${C.trim}"/>`;
 e+=`<path d="M60,225l130,440h70l-130,-440z" fill="#fff" opacity=".16"/><path d="M230,225l130,440h26l-130,-440z" fill="#fff" opacity=".14"/>`;
 shape(rr(x,y,w,h,3),'#f8dfae',{sw:6,extra:e});
 // sign on the glass, seen from inside so mirrored
 P(`<g transform="translate(240 0) scale(-1 1)"><path d="M-150,478q150,-56 300,0" id="arc" fill="none"/><text font-family="Rockwell" font-weight="700" font-size="47" fill="${C.red}" stroke="${C.paper}" stroke-width="9" paint-order="stroke" text-anchor="middle"><textPath href="#arc" startOffset="50%">ADA&#8217;S RADIO</textPath></text><text x="0" y="516" font-family="Rockwell" font-weight="700" font-size="34" fill="${INK}" stroke="${C.paper}" stroke-width="8" paint-order="stroke" text-anchor="middle">REPAIR</text></g>`);
 line(`M${x+w/2},${y}v170`,8,C.woodD);
 shape(rr(x-40,y+h+18,w+80,26,4),C.woodL,{h:[{x0:x-40,y0:y+h+44,x1:x+w+40,y1:y+h+44,a:-80,len:13,gap:12}]});
}
function radio(x,b,k,w,h,c,seed){// b = shelf y
 const y=b-h;P(`<path d="${rr(x+8,b-10,w+10,12,4)}" fill="${INK}" opacity=".35"/>`);
 const body=k==0?`M${x},${b}V${y+h*.45}Q${x},${y} ${x+w/2},${y}Q${x+w},${y} ${x+w},${y+h*.45}V${b}z`:rr(x,y,w,h,k==1?16:6);
 shape(body,c,{sw:5,h:[{x0:x+w,y0:y,x1:x+w,y1:b,a:195,len:w*.26,gap:9,w:4,seed}]});
 if(k==0){shape(ell(x+w/2,y+h*.4,w*.27),C.woodL,{sw:4});for(let i=-1;i<2;i++)line(`M${x+w/2+i*w*.13},${y+h*.18}v${h*.44}`,4);shape(rr(x+w*.3,y+h*.7,w*.4,h*.13,4),C.paper,{sw:3.5});line(ell(x+w*.18,y+h*.78,5),5);line(ell(x+w*.82,y+h*.78,5),5)}
 else if(k==1){shape(rr(x+w*.08,y+h*.18,w*.45,h*.62,8),C.trim,{sw:3.5});for(let i=1;i<5;i++)line(`M${x+w*.12},${y+h*(.18+.62*i/5)}h${w*.37}`,3);shape(ell(x+w*.76,y+h*.48,h*.27),C.paper,{sw:4});line(`M${x+w*.76},${y+h*.48}l${h*.14},${-h*.14}`,4,C.red)}
 else{shape(rr(x+w*.1,y+h*.14,w*.8,h*.3,3),C.paper,{sw:3.5});line(`M${x+w*.45},${y+h*.16}v${h*.26}`,3.5,C.red);for(let i=0;i<7;i++)line(`M${x+w*(.16+i*.11)},${y+h*.24}v${h*.1}`,2.5);for(const q of[.22,.5,.78])shape(ell(x+w*q,y+h*.7,h*.12),C.woodD,{sw:3.5})}
}
function shelves(){for(const[y,x0,x1]of[[205,1070,1545],[420,1010,1545],[640,1010,1545]]){
  P(`<path d="${rr(x0+10,y+20,x1-x0,18,0)}" fill="${INK}" opacity=".22"/>`);
  shape(rr(x0,y,x1-x0,22,3),C.wood,{sw:6,h:[{x0,y0:y+22,x1,y1:y+22,a:-75,len:12,gap:12}]});
  for(const bx of[x0+40,x1-60])shape(`M${bx},${y+22}h20v34q-20,-4 -20,-34z`,C.woodD,{sw:4})}
 radio(1095,205,1,150,92,'#c55f43',1);radio(1262,205,0,96,128,C.wood,2);radio(1376,205,2,150,98,C.creamD,3);
 radio(1028,420,0,92,124,'#8c4b30',6);radio(1378,420,1,150,96,'#6fa08f',7);
 radio(1398,640,2,138,96,'#c55f43',9);
 // tubes on the low shelf
 for(const x of[1030,1062])tube(x,640,.8);
}
function tube(x,b,s=1){const g=`M${x-13*s},${b-18*s}V${b-54*s}q0,${-20*s} ${13*s},${-24*s}q${13*s},${4*s} ${13*s},${24*s}V${b-18*s}z`;shape(g,'#e8f0dc',{sw:4*s+1,shade:[[rr(x-6*s,b-52*s,12*s,32*s,2),'#8b8f8a']]});line(`M${x-6*s},${b-60*s}q-2,8 0,18`,3,'#fff');shape(rr(x-14*s,b-20*s,28*s,20*s,3),INK,{sw:2})}
function cabinet(){const x=1590,y=176,w=290,h=640;shape(rr(x-14,y-18,w+28,28,5),C.woodL,{sw:7});shape(rr(x,y+10,w,h,3),C.wood,{sw:7});
 const lab=['VALVES','FUSES','KNOBS','DIALS','WIRE','SPRINGS','ODD BITS','TOASTERS'];let i=0;
 for(let r=0;r<4;r++)for(let c=0;c<2;c++){const dx=x+14+c*134,dy=y+26+r*88;shape(rr(dx,dy,126,76,4),r%2^c?'#b67646':'#ad6d40',{sw:5,h:[{x0:dx+126,y0:dy,x1:dx+126,y1:dy+76,a:200,len:26,gap:10,w:4}]});shape(rr(dx+22,dy+12,82,24,3),C.paper,{sw:3});text(dx+63,dy+30,lab[i++],lab[i-1].length>7?12:14.5);shape(ell(dx+63,dy+54,8),C.trim,{sw:4})}
 // the bottom drawer: ajar, only one with a lock and no label
 const dy=y+378;P(`<rect x="${x+14}" y="${dy}" width="260" height="22" fill="${INK}"/>`);
 shape(rr(x+6,dy+18,276,112,4),'#c98a4f',{sw:7,h:[{x0:x+282,y0:dy+18,x1:x+282,y1:dy+130,a:196,len:46,gap:10}]});
 shape(ell(x+144,dy+62,22),C.must,{sw:5});P(`<path d="${ell(x+144,dy+57,6)}M${x+140},${dy+59}h8l4,16h-16z" fill="${INK}"/>`);
}
function clock(x,y,R){P(`<circle cx="${x+8}" cy="${y+10}" r="${R+8}" fill="${INK}" opacity=".25"/>`);
 shape(ell(x,y,R+8),C.woodD,{sw:7,h:[{x0:x+R*.2,y0:y+R+8,x1:x+R+8,y1:y+R*.2,a:225,len:20,gap:9}]});shape(ell(x,y,R-8),C.paper,{sw:5});
 for(let i=0;i<12;i++){const a=i*Math.PI/6;line(`M${n(x+Math.cos(a)*(R-17))},${n(y+Math.sin(a)*(R-17))}L${n(x+Math.cos(a)*(R-(i%3?23:30)))},${n(y+Math.sin(a)*(R-(i%3?23:30)))}`,i%3?3:6)}
 line(`M${x},${y}L${x-24},${y-16}`,8);line(`M${x},${y}L${x+9},${y-44}`,6);line(`M${x-6},${y-8}L${x+26},${y+34}`,3,C.red);P(`<circle cx="${x}" cy="${y}" r="7" fill="${INK}"/>`)}
function pigeon(x,y){// feet at x,y, looking away to the left
 line(`M${x-6},${y}v-18M${x+14},${y}v-18M${x-16},${y}h16M${x+4},${y}h16`,5,C.red);
 shape(`M${x-44},${y-92}c-2,-26 34,-34 44,-10c6,16 2,26 20,36c22,10 48,18 72,44c-26,2 -40,6 -62,8c-46,4 -78,-12 -76,-44c0,-14 4,-20 2,-34z`,'#8e97a8',{sw:6,shade:[[`M${x-50},${y-72}q24,14 48,0l8,26q-30,14 -58,-2z`,'#5f9d8c']],h:[{x0:x-20,y0:y-10,x1:x+80,y1:y-14,a:-70,len:22,gap:9}]});
 line(`M${x+4},${y-52}q34,34 62,26M${x+16},${y-44}q20,18 40,18`,4.5);
 shape(`M${x-42},${y-92}l-22,10l22,8z`,C.must,{sw:4.5});P(`<circle cx="${x-24}" cy="${y-95}" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="${x-29}" cy="${y-95}" r="4.5" fill="${INK}"/>`)}
function signs(){
 P(`<g transform="translate(-416 742) rotate(-3 610 150)">`);shape(rr(505,62,205,120,4),C.paper,{sw:6});text(607,102,'IF IT HUMS',25,C.red);text(607,134,'WE FIX IT',25,INK);line('M530,150h154',3);text(607,172,'SINCE 1946',16);P('</g>');P(`<circle cx="191" cy="812" r="6" fill="${C.red}" stroke="${INK}" stroke-width="3"/>`)}
function lamp(x){line(`M${x},0V60`,7);shape(`M${x-26},58h52l64,74h-180z`,'#3f8f7b',{sw:7,h:[{x0:x+90,y0:132,x1:x+26,y1:58,a:180,len:46,gap:9}]});shape(`M${x-30},132q30,42 60,0z`,'#fff4c4',{sw:5})}

/* ---------- characters ---------- */
function hero(){
 // hood behind neck, body
 shape('M470,640C452,560 520,530 598,532C690,530 760,560 742,640z',C.mustD,{sw:7,h:[{x0:470,y0:640,x1:742,y1:640,a:-90,len:46,gap:11}]});
 // far (left) arm, hand in pocket
 limb([[478,690],[398,850],[470,960]],82,C.must,{side:1,hatch:.4});
 shape('M448,668C452,612 520,600 562,592L664,592C716,602 768,618 776,676C790,800 786,940 796,1100H432C442,940 438,800 448,668z',C.must,{sw:7,
  h:[{x0:432,y0:690,x1:432,y1:1090,a:14,len:74,gap:13,w:5.5},{x0:796,y0:760,x1:796,y1:1090,a:194,len:44,gap:13}]});
 // neck + tee
 shape('M560,590L578,500H652L668,590Q640,690 616,700Q588,680 560,590z',C.tee,{sw:6,h:[{x0:560,y0:600,x1:616,y1:700,a:-20,len:20,gap:9}]});
 shape('M574,480H654V588Q614,624 574,588z',C.teal,{sw:6,shade:[['M574,500H654V548Q610,560 574,524z',C.tealD]],h:[{x0:574,y0:500,x1:574,y1:600,a:15,len:34,gap:9}]});
 // hoodie edge, zip, strings, pocket
 line('M560,592Q588,684 618,704Q648,684 668,592',8);line('M618,704V1080',7);for(let y=722;y<1080;y+=15)line(`M612,${y}h12`,4);
 line('M582,664q-12,46 -4,92M654,664q14,40 8,80',7,C.paper);line('M578,756v16M662,744v16',9,INK);
 line('M478,1080q6,-104 40,-128h70M756,1080q-6,-104 -40,-128h-70',6);
 // head
 shape('M503,398c-30,-14 -44,12 -34,36c8,20 24,28 40,20z',C.teal,{sw:6});line('M482,412q14,4 14,24',4.5);
 shape('M500,300C496,214 712,212 712,300L713,352Q746,372 748,398Q744,416 712,414L708,452C702,512 656,528 608,526C548,524 508,500 504,430z',C.teal,{sw:7,
  shade:[['M500,300L520,300C516,420 540,490 640,500L650,540H490z',C.tealD,.75]],h:[{x0:502,y0:392,x1:560,y1:522,a:-12,len:52,gap:11,w:5},{x0:580,y0:530,x1:690,y1:516,a:-85,len:22,gap:10}]});
 for(const[a,b]of[[690,428],[700,438],[684,442]])P(`<circle cx="${a}" cy="${b}" r="3" fill="${C.tealD}"/>`);
 // hair
 shape('M494,352C478,280 486,232 524,214C508,196 518,176 520,170C540,188 560,186 574,190C574,166 596,152 606,146C608,168 628,176 640,184C654,170 676,170 690,176C680,188 694,204 706,216C728,236 724,270 716,292C700,268 676,262 650,270C620,252 586,262 560,284C540,284 526,300 522,350z','#2a2140',{sw:7,h:[]});
 line('M548,212q30,-16 62,-6M530,248q14,-14 34,-18M640,216q26,4 40,20',5,'#5c4d86');
 // glasses
 line('M560,356L500,380',9);
 for(const[x,w]of[[556,84],[656,72]])shape(rr(x,318,w,78,12),'#fffdf2',{sw:13});line('M640,350q8,-8 16,0',11);
 P(`<circle cx="616" cy="364" r="11" fill="${INK}"/><circle cx="706" cy="364" r="11" fill="${INK}"/>`);
 line('M568,384q24,10 54,4M664,386q22,8 48,2',4,C.tealD);line('M566,328l30,44',6,'#cfe9e4',.8);
 line('M558,296q36,-26 76,-12M664,284q32,-10 52,10',11,'#2a2140');
 // nose + mouth, open but with nothing coming out
 line('M724,402q-12,8 -22,2',4.5);
 shape('M640,446Q668,432 694,444Q704,478 676,488Q642,488 640,446z','#4a1626',{sw:6,shade:[['M640,440h60v14h-60z','#fff'],[ell(672,488,20,12),C.red]]});
 // sweat
 for(const[x,y]of[[470,330],[456,372]])shape(`M${x},${y}q-14,20 0,26q14,-6 0,-26z`,'#d8f1ee',{sw:4});
 // near arm raised, one finger up
 limb([[742,690],[884,860],[852,664]],84,C.must,{side:1,hatch:.34});line('M738,645a45,45 0 0,0 -14,84',12,C.must);
 shape('M806,640h94v40q-46,18 -94,0z',C.mustD,{sw:6,h:[{x0:806,y0:688,x1:900,y1:688,a:-90,len:26,gap:9}]});
 finger([846,560],[843,520],[850,462],25,C.teal);
 shape('M812,574Q812,546 846,544Q892,540 896,578L892,638Q850,654 814,638z',C.teal,{sw:6,h:[{x0:812,y0:646,x1:894,y1:646,a:-95,len:24,gap:9}]});
 finger([868,562],[884,566],[878,586],20,C.teal);finger([866,586],[884,590],[876,608],20,C.teal);finger([866,609],[880,613],[872,628],18,C.teal);
 finger([822,606],[838,582],[862,586],22,C.teal);line('M845,464q6,-6 11,0',3.5);
}
function phone(x,y,a){P(`<g transform="translate(${x} ${y}) rotate(${a})">`);
 shape(rr(-50,-98,100,196,18),'#2d3350',{sw:7,shade:[['M-60,40L60,-60V-110H20L-60,-40z','#56608c',.75],['M-60,80L60,-20V-34L-60,64z','#56608c',.6]]});
 shape(rr(-42,-90,56,58,13),'#20243b',{sw:4.5});for(const[i,j]of[[-27,-75],[-27,-48],[-1,-61]]){P(`<circle cx="${i}" cy="${j}" r="10.5" fill="#0d0f1c" stroke="#9aa4cf" stroke-width="3.5"/><circle cx="${i-3}" cy="${j-3}" r="3" fill="#dfe6ff"/>`)}P('</g>')}
function ada(){
 // hair back
 shape('M1130,420C1100,300 1150,240 1240,238C1350,240 1384,320 1362,430C1384,470 1370,520 1330,530C1300,540 1290,500 1300,470z',C.brown,{sw:7,h:[{x0:1376,y0:320,x1:1366,y1:520,a:190,len:46,gap:10}]});
 // torso
 shape('M1090,650C1108,606 1170,596 1204,588H1286C1330,598 1390,612 1404,664C1418,740 1412,800 1420,860H1078C1084,790 1078,720 1090,650z',C.shirt,{sw:7,h:[{x0:1416,y0:640,x1:1416,y1:830,a:190,len:46,gap:11}]});
 shape('M1206,484H1282V592Q1244,640 1206,592z',C.cream,{sw:6,shade:[['M1206,500H1282V560Q1240,556 1206,530z',C.creamD]],h:[{x0:1282,y0:500,x1:1282,y1:600,a:170,len:32,gap:9}]});
 shape('M1206,582L1168,604L1204,668L1244,622L1288,668L1322,602L1282,582Q1244,640 1206,582z',C.paper,{sw:6});
 // apron
 shape('M1158,690H1338L1372,860H1124z',C.apron,{sw:7,h:[{x0:1360,y0:690,x1:1376,y1:850,a:188,len:60,gap:11},{x0:1130,y0:830,x1:1370,y1:830,a:-90,len:22,gap:12}]});
 line('M1162,692L1180,608M1334,692L1310,606',14,INK);line('M1162,692L1180,608M1334,692L1310,606',6,C.apron);
 shape(rr(1262,722,64,54,4),'#7a482b',{sw:5});line('M1278,722v-22M1294,722v-30M1310,722v-18',8);line('M1294,700v-10',9,C.must);
 // ear + face
 shape('M1326,396c30,-16 44,8 36,32c-8,20 -22,28 -38,20z',C.cream,{sw:6});
 shape('M1324,306L1324,436C1322,500 1284,524 1232,524C1180,522 1148,496 1144,446L1142,416Q1112,412 1108,396Q1112,376 1140,360L1140,306C1150,262 1310,262 1324,306z',C.cream,{sw:7,
  shade:[['M1324,300H1300C1306,420 1290,490 1190,508V540H1340z',C.creamD,.8]],h:[{x0:1326,y0:372,x1:1286,y1:512,a:192,len:44,gap:11}]});
 P(`<ellipse cx="1172" cy="440" rx="17" ry="11" fill="#e59a78" opacity=".75"/><ellipse cx="1276" cy="444" rx="18" ry="11" fill="#e59a78" opacity=".75"/>`);
 // hair front: rolls
 shape('M1138,352C1108,330 1112,268 1160,252C1180,222 1236,214 1262,238C1310,226 1360,262 1354,312C1362,344 1346,372 1326,378C1330,340 1312,312 1280,306C1240,318 1190,306 1172,312C1152,320 1146,334 1138,352z',C.brown,{sw:7,h:[{x0:1352,y0:280,x1:1346,y1:372,a:190,len:30,gap:9}]});
 line('M1140,312c-6,-30 24,-46 42,-32c14,12 4,32 -12,28M1300,268c26,-2 38,22 28,40M1210,240q30,2 36,24M1190,262q26,-6 40,10',5,'#b98258');
 // headband + loupe
 line('M1134,300Q1230,262 1346,306',20,INK);line('M1134,300Q1230,262 1346,306',9,C.red);
 shape(ell(1196,272,33),'#3a3440',{sw:6});shape(ell(1192,270,20),'#cfe9e4',{sw:5});line('M1182,264q4,-8 12,-8',4,'#fff');
 // eyes: one brow up, looking at him
 for(const[x,r]of[[1172,23],[1246,25]]){P(`<ellipse cx="${x}" cy="386" rx="${r-3}" ry="${r}" fill="#fffdf2" stroke="${INK}" stroke-width="6"/><circle cx="${x-10}" cy="386" r="9" fill="${INK}"/>`)}
 shape('M1218,384q28,-34 56,0l2,-14q-28,-26 -60,0z',C.cream,{sw:5});
 line('M1192,372l8,-6M1270,370l9,-7',5);
 line('M1148,344q22,-24 48,-10M1222,350q28,-10 58,4',10,C.brown);
 line('M1124,410q10,8 20,2',4.5);line('M1160,474q26,-4 48,2q10,2 14,-8',6.5);line('M1180,492q14,4 24,0',4);
 // near arm (viewer right) with screwdriver
 limb([[1376,684],[1424,822],[1250,768]],72,C.shirt,{side:-1,hatch:.34});line('M1372,644a40,40 0 0,0 -20,72',12,C.shirt);
 shape('M1228,734l30,-6l12,74l-32,6z',C.paper,{sw:6});
 limb([[1230,768],[1212,764],[1196,756]],44,C.cream,{hatch:0});
}
function adaPhoneArm(){
 limb([[1116,684],[1010,830],[1044,740]],72,C.shirt,{side:1,hatch:.4});
 shape('M1004,744l74,-14l8,30q-40,16 -78,12z',C.paper,{sw:6});
 limb([[1044,732],[1040,716],[1042,704]],42,C.cream,{hatch:0});
 phone(1036,610,9);
 finger([1066,704],[1106,690],[1090,664],22,C.cream);
 for(const[i,y]of[[0,640],[1,664],[2,688]])finger([1006-i*3,y+18],[978,y+6],[1004,y-4],20,C.cream);
 shape('M1002,700Q1000,680 1024,682L1068,686Q1084,700 1074,728Q1040,744 1012,730z',C.cream,{sw:6,h:[{x0:1006,y0:740,x1:1076,y1:738,a:-90,len:18,gap:9}]});
}
function adaTool(){// on top of the phone arm so the screwdriver reads
 P(`<g transform="translate(1166 736) rotate(44)">`);shape(rr(-112,-6,96,12,2),'#c9d2d6',{sw:4.5});shape(rr(-20,-15,86,30,12),C.red,{sw:6});line('M-6,-5h54M-6,5h54',3.5,'#7e2318');P('</g>');
 finger([1194,738],[1172,712],[1152,734],22,C.cream);finger([1202,752],[1176,734],[1162,754],22,C.cream);finger([1208,768],[1186,754],[1176,772],20,C.cream);
}
/* ---------- counter ---------- */
function counter(){
 shape('M838,812H1930V872H822z',C.woodL,{sw:7,h:[{x0:830,y0:872,x1:1930,y1:872,a:-70,len:20,gap:14}]});
 for(const[a,b,l]of[[900,832,180],[1180,846,220],[1500,828,160],[1700,850,150]])line(`M${a},${b}q${l/2},-8 ${l},0`,3.5,C.woodD,.6);
 shape('M846,872H1930V1100H846z',C.wood,{sw:7,h:[{x0:846,y0:876,x1:1930,y1:876,a:88,len:44,gap:13,w:5}]});
 for(let x=880;x<1920;x+=262){shape(rr(x,936,226,190,4),'#b87a49',{sw:6,h:[{x0:x+226,y0:936,x1:x+226,y1:1080,a:196,len:40,gap:11},{x0:x,y0:936,x1:x+226,y1:936,a:84,len:18,gap:11}]})}
}
function bench(){// open radio, toaster, tubes, mug
 P(`<path d="${ell(1520,846,130,12)}" fill="${INK}" opacity=".3"/>`);
 shape(rr(1424,734,196,104,6),'#8c4b30',{sw:7,shade:[[rr(1438,748,168,80,3),'#3b2530']],h:[]});
 tube(1462,826,.85);tube(1498,826,.7);tube(1584,826,.85);shape(rr(1520,784,38,42,3),C.must,{sw:4.5});for(let i=0;i<4;i++)line(`M1522,${793+i*8}h34`,3);
 line('M1470,744q-30,-54 14,-40q44,18 52,-22M1560,744q34,-40 8,-58',5,C.red);line('M1590,744q30,-22 26,-48',5,C.must);
 P(`<path d="${ell(1770,848,96,11)}" fill="${INK}" opacity=".3"/>`);
 shape('M1690,844V782q0,-46 46,-46h72q46,0 46,46v62z','#d7dcd6',{sw:7,shade:[['M1700,790q0,-40 40,-42l-10,96h-30z','#f7faf3']],h:[{x0:1854,y0:750,x1:1854,y1:844,a:190,len:54,gap:10}]});
 line('M1730,752h84',9);line('M1854,790h18v18',8);shape(rr(1686,838,172,14,5),INK,{sw:3});line('M1748,800q24,-16 48,0M1748,816q24,-16 48,0',4.5);
 shape('M900,790h52v54q-26,10 -52,0z',C.red,{sw:6,h:[{x0:952,y0:790,x1:952,y1:846,a:190,len:18,gap:8}]});line('M952,802q24,2 20,20q-4,14 -20,12',7);
 line('M914,776q-8,-14 2,-24q8,-10 0,-22M936,776q-8,-14 2,-24',4.5,C.paper,.85);
}
/* ---------- scoreboard: a radio tuning dial ---------- */
function score(year,done){const x=36,y=30,w=430,h=150;
 P(`<path d="${rr(x+8,y+10,w,h,34)}" fill="${INK}" opacity=".3"/>`);
 shape(rr(x,y,w,h,34),'#7a3f28',{sw:8,h:[{x0:x,y0:y+h,x1:x+w,y1:y+h,a:-85,len:16,gap:11}]});
 shape(rr(x+22,y+18,w-44,72,12),'#fbeebf',{sw:6});
 text(x+40,y+69,`PARTS ${done}/7`,36,INK,{a:'start'});
 line(`M${x+266},${y+22}v64`,4);text(x+338,y+68,year,38,C.red);
 for(let i=0;i<18;i++)line(`M${x+36+i*13},${y+24}v${i%3?5:9}`,2.5);
 for(let i=0;i<7;i++){const on=i<done;shape(ell(x+48+i*55.6,y+117,14),on?'#ffd34d':'#3a2530',{sw:5});line(`M${x+42+i*55.6},${y+110}q4,-4 9,-3`,3,on?'#fff':'#8b6a6a')}
}
function build(){out=[];defs=[];uid=0;room();signs();shelves();cabinet();street();clock(850,300,82);pigeon(850,212);lamp(985);ada();counter();bench();adaPhoneArm();adaTool();hero();
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="16 9 1888 1062" width="1920" height="1080"><defs>${defs.join('')}
<filter id="hand" x="0" y="0" width="1920" height="1080" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="grain" x="0" y="0" width="1920" height="1080" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .12  .9 0 0 0 -.38"/></filter>
<radialGradient id="glow" cx="985" cy="150" r="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".62"/><stop offset=".45" stop-color="#ffd98a" stop-opacity=".18"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="960" cy="500" r="1150" gradientUnits="userSpaceOnUse"><stop offset=".5" stop-color="#5a3550" stop-opacity="0"/><stop offset="1" stop-color="#3b2146" stop-opacity=".6"/></radialGradient></defs>
<g filter="url(#hand)">${out.join('')}</g><rect width="1920" height="1080" fill="url(#vig)" style="mix-blend-mode:multiply"/><rect width="1920" height="1080" fill="url(#glow)" style="mix-blend-mode:soft-light"/>
<g filter="url(#hand)">${(out=[],defs=[],score(1950,0),`<defs>${defs.join('')}</defs>`+out.join(''))}</g><rect width="1920" height="1080" filter="url(#grain)" opacity=".5" style="mix-blend-mode:multiply"/></svg>`}
module.exports={build};
