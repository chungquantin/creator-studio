import{proj,clamp,ss}from'./lib.js';
export const LEAD=.2;
export async function captions(n){const C=await(await fetch(`words${n}.json`)).json(),el=document.getElementById('cap');let last=-2;
  return t=>{let i=-1;for(let k=0;k<C.length;k++)if(t>=C[k][0][1]-.06)i=k;if(i>=0&&t>C[i].at(-1)[2]+.7)i=-1;
    if(i!=last){el.innerHTML=i<0?'':'<span class=box>'+C[i].map(w=>`<u>${w[0]}</u>`).join(' ')+'</span>';last=i}
    if(i>=0){const u=el.querySelectorAll('u');let on=0;C[i].forEach((w,k)=>{if(t>=w[1]-.03)on=k});u.forEach((e,k)=>e.classList.toggle('on',k==on))}}}
export function tag(txt,bg,fg='#fff'){const d=document.createElement('div');d.className='tag';d.textContent=txt;d.style.background=bg;d.style.color=fg;document.body.append(d);return(v,cam,a,s)=>{if(s!==undefined&&d.textContent!=s)d.textContent=s;d.style.opacity=a;if(a>0){const[x,y]=proj(v,cam);d.style.left=clamp(x,d.offsetWidth/2+24,1080-24-d.offsetWidth/2)+'px';d.style.top=y+'px'}}}
// camera keys [t, ...values]; a repeated time makes a hard cut
export function keys(K){return t=>{let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const a=K[i],b=K[Math.min(i+1,K.length-1)];if(a==b)return a.slice(1);const k=ss(0,1,clamp((t-a[0])/(b[0]-a[0]||1)));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*k)}}
export const show=(id,a)=>{document.getElementById(id).style.opacity=a};
