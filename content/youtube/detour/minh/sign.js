/* KAPUT neon sign, same as ../logo/logos.js */
const L={K:['M0,0V200','M112,0L13,105','M42,76L118,200'],A:['M0,200L66,0L132,200','M27,130H105'],P:['M0,200V0H58a56,56 0 0 1 0,112H0'],U:['M0,0V136a60,64 0 0 0 120,0V0'],T:['M0,0H128','M64,0V200']};
function tube(ds,on,w=22,hot='#ff3b5c',core='#ffe3da'){// neon when on, dead grey glass when off
 const d=ds.join('');if(on){for(const[b,o,k]of[[46,.75,3.2],[16,.95,1.7]])P(`<path d="${d}" fill="none" stroke="${hot}" stroke-width="${w*k}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}" style="mix-blend-mode:screen;filter:blur(${b}px)"/>`);ln(d,w,hot);ln(d,w*.5,core)}
 else{P(`<path d="${d}" transform="translate(7 9)" fill="none" stroke="#0a0e20" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".55" style="filter:blur(5px)"/>`);ln(d,w,'#59628f');ln(d,w*.55,'#7f89b5');P(`<path d="${d}" transform="translate(-3 -4)" fill="none" stroke="#dfe6ff" stroke-width="${w*.13}" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`)}}
function word(on=true){// KAPUT with the T hanging off its wire
 let x=0;for(const[c,w]of[['K',118],['A',132],['P',114],['U',120]]){grp(`transform="translate(${x} 0)"`,()=>tube(L[c],on));x+=w+58}
 ln(`M${x+20},-16C${x+30},26 ${x+70},8 ${x+76},46`,4,'#d9a441');P(`<circle cx="${x+20}" cy="-16" r="8" fill="#d9a441"/>`);
 grp(`transform="translate(${x+16} 40) rotate(24 64 0)"`,()=>tube(L.T,false));for(const[a,b]of[[-16,-14],[6,-24],[26,-10]])ln(`M${x+20+a*.6},${-16+b*.6}l${a},${b}`,4,'#ffe27a')}
