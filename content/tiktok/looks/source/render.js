// node render.js <scene> still 1,3,5 | video <seconds>
const http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process'),P=require('puppeteer-core');
const[,,sc,mode,arg]=process.argv,R=__dirname,T={'.js':'text/javascript','.html':'text/html','.css':'text/css','.ttf':'font/ttf'};
const srv=http.createServer((q,s)=>{const f=path.join(R,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(R)||!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)}).listen(0,'127.0.0.1',async()=>{
 const b=await P.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,protocolTimeout:120000,args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--hide-scrollbars']});
 try{const url=`http://127.0.0.1:${srv.address().port}/${sc}.html`;
 const open=async()=>{const p=await b.newPage();await p.setViewport({width:1080,height:1920});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()=='error')console.log('LOG',m.text())});await p.goto(url);await p.waitForFunction('window.ready',{timeout:40000});return p};
 const shot=async(p,t)=>{await p.evaluate(t=>window.renderAt(t),t);return p.screenshot({type:'jpeg',quality:95})};
 if(mode=='still'){const p=await open();for(const t of arg.split(','))fs.writeFileSync(`${sc}-${t}.jpg`,await shot(p,+t))}
 else{const n=Math.round(arg*30),t0=Date.now();const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',`${sc}.mp4`],{stdio:['pipe','inherit','inherit']});
  const p=await open();for(let i=0;i<n;i++){const d=await shot(p,i/30);if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(sc,n,'frames',(Date.now()-t0)/1000,'s')}
 }finally{await Promise.race([b.close(),new Promise(r=>setTimeout(r,5000))]);b.process()?.kill();process.exit()}});
