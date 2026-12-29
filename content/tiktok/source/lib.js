import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {BokehPass} from 'three/addons/postprocessing/BokehPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
export {THREE};
export const W=1080,H=1920;
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*x*(x*(6*x-15)+10)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export function setup({bg='#000',exposure=1,env=.5,bloom,dof}){
  const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.setPixelRatio(1);
  r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=exposure;
  document.body.prepend(r.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(bg);
  if(env){scene.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=env}
  const cam=new THREE.PerspectiveCamera(30,W/H,.5,400);
  const rt=new THREE.WebGLRenderTarget(W,H,{samples:4,type:THREE.HalfFloatType});
  const comp=new EffectComposer(r,rt);comp.addPass(new RenderPass(scene,cam));let bk=null;
  if(dof){bk=new BokehPass(scene,cam,{focus:30,aperture:dof,maxblur:.008});comp.addPass(bk)}
  if(bloom)comp.addPass(new UnrealBloomPass(new THREE.Vector2(W,H),bloom[0],bloom[1],bloom[2]));
  comp.addPass(new OutputPass());
  return{r,scene,cam,draw(focus){if(bk&&focus)bk.uniforms.focus.value=focus;comp.render()}}
}
export function tex(w,h,fn,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=16;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t}
const O=new THREE.Object3D();
export function inst(parent,geo,mat,list,{cast=true,recv=true}={}){ // list:[x,y,z,sx,sy,sz,ry,color]
  const m=new THREE.InstancedMesh(geo,mat,list.length);m.castShadow=cast;m.receiveShadow=recv;m.frustumCulled=false;
  list.forEach((a,i)=>{put(m,i,...a);if(a[7])m.setColorAt(i,new THREE.Color(a[7]))});parent.add(m);return m}
export function put(m,i,x,y,z,sx=1,sy=sx,sz=sx,ry=0){O.position.set(x,y,z);O.scale.set(sx,sy,sz);O.rotation.set(0,ry,0);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.instanceMatrix.needsUpdate=true}
export function mesh(p,g,m,x=0,y=0,z=0,cast=true){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;p.add(o);return o}
export function proj(v,cam){const p=v.clone().project(cam);return[(p.x+1)/2*W,(1-p.y)/2*H]}
// leader-line label
const svg=()=>document.querySelector('svg#lead');
export function label(txt,sub,side,y,color='#fff'){const d=document.createElement('div');d.className='lb '+side;d.innerHTML=`<b>${txt}</b><i>${sub}</i>`;d.style.top=y+'px';document.body.append(d);
  const l=document.createElementNS('http://www.w3.org/2000/svg','path');l.setAttribute('stroke',color);svg().append(l);const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',7);c.setAttribute('fill',color);svg().append(c);
  return(v,cam,a)=>{const[px,py]=proj(v,cam);const b=d.getBoundingClientRect();const sx=side=='L'?b.right+12:b.left-12,sy=y+26;const k=a;const mx=side=='L'?sx+40:sx-40;d.style.opacity=ss(0,.5,a);
    const X=lerp(sx,px,k),Y=lerp(sy,py,ss(.3,1,k));l.setAttribute('d',`M${sx} ${sy}L${lerp(sx,mx,Math.min(1,k*2))} ${sy}L${X} ${Y}`);l.style.opacity=a>0?.85:0;c.setAttribute('cx',X);c.setAttribute('cy',Y);c.style.opacity=a>0?1:0}}
