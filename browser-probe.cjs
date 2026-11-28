const {chromium}=require('C:/Users/Andre/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
 const root=path.resolve('dist');
 const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname));if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}fs.readFile(file,(err,data)=>{if(err){res.writeHead(404).end();return}res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.png')?'image/png':'text/html');res.end(data)})});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
  browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-gpu']});
  const page=await browser.newPage({viewport:{width:1440,height:1000}});page.on('pageerror',e=>console.log('PAGE ERROR: '+e.message));
  await page.goto('http://127.0.0.1:'+server.address().port);
  await page.locator('#startCovalent').click();await page.locator('.challenge').filter({hasText:'O₂'}).click();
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
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
