const {chromium}=require('C:/Users/Andre/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
(async()=>{const root=path.resolve('dist'),server=http.createServer((req,res)=>{const pathname=new URL(req.url,'http://localhost').pathname,file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}fs.readFile(file,(err,data)=>{if(err){res.writeHead(404).end();return}res.setHeader('Content-Type',file.endsWith('.wav')?'audio/wav':file.endsWith('.mp3')?'audio/mpeg':file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.png')?'image/png':'text/html');res.end(data)})});await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;try{
 browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-gpu']});const page=await browser.newPage();page.on('pageerror',e=>{throw e});await page.goto('http://127.0.0.1:'+server.address().port);
 await page.locator('#music').click();await page.waitForFunction(()=>nexusMusic.playing&&nexusMusic.audio.currentTime>.15);
 assert(await page.evaluate(()=>nexusMusic.audio.loop&&nexusMusic.audio.playbackRate===1&&nexusMusic.audio.volume===.22));
 const response=await page.request.get(await page.evaluate(()=>nexusMusic.audio.currentSrc));const served=await response.body();assert.equal(crypto.createHash('sha256').update(served).digest('hex'),crypto.createHash('sha256').update(fs.readFileSync('dist/assets/nexus-music-loop-smooth.wav')).digest('hex'),'arquivo servido é a versão de loop suavizada');
 await page.evaluate(()=>{window.musicRef=nexusMusic.audio});await page.evaluate(()=>startNexusMusic());assert(await page.evaluate(()=>window.musicRef===nexusMusic.audio),'não sobrepõe reproduções');
 await page.evaluate(()=>nexusMusic.audio.currentTime=nexusMusic.audio.duration-.1);await page.waitForFunction(()=>nexusMusic.audio.currentTime<1&&nexusMusic.playing);
 await page.locator('#musicVolume').fill('12');assert.equal(await page.evaluate(()=>nexusMusic.audio.volume),.12);
 await page.locator('#sound').click();assert(await page.evaluate(()=>!sound&&nexusMusic.playing));
 await page.locator('#music').click();assert(await page.evaluate(()=>!nexusMusic.playing&&nexusMusic.audio.paused));await page.locator('#startCovalent').click();assert(await page.evaluate(()=>!nexusMusic.playing),'respeita pausa manual');
 await page.locator('#music').click();await page.waitForFunction(()=>nexusMusic.playing);console.log('Loop suavizado verificado no navegador: arquivo correto, reprodução, repetição, volume, pausa, retomada e efeitos independentes.');
}finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});


