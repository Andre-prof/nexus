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
  const page=await browser.newPage({viewport:{width:1500,height:1050},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const url='http://127.0.0.1:'+server.address().port;
  await page.goto(url);await page.locator('#startAcids').click();await page.locator('#music').click();
  async function react(title,left,right){
   await page.locator('#acidChallenges button').filter({hasText:title}).click();
   await page.locator(`[data-species="${left}"]`).click();await page.locator('#acidLeftSlot').click();
   if(right){await page.locator(`[data-species="${right}"]`).click();await page.locator('#acidRightSlot').click()}
   await page.locator('#acidAction').click();await page.waitForFunction(()=>acidState.phase==='reacted');
  }
  await react('Uma base na água','naoh');
  assert.equal(await page.locator('#acidScene [data-hydration="sodium"][data-facing="oxygen"]').count(),1);
  assert.equal(await page.locator('#acidScene [data-hydration="hydroxide"][data-facing="hydrogen"]').count(),1);
  assert.equal(await page.locator('#acidScene [data-hydration-water]').count(),10);
  await page.screenshot({path:'browser-hydration-naoh.png',fullPage:true});
  const state=await page.evaluate(()=>JSON.stringify({left:acidState.left,right:acidState.right,phase:acidState.phase,index:acidState.index}));
  await page.locator('#acidGame [data-open-concept="arrhenius"]').click();
  assert(await page.locator('#conceptGame').isVisible());assert(await page.locator('#acidGame').isHidden());
  assert.match(page.url(),/#conceitos\/arrhenius$/);
  assert(await page.locator('.concept-teacher img').evaluate(im=>im.complete&&im.naturalWidth>0));
  assert.notEqual(await page.locator('.concept-teacher img').getAttribute('src'),await page.locator('.scientist-body').getAttribute('src'));
  await page.screenshot({path:'browser-concepts-arrhenius.png',fullPage:true});
  for(const topic of ['bronsted','lewis','hydration']){
   await page.locator(`#conceptTopics [data-topic="${topic}"]`).click();
   assert.equal(await page.locator('#conceptSections section').count(),4);
   await page.screenshot({path:`browser-concepts-${topic}.png`,fullPage:true});
  }
  assert.equal(await page.locator('#conceptScene [data-facing="oxygen"]').count(),1);
  await page.locator('#conceptIonNegative').click();assert.equal(await page.locator('#conceptScene [data-facing="hydrogen"]').count(),1);
  assert.match(await page.locator('#conceptExampleCaption').innerText(),/hidrogênios/);
  await page.goBack();await page.waitForFunction(()=>document.getElementById('conceptTitle').textContent==='Lewis');
  await page.locator('#conceptBack').click();assert(await page.locator('#acidGame').isVisible());
  assert.equal(await page.evaluate(()=>JSON.stringify({left:acidState.left,right:acidState.right,phase:acidState.phase,index:acidState.index})),state,'return preserves reaction and question');
  assert.equal(await page.locator('#acidGame a[href^="http"]').count(),0,'lesson links stay in game');
  await react('Um ácido na água','hcl');
  assert.equal(await page.locator('#acidScene [data-hydration="chloride"]').count(),1);
  assert.equal(await page.locator('#acidScene [data-hydration="proton"], #acidScene [data-hydration="hydronium"]').count(),0);
  await react('Duas unidades de hidróxido','caoh2');assert.equal(await page.locator('#acidScene [data-hydration]').count(),3);
  await react('Neutralização em solução','hydronium','hydroxide');
  assert.equal(await page.locator('#acidScene [data-hydration="sodium"]').count(),1);assert.equal(await page.locator('#acidScene [data-hydration="chloride"]').count(),1);
  // Deep links work on reload, and the user can enter the appropriate activity.
  await page.goto(url+'/#conceitos/lewis');assert(await page.locator('#conceptGame').isVisible());assert.equal(await page.locator('#conceptTitle').innerText(),'Lewis');
  await page.locator('#conceptTry').click();assert(await page.locator('#acidGame').isVisible());assert.equal(await page.evaluate(()=>acidState.theory),'lewis');
  await page.locator('#homeButton').click();await page.locator('#welcome [data-open-concept]').click();
  await page.setViewportSize({width:390,height:844});
  await page.locator('#conceptTopics [data-topic="hydration"]').click();
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.screenshot({path:'browser-concepts-mobile.png',fullPage:true});
  await page.locator('#conceptBack').click();assert(await page.locator('#welcome').isVisible());
  assert.deepEqual(errors,[]);console.log('CONCEPTS AND HYDRATION PASSED: four internal pages, new mascot, polar hydration, spectators, H₃O⁺ exception, history, deep links, state preservation and mobile.');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
