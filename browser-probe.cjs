const {chromium}=require('C:/Users/Andre/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
 const root=path.resolve('dist');
 const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname));if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}fs.readFile(file,(err,data)=>{if(err){res.writeHead(404).end();return}res.setHeader('Content-Type',file.endsWith('.wav')?'audio/wav':file.endsWith('.mp3')?'audio/mpeg':file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.png')?'image/png':'text/html');res.end(data)})});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
  browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-gpu']});
  const page=await browser.newPage({viewport:{width:1440,height:1000}});page.on('pageerror',e=>console.log('PAGE ERROR: '+e.message));
  await page.goto('http://127.0.0.1:'+server.address().port);
  assert.equal(await page.title(),'NEXUS | Laboratório de ligações');
  assert.equal(await page.locator('.brand-name').innerText(),'NEXUS');assert.equal(await page.locator('.brand small').innerText(),'Laboratório de ligações');
  await page.screenshot({path:'browser-nexus-home.png',fullPage:true});
  await page.setViewportSize({width:390,height:844});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'sem transbordamento no celular');await page.screenshot({path:'browser-nexus-mobile.png',fullPage:true});await page.setViewportSize({width:1440,height:1000});
  await page.locator('#music').click();await page.waitForFunction(()=>nexusMusic.playing&&nexusMusic.audio.currentTime>.1);
  assert.equal(await page.evaluate(()=>nexusMusic.volume),22);assert(await page.evaluate(()=>nexusMusic.audio.loop&&nexusMusic.audio.playbackRate===1));
  await page.evaluate(()=>{window.musicRef=nexusMusic.audio});await page.evaluate(()=>startNexusMusic());assert(await page.evaluate(()=>window.musicRef===nexusMusic.audio),'reutiliza a mesma reprodução');
  await page.locator('#sound').click();assert(await page.evaluate(()=>!sound&&nexusMusic.playing));await page.locator('#sound').click();
  await page.locator('#musicVolume').fill('12');assert.equal(await page.evaluate(()=>nexusMusic.audio.volume),.12);
  await page.locator('#music').click();assert(await page.evaluate(()=>!nexusMusic.playing));
  if(process.argv.includes('--music-only')){console.log('MP3 MUSIC CHECKS PASSED: playback, loop, volume, pause and independent effects.');return}
  await page.locator('#startCovalent').click();await page.locator('.challenge').filter({hasText:'O₂'}).click();
  assert(await page.evaluate(()=>!nexusMusic.playing),'respeita a música desligada ao entrar no jogo');
  await page.locator('#music').click();await page.waitForFunction(()=>nexusMusic.playing);await page.locator('#music').click();
  await page.locator('#bank .element').filter({hasText:'Oxigênio'}).click({clickCount:2,delay:100});
  async function screen(x,y){return page.locator('#scene').evaluate((s,p)=>{const q=s.createSVGPoint();q.x=p.x;q.y=p.y;const t=q.matrixTransform(s.getScreenCTM());return {x:t.x,y:t.y}},{x,y})}
  async function drag(x,y,xx,yy){const a=await screen(x,y),b=await screen(xx,yy);await page.mouse.move(a.x,a.y);await page.mouse.down();await page.mouse.move(b.x,b.y,{steps:20});await page.mouse.up()}
  await drag(200,128,236.373,191);await drag(355,128,318.627,191);
  console.log('After rotation',await page.evaluate(()=>({atoms,bonds,order:document.getElementById('order').value})));
  await drag(355,170,330,170);
  assert.equal(await page.evaluate(()=>bonds.length),0,'não une fora da distância');
  assert.equal(await page.locator('#scene line[stroke-dasharray="4 6"]').count(),0,'sem tracejado fora da distância');
  const down=await screen(330,170),near=await screen(320,170);await page.mouse.move(down.x,down.y);await page.mouse.down();await page.mouse.move(near.x,near.y,{steps:12});
  assert.equal(await page.locator('#scene line[stroke-dasharray="4 6"]').count(),1,'tracejado aparece durante o arraste antes da soltura');
  await page.screenshot({path:'browser-ready.png',fullPage:true});await page.mouse.up();
  assert.equal(await page.evaluate(()=>bonds.length),1,'união por mouse com alinhamento aproximado');
  assert.equal(await page.evaluate(()=>bonds[0].order),2,'ligação dupla');
  console.log('After approach',await page.evaluate(()=>({atoms,bonds,status:document.getElementById('result').textContent})));
  await page.screenshot({path:'browser-probe.png',fullPage:true});
  await page.locator('#check').click();assert.match(await page.locator('#result').innerText(),/Molécula construída/);
  await page.locator('#reset').click();await page.locator('#bank .element').filter({hasText:'Oxigênio'}).click({clickCount:2,delay:100});
  await drag(355,170,310,170);
  assert.equal(await page.evaluate(()=>bonds.length),0,'desalinhados não se unem');assert.equal(await page.locator('#scene line[stroke-dasharray="4 6"]').count(),0,'desalinhados não mostram tracejado');
  assert.match(await page.locator('#bondFeedback').innerText(),/Gire/);
  console.log('BROWSER CHECKS PASSED: far, near, approximately aligned, misaligned, preview while dragging, merge on release and O₂ validation.');
  await page.locator('#ion').click();
  const ionicStates=()=>page.evaluate(()=>atoms.map(a=>({el:a.el,...ionicParticleState(a,ELEMENTS[a.el],bonds,preformedIonicChallenge(challenge(),ELEMENTS))})));
  await page.locator('#bank .element').filter({hasText:'Sódio'}).click();await page.locator('#bank .element').filter({hasText:'Cloro'}).click();
  let states=await ionicStates();assert.deepEqual(states.map(s=>s.charge),[0,0]);assert.deepEqual(states.map(s=>s.electrons),[1,7]);
  await drag(355,170,330,170);await page.locator('.flying-electron').first().waitFor({state:'attached'});
  assert(await page.locator('#check').isDisabled(),'aguarda o fim da transferência');
  await page.screenshot({path:'browser-ionic-arc.png',fullPage:true});
  await page.waitForFunction(()=>ionicTransfer===null);states=await ionicStates();assert.deepEqual(states.map(s=>s.charge),[1,-1]);assert.deepEqual(states.map(s=>s.electrons),[8,8]);
  await page.locator('#check').click();assert.match(await page.locator('#result').innerText(),/Cargas equilibradas/);
  await page.locator('#undo').click();states=await ionicStates();assert.deepEqual(states.map(s=>s.charge),[0,0]);assert.deepEqual(states.map(s=>s.electrons),[1,7]);
  await page.locator('.challenge').filter({hasText:'MgO'}).click();await page.locator('#bank .element').filter({hasText:'Magnésio'}).click();await page.locator('#bank .element').filter({hasText:'Oxigênio'}).click();
  await drag(355,170,330,170);await page.waitForFunction(()=>ionicTransfer===null);states=await ionicStates();assert.deepEqual(states.map(s=>s.charge),[2,-2]);assert.deepEqual(states.map(s=>s.electrons),[8,8]);assert.equal(await page.evaluate(()=>bonds[0].order),2);
  await page.screenshot({path:'browser-ionic-complete.png',fullPage:true});
  await page.locator('#difficulty').selectOption('1');await page.locator('.challenge').filter({hasText:'MgCl₂'}).click();
  await page.locator('#bank .element').filter({hasText:'Magnésio'}).click();await page.locator('#bank .element').filter({hasText:'Cloro'}).click({clickCount:2,delay:100});
  await drag(355,170,330,170);await page.waitForFunction(()=>ionicTransfer===null);states=await ionicStates();assert.equal(states[0].charge,1);assert.equal(states[0].electrons,1);
  await drag(510,170,200,300);await page.waitForFunction(()=>ionicTransfer===null);states=await ionicStates();assert.deepEqual(states.map(s=>s.charge),[2,-1,-1]);assert(states.every(s=>s.electrons===8));
  await page.locator('#difficulty').selectOption('2');await page.locator('.challenge').filter({hasText:'CaCO₃'}).click();
  await page.locator('#bank .element').filter({hasText:'Cálcio'}).click();await page.locator('#bank .element').filter({hasText:'Carbonato'}).click();
  states=await ionicStates();assert.deepEqual(states.map(s=>s.charge),[2,-2]);await drag(355,170,330,170);assert(await page.evaluate(()=>ionicTransfer===null&&bonds.length===1),'íons compostos se associam sem transferência extra');
  console.log('IONIC BROWSER CHECKS PASSED: NaCl arc and undo, MgO double transfer, MgCl₂ sequential donors, octets and preformed polyatomic ions.');
  await page.locator('#cov').click();await page.locator('#difficulty').selectOption('3');await page.locator('.challenge').filter({hasText:'HCN'}).click();
  await page.locator('#bank .element').filter({hasText:'Carbono'}).click();await page.locator('#bank .element').filter({hasText:'Hidrogênio'}).click();await page.locator('#bank .element').filter({hasText:'Nitrogênio'}).click();
  const domainAngles=()=>page.evaluate(()=>electronDomains(atoms[0],ELEMENTS.C,bonds,Number(document.getElementById('order').value)).map(d=>d.angle));
  const oldAngles=await domainAngles();await drag(200,128,236.373,191);const newAngles=await domainAngles();
  assert(Math.abs(newAngles[0]-oldAngles[0])>1);for(let i=1;i<4;i++)assert.equal(newAngles[i],oldAngles[i],'outros elétrons do carbono não giram');
  assert.equal(await page.evaluate(()=>atoms[0].rotation),-Math.PI/2);
  await page.keyboard.press('e');let keyed=await domainAngles();assert(keyed[0]>newAngles[0]);for(let i=1;i<4;i++)assert.equal(keyed[i],newAngles[i]);await page.keyboard.press('q');
  await drag(355,128,397,170);await drag(355,170,90,170);assert.equal(await page.evaluate(()=>bonds.length),1,'C−H formada');
  const hPosition=await page.evaluate(()=>({x:atoms[1].x,y:atoms[1].y}));
  await page.locator('#order').selectOption('3');await drag(200,128,242,170);await drag(510,128,468,170);await drag(510,170,320,170);
  assert.equal(await page.evaluate(()=>bonds.length),2);assert.equal(await page.evaluate(()=>atoms[0].rotation),-Math.PI/2);assert.deepEqual(await page.evaluate(()=>({x:atoms[1].x,y:atoms[1].y})),hPosition,'hidrogênio permanece no lugar');
  await page.locator('#check').click();assert.match(await page.locator('#result').innerText(),/Molécula construída/);await page.screenshot({path:'browser-hcn-independent.png',fullPage:true});
  console.log('HCN BROWSER CHECKS PASSED: independent domain drag, Q/E, other domains preserved, C−H preserved and C≡N formed.');
  await page.locator('#reset').click();await page.locator('#order').selectOption('3');
  await page.locator('#bank .element').filter({hasText:'Carbono'}).click();await page.locator('#bank .element').filter({hasText:'Hidrogênio'}).click();await page.locator('#bank .element').filter({hasText:'Nitrogênio'}).click();
  await drag(200,212,158,170);await drag(355,128,397,170);await drag(355,170,90,170);assert.equal(await page.evaluate(()=>bonds[0].order),1,'C–H não bloqueada pelo agrupamento triplo');
  await drag(200,128,242,170);await drag(510,128,468,170);await drag(510,170,320,170);await page.locator('#check').click();assert.match(await page.locator('#result').innerText(),/Molécula construída/);
  console.log('MIXED BOND BROWSER CHECK PASSED: C–H and C≡N with grouping set to 3 throughout.');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});


