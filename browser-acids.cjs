const {chromium}=require(process.env.NEXUS_PLAYWRIGHT||'C:/Users/Andre/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
const {ACID_CHALLENGES}=require('./dist/acid-data.js');
(async()=>{
 const root=path.resolve('dist'),server=http.createServer((req,res)=>{
  const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
  fs.readFile(file,(err,body)=>{if(err){res.writeHead(404).end();return}res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.png')?'image/png':file.endsWith('.wav')?'audio/wav':'text/html');res.end(body)});
 });await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.NEXUS_CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
  const page=await browser.newPage({viewport:{width:1440,height:1050},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port);await page.locator('#startAcids').click();
  assert(await page.locator('#acidGame').isVisible());assert(await page.locator('#game').isHidden());
  await page.locator('#acidAction').click();assert.match(await page.locator('#acidStatus').innerText(),/Preencha/);
  await page.locator('[data-species="ammonia"]').click();await page.locator('#acidLeftSlot').click();await page.locator('#acidAction').click();assert.match(await page.locator('#acidStatus').innerText(),/pede HCl/);
  for(const c of ACID_CHALLENGES){
   await page.locator(`#acidTheories [data-theory="${c.theory}"]`).click();
   await page.locator('#acidChallenges button').filter({hasText:c.title}).click();
   await page.locator(`#acidBank [data-species="${c.left}"]`).click();await page.locator('#acidLeftSlot').click();
   if(c.mechanism!=='water'){await page.locator(`#acidBank [data-species="${c.right}"]`).click();await page.locator('#acidRightSlot').click()}
   if(c.mechanism==='pair'){
    await page.locator('#acidAction').click();assert.match(await page.locator('#acidStatus').innerText(),/Gire o par/);
    for(let i=0;i<6;i++)await page.locator('#acidRotateRight').click();
    assert(await page.locator('#acidScene [stroke-dasharray="5 8"]').count()>0);
   }
   if(c.id==='bl-hcl'){
    await page.locator('#acidScene').scrollIntoViewIfNeeded();
    const coords=await page.evaluate(()=>{const s=document.getElementById('acidScene');return [300,650].map(x=>{const p=s.createSVGPoint();p.x=x;p.y=245;const q=p.matrixTransform(s.getScreenCTM());return{x:q.x,y:q.y}})});
    await page.mouse.move(coords[0].x,coords[0].y);await page.mouse.down();await page.mouse.move(coords[1].x,coords[1].y,{steps:12});await page.mouse.up();
   }else await page.locator('#acidAction').click();
   await page.waitForFunction(()=>acidState.phase==='reacted');
   if(c.solvent){
    assert.equal(await page.locator('#acidEquation').getAttribute('aria-label'),'Em água: '+c.equation);
    assert.equal(await page.locator('.reaction-solvent').innerText(),'H₂O');
    const solventBox=await page.locator('.reaction-solvent').boundingBox(),arrowBox=await page.locator('.reaction-arrow > span').last().boundingBox();
    assert(solventBox.y+solventBox.height<=arrowBox.y,'water label is above the arrow');
   }else assert.equal(await page.locator('#acidEquation').innerText(),c.equation);
   assert(await page.locator('#acidQuestion').isVisible());
   await page.locator('#acidAnswers button').nth((c.answer+1)%3).click();assert.equal(await page.evaluate(()=>acidState.phase),'reacted');
   await page.locator('#acidAnswers button').nth(c.answer).click();assert.equal(await page.evaluate(()=>acidState.phase),'complete');
   assert.equal(await page.locator('#acidExplanation').innerText(),c.explanation);
   if(['arr-hcl','arr-neutral','bl-water','lewis-boron'].includes(c.id)){
    await page.locator('#acidCompare').click();await page.screenshot({path:`browser-acids-${c.id}.png`,fullPage:true});
   }
  }
  assert.equal(await page.evaluate(()=>acidState.progress.length),12);
  // Exercise an actual Lewis pair drag and the non-reduced animation.
  await page.locator('#acidTheories [data-theory="lewis"]').click();
  await page.locator('[data-species="ammonia"]').click();await page.locator('#acidLeftSlot').click();
  await page.locator('[data-species="bf3"]').click();await page.locator('#acidRightSlot').click();
  await page.locator('#acidScene [data-acid-handle="pair"]').focus();
  for(let i=0;i<6;i++)await page.keyboard.press('e');
  await page.locator('#acidScene').scrollIntoViewIfNeeded();
  const pairPoints=await page.evaluate(()=>{const s=document.getElementById('acidScene');return [278,650].map(x=>{const p=s.createSVGPoint();p.x=x;p.y=245;const q=p.matrixTransform(s.getScreenCTM());return{x:q.x,y:q.y}})});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.mouse.move(pairPoints[0].x,pairPoints[0].y);await page.mouse.down();await page.mouse.move(pairPoints[1].x,pairPoints[1].y,{steps:12});await page.mouse.up();
  assert.equal(await page.evaluate(()=>acidState.phase),'animating');
  assert.equal(await page.locator('#acidScene circle[r="4"]').count(),2,'both electrons shown during pair sharing');
  await page.screenshot({path:'browser-acids-pair-animation.png',fullPage:true});
  await page.waitForFunction(()=>acidState.phase==='reacted');
  assert.equal(await page.locator('#acidScene circle[r="2.5"]').count(),32,'adduct has all 32 valence electrons');
  await page.locator('#acidElectrons').uncheck();assert.equal(await page.locator('#acidScene circle[r="2.5"]').count(),0);await page.locator('#acidElectrons').check();
  await page.reload();await page.locator('#startAcids').click();assert.equal(await page.evaluate(()=>acidState.progress.length),12);
  // Drag a bank species into the anchor.
  await page.locator('#acidScene').scrollIntoViewIfNeeded();
  await page.locator('[data-species="hcl"]').scrollIntoViewIfNeeded();
  const bank=await page.locator('[data-species="hcl"]').boundingBox();
  // Keep source and target in view by reducing page zoom via a larger viewport.
  await page.setViewportSize({width:1440,height:1500});await page.locator('[data-species="hcl"]').scrollIntoViewIfNeeded();
  const box=await page.locator('[data-species="hcl"]').boundingBox(),target=await page.evaluate(()=>{const s=document.getElementById('acidScene'),p=s.createSVGPoint();p.x=235;p.y=245;const q=p.matrixTransform(s.getScreenCTM());return{x:q.x,y:q.y}});
  await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.mouse.move(target.x,target.y,{steps:12});await page.mouse.up();assert.equal(await page.evaluate(()=>acidState.left),'hcl');
  // Cancellation does not complete a reaction after leaving the activity.
  await page.emulateMedia({reducedMotion:'no-preference'});await page.locator('#acidAction').click();assert.equal(await page.evaluate(()=>acidState.phase),'animating');
  await page.locator('#homeButton').click();await page.waitForTimeout(950);assert(await page.locator('#acidGame').isHidden());assert.equal(await page.evaluate(()=>acidState.frame),null);
  await page.locator('#startCovalent').click();assert(await page.locator('#game').isVisible());assert(await page.locator('#acidGame').isHidden());
  await page.locator('#homeButton').click();await page.locator('#startAcids').click();
  await page.setViewportSize({width:390,height:844});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobile has no page overflow');
  await page.screenshot({path:'browser-acids-mobile.png',fullPage:true});
  assert.deepEqual(errors,[]);console.log('BROWSER ACIDS PASSED: all 12 challenges, wrong reagents and answers, alignment, proton drag, bank drag, progress persistence, cancellation, navigation and mobile.');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
