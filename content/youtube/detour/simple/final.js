/* Final Detour set, built around logo 4 (the long way). */
const MR='#6d1f38';
const wm=(x,y,k,o={})=>word('DETOUR',x,y,k,{side:MR,f:[{smile:1,brow:1}],...o});
S.icon=S['logo-4'];
S['name-light']=[1500,420,()=>{ZF=.6;wm(112,112,1.38)}];
S['name-dark']=[1500,420,()=>{ZF=.6;wm(112,112,1.38,{c:INK,side:'#f08a5a'});P(`<circle cx="${112+(100+80+100+62*3+74)*1.38}" cy="${112+70*1.38}" r="${76*1.14*1.38-4}" fill="none" stroke="${INK}" stroke-width="12"/>`)}];
S.banner=[2560,1440,()=>{ZF=.8;const w=72;sh('M-20,-20H2580V1460H-20z',RD[0],[[el(1280,700,980,430),RD[1],170,.95],['M-20,1180H2580V1460H-20z','#8f2f3a',110,.8]]);
 grp('transform="translate(424 446) scale(.68)"',()=>{const a='M-700,612H100C380,606 604,480 604,326C604,214 506,166 410,166',b='M410,166C314,166 216,214 216,326C216,468 380,606 620,612H2250';
  P('<g transform="translate(14 14)">');ln(a,w,MR);ln(b,w,MR);P('</g>');ln(a,w,W0);P('<g transform="translate(14 14)">');ln('M322,522C392,576 480,606 620,612',w,MR);P('</g>');arrow(b,2250,612,0,w,W0,null)});
 grp('transform="translate(709 588) rotate(180) scale(.345)"',()=>sp('walk',{wide:1,mouth:.8},{side:MR}));wm(1040,620,.98)}];
