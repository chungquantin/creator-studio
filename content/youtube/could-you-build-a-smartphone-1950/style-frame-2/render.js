// node render.js <out.png>
const fs=require('fs'),path=require('path'),os=require('os');
const P=require(path.join(os.homedir(),'tiktok-content/source/node_modules/puppeteer-core'));
(async()=>{const svg=require('./bench.js').build();fs.writeFileSync(path.join(__dirname,'bench.svg'),svg);
const b=await P.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{const p=await b.newPage();await p.setViewport({width:1920,height:1080});await p.setContent(`<body style="margin:0">${svg}</body>`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:process.argv[2]})}finally{await b.close()}})();
