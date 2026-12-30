/* Four brand directions around the sign person. Letters are our own strokes, cut from the same card as he is. */
const GL={D:[100,'M0,0V140H30A70,70 0 0 0 30,0z'],E:[80,'M80,0H0V140H80M0,70H66'],T:[100,'M0,0H100M50,0V140'],U:[92,'M0,0V94A46,46 0 0 0 92,94V0'],R:[86,'M0,140V0H48A38,38 0 0 1 48,76H0M42,76L86,140'],P:[86,'M0,140V0H48A38,38 0 0 1 48,76H0'],N:[92,'M0,140V0L92,140V0'],S:[84,'M80,24C68,-8 6,-8 6,34C6,74 84,62 84,104C84,150 12,150 0,114'],O:[148,'']};
SP.walk={h:[8,-455],r:4,la:[[-42,-336],[-96,-280],[-104,-206]],ra:[[42,-336],[84,-268],[136,-250]],ll:[[-26,-190],[-44,-104],[-96,-26]],rl:[[26,-190],[70,-110],[62,-18]]};
function head(x,y,k,f,o={}){grp(`transform="translate(${x} ${y}) rotate(${o.r||0}) scale(${k})"`,()=>{P(`<circle cx="9" cy="9" r="76" fill="${o.side||TE}"/>`);sh(el(0,0,76),o.base||W0,[[el(64,38,48,70),o.dk||WD,22,.7]]);face({look:[5,2],...f})})}
// word at x,y (top left), scale k. o.f = faces for the Os, o.tw = per-letter [dx,dy,rot]
function word(t,x,y,k,o={}){let a=0,oi=0;const w0=o.w||34;[...t].forEach((c,i)=>{const[w,d]=GL[c],[dx,dy,r]=(o.tw||{})[i]||[0,0,0];grp(`transform="translate(${n(x+(a+dx)*k)} ${n(y+dy*k)}) scale(${k}) rotate(${r} ${w/2} 70)"`,()=>{if(c=='O')head(74,70,1.14,o.f[oi++]||{smile:1},{side:o.side});else{P('<g transform="translate(9 9)">');ln(d,w0,o.side||TE);P('</g>');ln(d,w0,o.c||W0);if(o.extra&&o.extra[i])o.extra[i]()}});a+=w+(o.gap||62)});return a}
const width=(t,g=62)=>[...t].reduce((s,c)=>s+GL[c][0]+g,-g);
const diamond=(x,y,k,c='#f7c23c',d='#d98a2c')=>{P(`<g transform="translate(${x} ${y}) rotate(45) scale(${k})">`);sh(rr(-212,-212,424,424,48),c,[[rr(20,-230,230,460),d,44,.8]]);P(`<path d="${rr(-188,-188,376,376,34)}" fill="none" stroke="${INK}" stroke-width="16"/></g>`)};
const wash=(w,h,a,b,x=.5)=>sh(`M-20,-20H${w+20}V${h+20}H-20z`,a,[[el(w*x,h*.42,w*.4,h*.42),b,Math.min(w,h)*.16,.9]]);
const B={
 detour:{bg:['#e2703f','#ffb163'],word:(x,y,k)=>word('DETOUR',x,y,k,{f:[{smile:1,brow:1}]}),len:width('DETOUR'),
  icon(){diamond(400,400,1.22);head(392,386,3,{smile:1,brow:1})},
  banner(){sh('M-20,330H1360V480H-20z','#b8432f',[['M-20,400H1360V480H-20z','#7d2b3a',26]]);sh('M1204,250h12V378h-12z','#565f86');diamond(1210,170,.38);P('<g transform="translate(1210 170)">');ln('M-26,50V-4Q-26,-34 4,-34H34M14,-62L42,-34L14,-6',17,INK);P('</g>');soft(el(170,412,64,8),INK,6,.5,'multiply');grp('transform="translate(160 414) scale(.66)"',()=>sp('wave',{smile:1}))},at:[318,160,.8]},
 oops:{bg:['#c9483a','#f08a5a'],word:(x,y,k)=>word('OOPS',x,y,k,{gap:60,f:[{smile:1},{wide:1,mouth:1.2}],tw:{3:[14,26,16]}}),len:width('OOPS',60)+14,
  icon(){head(392,392,3.9,{wide:1,mouth:1.25,look:[4,-4]})},
  banner(){sh('M-20,360H1360V480H-20z','#7d2b3a');soft(el(1130,388,110,9),INK,7,.5,'multiply');grp('transform="translate(1040 330) rotate(48) scale(.56)"',()=>sp('fall',{wide:1,mouth:1.2}));sh('M978,352C950,356 926,372 916,398C936,390 956,386 974,392z','#e0a52e');sh('M994,352C1022,356 1046,372 1056,398C1036,390 1016,386 998,392z','#c98a2c');sh('M976,350C968,372 970,396 986,412C1002,396 1004,372 996,350z','#f7c23c');sh('M978,356L976,330Q986,322 996,330L994,356z','#f7c23c');sh('M976,334L976,326Q986,318 996,326V334z','#5a3a2a')},at:[140,140,1]},
 ped:{bg:['#2f6fb0','#66a8de'],word:(x,y,k)=>word('PED',x,y,k,{side:'#173f74'}),len:width('PED'),
  icon(){P(`<path d="${rr(120,120,560,560,70)}" fill="none" stroke="${W0}" stroke-width="22"/>`);grp('transform="translate(392 640) scale(.92)"',()=>sp('walk',{smile:1},{side:'#173f74'}))},
  banner(){sh('M-20,330H1360V480H-20z','#2b3252');for(let i=0;i<11;i++)P(`<path d="M${i*130+20},352h70l-26,74h-76z" fill="#fff3da" opacity=".92"/>`);grp('transform="translate(1010 412) scale(.72)"',()=>sp('walk',{smile:1},{side:'#173f74'}))},at:[260,120,1.15]},
 rerun:{bg:['#7a3f6d','#b5688f'],word(x,y,k){for(const[d,o]of[[44,.2],[22,.42]]){P(`<g opacity="${o}">`);word('RERUN',x+d*k,y-d*k*.7,k,{side:'none',c:'#ffc247'});P('</g>')}word('RERUN',x,y,k,{side:'#4f2a56'})},len:width('RERUN'),
  icon(){for(const[x,y,k]of[[640,215,1.35],[545,300,1.95]])head(x,y,k,{},{side:'#4f2a56'});head(355,470,2.75,{smile:1,brow:1},{base:'#ffc247',side:'#4f2a56',dk:'#e07b35'})},
  banner(){for(let r=0;r<2;r++)for(let i=0;i<19;i++){const me=r==1&&i==14;grp(`transform="translate(${i*76+(r?0:38)-10} ${392+r*62}) scale(.3)"`,()=>sp(me?'wave':'stand',{smile:me},me?{base:'#ffc247',side:'#4f2a56',dk:'#e07b35',off:14}:{flat:1,off:14,side:'#4f2a56'}))}},at:[360,62,.92]}};
