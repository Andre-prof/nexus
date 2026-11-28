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
  const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port);
  await page.locator('#startCovalent').click();await page.locator('#music').click();
  assert(await page.locator('#quickGuide').isVisible());
  await page.screenshot({path:'browser-experience-guide.png',fullPage:true});
  await page.locator('#tutorialNext').click();assert.match(await page.locator('#tutorialTitle').innerText(),/Gire/);
  await page.locator('#tutorialNext').click();await page.locator('#tutorialNext').click();assert(await page.locator('#quickGuide').isHidden());
  await page.locator('#homeButton').click();await page.locator('#startCovalent').click();assert(await page.locator('#quickGuide').isHidden(),'tutorial completion persists per activity');
  await page.locator('#quickGuideButton').click();assert(await page.locator('#quickGuide').isVisible());await page.locator('#tutorialDismiss').click();
  await page.evaluate(()=>{mode='cov';level=CHALLENGES.cov.findIndex(c=>c.formula==='H₂O');reset();addAtom('O')});
  await page.locator('#check').click();assert.match(await page.locator('#result').innerText(),/Adicione 2 H/);
  async function solve(formula,activity='cov'){
   await page.evaluate(({formula,activity})=>{
    mode=activity;level=CHALLENGES[mode].findIndex(c=>c.formula===formula);reset();
    Object.entries(challenge().atoms).forEach(([s,n])=>{for(let i=0;i<n;i++)addAtom(s)});
    if(mode==='cov')bonds=challenge().solution.map(([a,b,order])=>({a:atoms[a].id,b:atoms[b].id,order}));
    else {const remain=atoms.map(a=>Math.abs(ELEMENTS[a.el].q));for(let a=0;a<atoms.length;a++)for(let b=0;b<atoms.length;b++)if(ELEMENTS[atoms[a].el].q>0&&ELEMENTS[atoms[b].el].q<0){const order=Math.min(remain[a],remain[b]);if(order){bonds.push({a:atoms[a].id,b:atoms[b].id,order});remain[a]-=order;remain[b]-=order}}}
    draw();
   },{formula,activity});
   const before=await page.evaluate(()=>JSON.stringify({atoms:atoms.map(a=>({id:a.id,el:a.el})),bonds}));await page.locator('#check').click();
   assert(await page.locator('#structureResult').isVisible());assert.equal(await page.locator('#resultFormula').innerText(),formula);
   assert.equal(await page.evaluate(()=>JSON.stringify({atoms:atoms.map(a=>({id:a.id,el:a.el})),bonds})),before,'organization preserves particles and bonds');if(activity==='cov')assert(await page.evaluate(()=>atoms.every(a=>{const p=organizedBoardLayout(atoms,bonds).find(p=>p.id===a.id);return Math.abs(a.x-p.x)<.001&&Math.abs(a.y-p.y)<.001})), 'board is organized on success');
  }
  await solve('H₂O');assert.equal(await page.locator('#resultScene circle').count(),4);
  await page.locator('#showLonePairs').uncheck();assert.equal(await page.locator('#resultScene circle').count(),0);
  await page.locator('#showLonePairs').check();
  await page.screenshot({path:'browser-experience-water.png',fullPage:true});
  // Drag a real SVG centre and verify relative positions are preserved.
  await page.evaluate(()=>{atoms[0].x=250;atoms[0].y=220;atoms[1].x=338;atoms[1].y=220;atoms[2].x=250;atoms[2].y=308;draw()});
  await page.locator('#scene').scrollIntoViewIfNeeded();
  const scale=await page.evaluate(()=>document.getElementById('scene').getScreenCTM().a);
  const from=await page.evaluate(()=>{const p=document.getElementById('scene').createSVGPoint();p.x=250;p.y=220;const c=p.matrixTransform(document.getElementById('scene').getScreenCTM());return{x:c.x,y:c.y}});
  const positions=await page.evaluate(()=>atoms.map(a=>[a.x,a.y]));
  await page.mouse.move(from.x,from.y);await page.mouse.down();await page.mouse.move(from.x+50*scale,from.y+30*scale,{steps:8});await page.mouse.up();
  const after=await page.evaluate(()=>atoms.map(a=>[a.x,a.y]));
  for(let i=0;i<positions.length;i++){assert(Math.abs(after[i][0]-positions[i][0]-50)<1);assert(Math.abs(after[i][1]-positions[i][1]-30)<1)}
  assert(await page.locator('#structureResult').isHidden(),'changed board hides old result');
  const old=await page.evaluate(()=>atoms.map(a=>a.x));await page.keyboard.press('ArrowRight');
  const moved=await page.evaluate(()=>atoms.map(a=>a.x));moved.forEach((x,i)=>assert.equal(x-old[i],15));
  await solve('HCN');assert.equal(await page.locator('#resultScene line').count(),4);await page.screenshot({path:'browser-experience-hcn.png',fullPage:true});
  await solve('Ca₃(PO₄)₂','ion');assert.equal(await page.locator('#resultScene circle').count(),5);assert.equal(await page.locator('#resultScene line').count(),0);assert(await page.locator('#lonePairsControl').isHidden());
  await page.screenshot({path:'browser-experience-ionic.png',fullPage:true});
  await page.setViewportSize({width:390,height:844});await solve('CH₃OH');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobile no overflow');
  await page.screenshot({path:'browser-experience-mobile.png',fullPage:true});
  await page.locator('#reset').click();assert(await page.locator('#structureResult').isHidden());
  assert.deepEqual(errors,[]);console.log('BROWSER EXPERIENCE PASSED: tutorial, specific feedback, non-destructive Lewis and ionic panels, lone pairs, connected drag and keyboard, reset and mobile.');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
