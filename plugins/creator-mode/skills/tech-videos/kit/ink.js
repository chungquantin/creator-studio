// ink-drawing look: orthographic isometric scene, black lines on paper
import{THREE,W,H,inst,put,clamp}from'./lib.js';
import{LineSegments2}from'three/addons/lines/LineSegments2.js';import{LineSegmentsGeometry}from'three/addons/lines/LineSegmentsGeometry.js';import{LineMaterial}from'three/addons/lines/LineMaterial.js';
await document.fonts.load('800 40px B');await document.fonts.load('500 40px B');
export const PAP='#f4efe4',INK='#1d1b18',OR='#d9480f',RD='#c23f0a',AZ=Math.PI/4,EL=Math.atan(1/Math.SQRT2);
export const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);document.body.prepend(r.domElement);
export const scene=new THREE.Scene();scene.background=new THREE.Color(PAP);
export const cam=new THREE.OrthographicCamera(-1,1,1,-1,-900,1400);
scene.add(new THREE.AmbientLight('#fff',2.35));const d1=new THREE.DirectionalLight('#fff',1);d1.position.set(-1,2.6,1.2);scene.add(d1);
export const box=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(.5,.5,1,40);
export const fillM=new THREE.MeshLambertMaterial({color:'#f6f1e7',polygonOffset:true,polygonOffsetFactor:1.5,polygonOffsetUnits:2});
export const orM=new THREE.MeshBasicMaterial({color:OR});
export function frame(hh,x,y,z){const a=W/H;cam.top=hh;cam.bottom=-hh;cam.left=-hh*a;cam.right=hh*a;cam.updateProjectionMatrix();cam.position.set(x+Math.sin(AZ)*Math.cos(EL)*300,y+Math.sin(EL)*300,z+Math.cos(AZ)*Math.cos(EL)*300);cam.lookAt(x,y,z);cam.updateMatrixWorld()}
export class Ink{constructor(p=scene,w=2.1,color=INK){this.p=p;this.s=[];this.b=[];this.c=[];this.w=w;this.col=color}
 l(...p){this.s.push(...p);return this}
 pl(pts,close){for(let i=1;i<pts.length;i++)this.l(...pts[i-1],...pts[i]);if(close)this.l(...pts.at(-1),...pts[0]);return this}
 bx(x,y,z,w,h,d,{hatch=0,col}={}){const X=[x-w/2,x+w/2],Y=[y,y+h],Z=[z-d/2,z+d/2];for(const a of X)for(const b of Y)this.l(a,b,Z[0],a,b,Z[1]);for(const a of X)for(const c of Z)this.l(a,Y[0],c,a,Y[1],c);for(const b of Y)for(const c of Z)this.l(X[0],b,c,X[1],b,c);this.b.push([x,y+h/2,z,w,h,d,0,col||'#ffffff']);
  if(hatch){const n=Math.floor((d+h)/hatch);for(let i=1;i<n;i++){const q=i*hatch;this.l(X[1]+.002,Y[0]+Math.max(0,q-d),Z[1]-Math.min(q,d),X[1]+.002,Y[0]+Math.min(q,h),Z[1]-Math.max(0,q-h))}}return this}
 circ(x,y,z,rad,ax='y',n=28){for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=t=>ax=='y'?[x+Math.cos(t)*rad,y,z+Math.sin(t)*rad]:ax=='z'?[x+Math.cos(t)*rad,y+Math.sin(t)*rad,z]:[x,y+Math.cos(t)*rad,z+Math.sin(t)*rad];this.l(...p(a),...p(b))}return this}
 cy(x,y,z,rad,h,n=40,col){this.circ(x,y+h,z,rad,'y',n).circ(x,y,z,rad,'y',n);const c=Math.cos(-AZ)*rad,s=Math.sin(-AZ)*rad;this.l(x+c,y,z+s,x+c,y+h,z+s,x-c,y,z-s,x-c,y+h,z-s);this.c.push([x,y+h/2,z,rad*2,h,rad*2,0,col||'#ffffff']);return this}
 // small person: body, head, legs
 man(x,z,s=1,col){this.cy(x,1.1*s,z,.75*s,2.5*s,18,col);this.bx(x-.35*s,0,z,.45*s,1.1*s,.5*s).bx(x+.35*s,0,z,.45*s,1.1*s,.5*s);this.cy(x,3.9*s,z,.62*s,1.15*s,18);return this}
 make(){const g=new THREE.Group();if(this.s.length){const lg=new LineSegmentsGeometry();lg.setPositions(this.s);this.m=new LineMaterial({color:this.col,linewidth:this.w,resolution:new THREE.Vector2(W,H)});this.L=new LineSegments2(lg,this.m);this.L.frustumCulled=false;this.n=this.s.length/6;g.add(this.L)}if(this.b.length)this.B=inst(g,box,fillM,this.b);if(this.c.length)this.C=inst(g,cyl,fillM,this.c);this.p.add(g);this.g=g;return this}
 show(k){this.g.visible=k>0;if(!this.g.visible)return;if(this.L)this.L.geometry.instanceCount=Math.max(1,Math.floor(this.n*clamp(k)));if(this.B)this.B.count=Math.ceil(this.b.length*clamp(k*1.02));if(this.C)this.C.count=Math.ceil(this.c.length*clamp(k*1.02))}}