const iconOf=k=>()=>{ZF=.6;wash(800,800,...B[k].bg);B[k].icon()};
S.brands=[2600,2130,()=>{sh('M-20,-20H2620V2150H-20z','#efe0c4');Object.keys(B).forEach((k,r)=>{const b=B[k],y=30+r*525,H=470;
 P(`<clipPath id="bi${k}"><circle cx="265" cy="${y+H/2}" r="225"/></clipPath><g clip-path="url(#bi${k})">`);grp(`transform="translate(40 ${y+H/2-225}) scale(.5625)"`,()=>{wash(800,800,...b.bg);b.icon()});P('</g>');
 P(`<clipPath id="bw${k}"><path d="${rr(540,y,660,H,40)}"/></clipPath><g clip-path="url(#bw${k})">`);grp(`transform="translate(540 ${y})"`,()=>{wash(660,H,INK,'#33305c');const s=Math.min(520/b.len,1.15);b.word(330-b.len*s/2,H/2-70*s,s)});P('</g>');
 P(`<clipPath id="bb${k}"><path d="${rr(1230,y,1340,H,40)}"/></clipPath><g clip-path="url(#bb${k})">`);grp(`transform="translate(1230 ${y})"`,()=>{wash(1340,H,...b.bg);b.banner();b.word(...b.at)});P('</g>')})}];
for(const k in B)S['brand-'+k]=[800,800,iconOf(k)];
