const {chromium}=require(process.env.NEXUS_PLAYWRIGHT||'C:/Users/Andre/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const root=path.resolve('dist'),server=http.createServer((req,res)=>{
  const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
  fs.readFile(file,(err,body)=>{if(err){res.writeHead(404).end();return}res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.png')?'image/png':file.endsWith('.wav')?'audio/wav':'text/html');res.end(body)});
 });await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.NEXUS_CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
  const page=await browser.newPage({viewport:{width:1500,height:1050},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const url='http://127.0.0.1:'+server.address().port;await page.goto(url);await page.screenshot({path:'browser-nexus-home.png',fullPage:true});await page.locator('#startCovalent').click();
  await page.locator('#bank .element').filter({hasText:'Hidrogênio'}).click();await page.locator('#bank .element').filter({hasText:'Hidrogênio'}).click();
  const board=await page.evaluate(()=>JSON.stringify({atoms,bonds,mode,level,selected,selectedDomain}));
  await page.locator('#bondConceptButton').click();assert.equal(await page.locator('#conceptTitle').innerText(),'Ligações covalentes');
  for(const [formula,shared,lone]of [['H₂',2,0],['O₂',4,8],['N₂',6,4],['H₂O',4,4],['HCN',8,2]]){
   await page.locator(`#conceptBondControls [data-formula="${formula}"]`).click();
   assert.equal(await page.locator('#conceptScene [data-shared-electron]').count(),shared);
   assert.equal(await page.locator('#conceptScene [data-lone-electron]').count(),lone);
  }
  await page.screenshot({path:'browser-lesson-covalent.png',fullPage:true});
  await page.locator('#conceptBack').click();assert.equal(await page.evaluate(()=>JSON.stringify({atoms,bonds,mode,level,selected,selectedDomain})),board);
  await page.locator('#bondConceptButton').click();await page.locator('#conceptTry').click();assert.equal(await page.evaluate(()=>JSON.stringify({atoms,bonds,mode,level,selected,selectedDomain})),board,'try same activity preserves board');
  await page.locator('#ion').click();await page.locator('#bank .element').filter({hasText:'Sódio'}).click();
  const ionic=await page.evaluate(()=>JSON.stringify({atoms,bonds,mode,level}));
  await page.locator('#bondConceptButton').click();assert.equal(await page.locator('#conceptTitle').innerText(),'Ligações iônicas');
  assert.deepEqual(await page.locator('#conceptScene [data-charge]').evaluateAll(es=>es.map(e=>Number(e.dataset.charge))),[0,0]);
  assert.equal(await page.locator('#conceptScene [data-lesson-electron]').count(),8);
  await page.locator('#conceptIonicAfter').click();assert.deepEqual(await page.locator('#conceptScene [data-charge]').evaluateAll(es=>es.map(e=>Number(e.dataset.charge))),[1,-1]);
  await page.locator('#conceptIonicExamples [data-formula="MgCl₂"]').click();
  assert.equal(await page.locator('#conceptScene [data-lesson-electron]').count(),16);
  await page.locator('#conceptIonicAfter').click();assert.deepEqual(await page.locator('#conceptScene [data-charge]').evaluateAll(es=>es.map(e=>Number(e.dataset.charge))),[-1,2,-1]);
  await page.screenshot({path:'browser-lesson-ionic.png',fullPage:true});
  await page.locator('#conceptIonicExamples [data-formula="Ca(OH)₂"]').click();
  assert(await page.locator('#conceptIonicBefore').isDisabled());assert.deepEqual(await page.locator('#conceptScene [data-charge]').evaluateAll(es=>es.map(e=>Number(e.dataset.charge))),[-1,2,-1]);
  await page.locator('#conceptBack').click();assert.equal(await page.evaluate(()=>JSON.stringify({atoms,bonds,mode,level})),ionic);
  await page.goto(url+'/#conceitos/covalent');assert(await page.locator('#conceptGame').isVisible());await page.locator('#conceptTry').click();assert(await page.locator('#game').isVisible());assert.equal(await page.evaluate(()=>mode),'cov');
  await page.locator('#bondConceptButton').click();await page.setViewportSize({width:390,height:844});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.screenshot({path:'browser-lesson-mobile.png',fullPage:true});assert.deepEqual(errors,[]);
  console.log('BOND LESSONS PASSED: two pages, five covalent examples and electron counts, ionic charges and proportions, polyatomic groups, state preservation, deep links and mobile.');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
