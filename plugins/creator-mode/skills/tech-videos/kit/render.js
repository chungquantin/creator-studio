// node render.js v1 still 1,3,5 | v1 video <from> <to> <out.mp4>
const http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process'),P=require('puppeteer-core');
const[,,sc,mode,a1,a2,out]=process.argv,R=__dirname,T={'.js':'text/javascript','.html':'text/html','.css':'text/css','.ttf':'font/ttf','.json':'application/json'};
const srv=http.createServer((q,s)=>{const f=path.join(R,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(R)||!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)}).listen(0,'127.0.0.1',async()=>{
 const b=await P.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,protocolTimeout:120000,args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--hide-scrollbars']});let code=0;
 try{const p=await b.newPage();await p.setViewport({width:1080,height:1920});p.on('pageerror',e=>{code=1;console.log('ERR',e.message)});p.on('console',m=>{if(m.type()=='error'||m.text().startsWith('quality'))console.log('LOG',m.text())});
 await p.goto(`http://127.0.0.1:${srv.address().port}/${sc}.html`);await p.waitForFunction('window.ready',{timeout:40000});
 const shot=async t=>{await p.evaluate(t=>window.renderAt(t),t);return p.screenshot({type:'jpeg',quality:94})};
 if(mode=='still')for(const t of a1.split(','))fs.writeFileSync(path.join(a2||R,`${sc}-${t}.jpg`),await shot(+t));
 else{const f0=Math.round(a1*30),f1=Math.round(a2*30),t0=Date.now();const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
  for(let i=f0;i<f1;i++){const d=await shot(i/30);if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(sc,f1-f0,'frames',(Date.now()-t0)/1000,'s')}
 }catch(e){code=1;console.log('FAIL',e.message)}finally{await Promise.race([b.close(),new Promise(r=>setTimeout(r,4000))]);b.process()?.kill();process.exit(code)}});
