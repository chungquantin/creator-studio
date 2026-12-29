// story helpers shared by videos 4-10
import{THREE,W,H,ss,lerp,clamp,tex,proj,put,inst,mesh,rng}from'./lib.js';
import{captions,tag,keys,show,LEAD}from'./cap.js';
export{captions,tag,keys,show,LEAD};
const nm=s=>s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,'').replace(/\s+/g,' ').trim();
// cue('spoken phrase', nth) -> second it starts; cue.end(...) -> second it ends
export async function cues(n){const C=await(await fetch(`cues${n}.json`)).json(),w=C.map(x=>nm(x[0]));
 const find=(p,k=1)=>{const q=nm(p).split(' ');for(let i=0;i<=w.length-q.length;i++)if(q.every((v,j)=>w[i+j]==v)&&--k==0)return[i,i+q.length-1];throw Error('cue not found: '+p)};
 const f=(p,k)=>C[find(p,k)[0]][1];f.end=(p,k)=>C[find(p,k)[1]][2];f.last=C.at(-1)[2];return f}
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const win=(t,a,b,f=.35)=>ss(a,a+f,t)*(1-ss(b-f,b,t));       // visible between a and b
export const orbit=(cam,[a,e,d,x,y,z])=>{cam.position.set(x+Math.sin(a)*Math.cos(e)*d,y+Math.sin(e)*d,z+Math.cos(a)*Math.cos(e)*d);cam.lookAt(x,y,z);cam.updateMatrixWorld()};
export const pop=(a,b,t)=>{const x=clamp((t-a)/(b-a));return x<=0?0:x>=1?1:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)};
// plane with crisp text
export function plate(p,w,h,draw,{px=100,basic=true,alpha=false,side=THREE.FrontSide,...o}={}){const c=document.createElement('canvas');c.width=Math.round(w*px);c.height=Math.round(h*px);const g=c.getContext('2d');const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;
 const m=basic?new THREE.MeshBasicMaterial({map:t,transparent:alpha,side,toneMapped:false,...o}):new THREE.MeshPhysicalMaterial({map:t,transparent:alpha,side,roughness:.5,...o});const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.add(q);let last;
 q.redraw=(...a)=>{const k=JSON.stringify(a);if(k===last)return;last=k;g.clearRect(0,0,c.width,c.height);g.save();draw(g,c.width,c.height,...a);g.restore();t.needsUpdate=true};if(draw.length<=3)q.redraw();return q}
export const poly=(...p)=>{const c=new THREE.CurvePath(),v=p.map(q=>V(...q));for(let i=1;i<v.length;i++)c.add(new THREE.LineCurve3(v[i-1],v[i]));return c};
export function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
export const $=i=>document.getElementById(i);
export const Q=[];for(let i=0;i<4000;i++)Q.push([0,-999,0,1e-5]);
