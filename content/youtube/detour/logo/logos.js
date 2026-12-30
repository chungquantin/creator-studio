/* Kaput logos. Letters are our own strokes, no font. Each function draws into the shared `out`. */
const L={K:['M0,0V200','M112,0L13,105','M42,76L118,200'],A:['M0,200L66,0L132,200','M27,130H105'],P:['M0,200V0H58a56,56 0 0 1 0,112H0'],U:['M0,0V136a60,64 0 0 0 120,0V0'],T:['M0,0H128','M64,0V200']};
function tube(ds,on,w=22,hot='#ff3b5c',core='#ffe3da'){// neon when on, dead grey glass when off
 const d=ds.join('');if(on){for(const[b,o,k]of[[46,.75,3.2],[16,.95,1.7]])P(`<path d="${d}" fill="none" stroke="${hot}" stroke-width="${w*k}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}" style="mix-blend-mode:screen;filter:blur(${b}px)"/>`);ln(d,w,hot);ln(d,w*.5,core)}
 else{P(`<path d="${d}" transform="translate(7 9)" fill="none" stroke="#0a0e20" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".55" style="filter:blur(5px)"/>`);ln(d,w,'#59628f');ln(d,w*.55,'#7f89b5');P(`<path d="${d}" transform="translate(-3 -4)" fill="none" stroke="#dfe6ff" stroke-width="${w*.13}" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`)}}
function bg(w,h,c,lit,dark,x=.5,y=.45){sh(`M-20,-20H${w+20}V${h+20}H-20z`,c,[[el(w*x,h*y,w*.36,h*.36),lit,Math.min(w,h)*.13,.9],[`M-20,${h*.8}H${w+20}V${h+20}H-20z`,dark,Math.min(w,h)*.1,.8]])}
const A={
 // Gus: face, loupe and moustache
 gus(){ZF=.6;bg(800,800,'#c8412f','#ff8a4a','#7d1f35',.6,.42);grp('transform="translate(405 432) scale(2.02) translate(-585 -436)"',()=>gus({hr:-9,brow:-8,lx:3}))},
 // the eye alone: a loupe with a handle that makes it a magnifier, glass cracked
 eye(){ZF=.6;bg(800,800,'#1d5f63','#46a493','#0f2c42',.5,.45);
  sh(cap([590,590],[742,742],46,40),'#c8412f',[[cap([610,640],[730,770],26),'#6d1f38',16],[cap([610,570],[760,716],10),'#ff9d6a',9]]);sh(cap([560,560],[610,610],34,34),'#e2a63a',[[cap([560,590],[600,634],18),'#8a4b36',8]]);
  P(`<path d="${el(382,398,292)}" fill="#0a1a2c" opacity=".45" style="filter:blur(22px)"/>`);sh(el(370,370,292),'#1c1a35',[['M430,60C720,150 700,600 420,680C600,560 610,220 430,60z','#77719c',22]]);
  P(`<clipPath id="big"><path d="${el(370,370,238)}"/></clipPath><g clip-path="url(#big)">`);sh(el(370,370,240),'#fff3dc',[['M100,90H640V250Q370,150 100,300z','#c9a08e',34],['M120,560Q370,660 640,520V640H120z','#e2b9a0',30]]);
  sh(el(392,384,138),'#2f8f7c',[[el(436,440,86),'#a9e8b4',30],[el(360,300,120,64),'#164a58',30]]);P('<circle cx="396" cy="388" r="66" fill="#15112a"/><circle cx="348" cy="334" r="36" fill="#fff"/><circle cx="446" cy="446" r="16" fill="#fff"/>');
  P('<path d="M96,96H650V214Q370,92 96,262z" fill="#d58f70"/>');ln('M110,256Q370,92 640,212',17,'#4b1d3c');P('</g>');
  ln('M600,232L516,284L540,330L462,352M516,284L470,246M540,330L584,372',9,'#fff');ln('M600,232L516,284L540,330L462,352M516,284L470,246M540,330L584,372',3,'#8fb6c8');
  P(`<path d="M170,300Q206,186 312,148" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" opacity=".75"/>`)},
 // K sign: two strokes lit, the leg has come loose
 k(){ZF=.6;bg(800,800,'#232c57','#3f4a86','#11162f',.45,.42);grp('transform="translate(232 170) scale(2.35)"',()=>{ln('M0,8V-90M0,192V290',3,'#10152c');tube([L.K[0]],true,25);tube([L.K[1]],true,25);
  grp('transform="translate(54 90) rotate(-24) "',()=>{tube(['M8,8L84,132'],false,25)})})}};
function word(on=true){// KAPUT with the T hanging off its wire
 let x=0;for(const[c,w]of[['K',118],['A',132],['P',114],['U',120]]){grp(`transform="translate(${x} 0)"`,()=>tube(L[c],on));x+=w+58}
 ln(`M${x+20},-16C${x+30},26 ${x+70},8 ${x+76},46`,4,'#d9a441');P(`<circle cx="${x+20}" cy="-16" r="8" fill="#d9a441"/>`);
 grp(`transform="translate(${x+16} 40) rotate(24 64 0)"`,()=>tube(L.T,false));for(const[a,b]of[[-16,-14],[6,-24],[26,-10]])ln(`M${x+20+a*.6},${-16+b*.6}l${a},${b}`,4,'#ffe27a')}
const S={gus:[800,800,A.gus],eye:[800,800,A.eye],k:[800,800,A.k],
 wordmark:[1500,600,()=>{ZF=.6;bg(1500,600,'#232c57','#3f4a86','#11162f',.42,.5);grp('transform="translate(262 176) scale(1.22)"',()=>word())}],
 'wordmark-clear':[1500,600,()=>grp('transform="translate(262 176) scale(1.22)"',()=>word())],
 banner:[2560,1440,()=>{ZF=.8;bg(2560,1440,'#232c57','#434d8c','#11162f',.5,.48);const r=rng(5);let w='';for(let i=0;i<120;i++){const a=r()*2560,b=r()*1440;w+=`M${n(a)},${n(b)}l-6,${n(30+r()*50)}`}ln(w,2.4,'#9db4e6',.22);
  grp('transform="translate(1160 596) scale(1.0)"',()=>word());P('<clipPath id="gb"><path d="M500,380H1130V1100H500z"/></clipPath>');grp('transform="translate(800 712) scale(.92) translate(-585 -436)"',()=>gus({hr:-9,brow:-8,lx:8}));
  // workbench, so Gus stands behind something
  sh('M-20,1165H2580V1460H-20z','#6b3a35',[['M-20,1165H2580V1182H-20z','#d9824f',5],['M-20,1330H2580V1460H-20z','#2a1838',50],[el(1500,1175,560,60),'#e0637a',50,.55]])}]};
window.draw=k=>{const[w,h,f]=S[k];out=[];defs=[];uid=0;filt={};T=0;ZF=1;f();document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="display:block;isolation:isolate"><defs>${defs.join('')}</defs>${out.join('')}</svg>`;return[w,h]};
