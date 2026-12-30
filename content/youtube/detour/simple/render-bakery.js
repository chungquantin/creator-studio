// node render-bakery.js bake            paint the still layers
// node render-bakery.js at 0 5 9.5      test frames
// node render-bakery.js all [workers]   every frame, 24 a second, into $OUT/frames
const fs=require('fs'),path=require('path'),PP=require(require('os').homedir()+'/tiktok-content/source/node_modules/puppeteer-core');
const OUT=process.env.OUT||path.join(__dirname,'bakery-frames'),FPS=24,LAY=['b_room','b_counter','b_vig','b_paper','b_hud'];fs.mkdirSync(OUT+'/frames',{recursive:true});
const src=['film.js','simple.js','sign.js','board.js','rich.js','rich-scenes.js','bakery-anim.js'].map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n');
(async()=>{const[mode,...arg]=process.argv.slice(2);let bad=0;const bs=[];const open=async d=>{const b=await PP.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});bs.push(b);const p=await b.newPage();p.on('pageerror',e=>{bad=1;console.log('ERR',e.message)});await p.setViewport({width:1920,height:1080,deviceScaleFactor:d});await p.setContent('<body style="margin:0;background:transparent"></body>');await p.addScriptTag({content:src});return p};
try{if(mode=='caps'){const p=await open(1);const c=await p.evaluate(()=>CAPS);for(let i=0;i<c.length;i++){await p.evaluate(k=>{draw(k)},'cap'+i);await p.screenshot({path:`${OUT}/cap${i}.png`,omitBackground:true})}fs.writeFileSync(OUT+'/caps.json',JSON.stringify(c))}
else if(mode=='bake'){const p=await open(2);for(const k of LAY){await p.evaluate(k=>{draw(k)},k);await p.screenshot({path:`${OUT}/${k}.png`,omitBackground:true})}}
else{const img={};for(const k of LAY)img[k]='data:image/png;base64,'+fs.readFileSync(`${OUT}/${k}.png`,'base64');
 const list=mode=='at'?arg.map(t=>[+t,`${OUT}/t${t}.jpg`]):Array.from({length:Math.round(25.6*FPS)},(_,i)=>[i/FPS,`${OUT}/frames/${String(i).padStart(4,'0')}.jpg`]);const N=Math.min(list.length,mode=='at'?4:+arg[0]||8);let i=0;
 await Promise.all(Array.from({length:N},async()=>{const p=await open(1);await p.evaluate(m=>setup(m),img);while(i<list.length){const[t,f]=list[i++];await p.evaluate(t=>{frame(t)},t);await p.screenshot({path:f,type:'jpeg',quality:96})}}))}
}catch(e){bad=1;console.log('FAIL',e.message)}finally{await Promise.all(bs.map(b=>b.close()));process.exit(bad)}})();