export const stage=(x=0,z=0)=>{const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);return g};
export function floor(p,w,d,step=6,y=-.05){const g=new Ink(p,1.1,'#1d1b1820');for(let x=-w/2;x<=w/2+.1;x+=step)g.l(x,y,-d/2,x,y,d/2);for(let z=-d/2;z<=d/2+.1;z+=step)g.l(-w/2,y,z,w/2,y,z);g.make();return g}
// moving orange dots
export function dots(p,n,mat=orM){const m=inst(p,box,mat,Array.from({length:n},()=>[0,-999,0,1e-5]),{cast:false,recv:false});let k=0;return{m,begin(){k=0},add(x,y,z,s=1,l=1,ax='z'){if(k<n)put(m,k++,x,y,z,ax=='x'?s*l:s,s,ax=='x'?s:s*l)},end(){while(k<n)put(m,k++,0,-999,0,1e-5)}}}
// flat sign that always faces the camera
export function face(q){q.rotation.set(0,0,0);q.quaternion.setFromEuler(new THREE.Euler(-EL,AZ,0,'YXZ'));q.renderOrder=5;return q}
export function rack(a,x,z,{w=12,h=30,d=16,u=13}={}){a.bx(x,0,z,w,h,d,{hatch:1.1});a.bx(x,h,z,w+.4,.9,d+.4);const s=(h-2)/u;for(let i=0;i<u;i++){const y=1+i*s,f=z+d/2+.03;a.pl([[x-w*.45,y,f],[x+w*.45,y,f],[x+w*.45,y+s*.84,f],[x-w*.45,y+s*.84,f]],true);for(let k=0;k<5;k++){const X=x-w*.4+k*w*.13;a.pl([[X,y+s*.2,f],[X+w*.09,y+s*.2,f],[X+w*.09,y+s*.66,f],[X,y+s*.66,f]],true)}a.circ(x+w*.36,y+s*.42,f,s*.18,'z',10)}return a}
export function laptop(p,s=1){const g=new THREE.Group();g.scale.setScalar(s);p.add(g);const a=new Ink(g,2.4),b=new Ink(g,1.4);a.bx(0,0,0,17,.8,12);for(let j=0;j<5;j++)for(let i=0;i<13;i++)b.bx(-7.2+i*1.2,.8,-3.9+j*1.25,1,.18,1.02);a.bx(0,.8,2.6,7,.18,1);b.pl([[-2.6,.82,3.7],[2.6,.82,3.7],[2.6,.82,5.7],[-2.6,.82,5.7]],true);a.bx(0,.8,-5.8,17,11.4,.5);for(const x of[-5,5])a.cy(x,.5,-5.4,.35,.7,14);a.make();b.make();return{g,a,b,W:16.2,H:10.6,at:[0,6.55,-5.52]}}
