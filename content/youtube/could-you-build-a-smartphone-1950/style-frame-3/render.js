// node render.js still "1,2.5" outdir | video from to out.mp4
const fs=require('fs'),path=require('path'),{spawn}=require('child_process');const P=require(require('os').homedir()+'/tiktok-content/source/node_modules/puppeteer-core');
const[,,mode,a,b,c]=process.argv,FPS=30;(async()=>{const br=await P.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,protocolTimeout:120000,args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--hide-scrollbars']});let bad=0;
try{const p=await br.newPage();await p.setViewport({width:1920,height:1080});p.on('pageerror',e=>{bad=1;console.log('ERR',e.message)});
await p.setContent('<body style="margin:0;background:#0b0e1f"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" style="display:block;isolation:isolate"></svg>');
await p.addScriptTag({content:fs.readFileSync(path.join(__dirname,'film.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'shots.js'),'utf8')});
const shot=async t=>{await p.evaluate(t=>window.renderAt(t),t);return Buffer.from(await p.screenshot({type:'jpeg',quality:95}))};
if(mode=='still')for(const t of a.split(','))fs.writeFileSync(path.join(b,`f${String(Math.round(t*100)).padStart(5,'0')}.jpg`),await shot(+t));
else{const f0=Math.round(a*FPS),f1=Math.round(b*FPS),t0=Date.now(),ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p',c],{stdio:['pipe','inherit','inherit']});
for(let i=f0;i<f1;i++){const d=await shot(i/FPS);if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(a,b,f1-f0,'frames',((Date.now()-t0)/1000).toFixed(1),'s')}
}catch(e){bad=1;console.log('FAIL',e.message)}finally{await br.close();process.exit(bad)}})();
