/* Acid/base activity has its own state and never changes covalent/ionic boards. */
const acidState={theory:'arrhenius',index:0,left:null,right:null,selected:null,phase:'setup',pairAngle:-Math.PI/2,drag:null,frame:null,progress:[],electrons:true,animation:0,comparison:false};
try{const saved=JSON.parse(localStorage.getItem('nexus-acids-progress-v1')||'[]');if(Array.isArray(saved))acidState.progress=saved.filter(id=>ACID_CHALLENGES.some(c=>c.id===id))}catch{}
const acidCurrent=()=>ACID_CHALLENGES[acidState.index];
const acidVisible=()=>!$('acidGame').hidden;
function acidMessage(text,error=false){$('acidStatus').textContent=text;$('acidStatus').className=error?'acid-status error':'acid-status'}
function acidCancel(){if(acidState.frame!==null)cancelAnimationFrame(acidState.frame);acidState.frame=null;acidState.drag=null}
function openAcids(){
 cancelIonicTransfer();drag=null;acidCancel();$('welcome').hidden=true;$('game').hidden=true;$('acidGame').hidden=false;$('homeButton').hidden=false;
 acidReset();startNexusMusic();$('acidTitle').focus();
}
function acidReset(){
 acidCancel();const c=acidCurrent();acidState.left=null;acidState.right=c.mechanism==='water'?'water':null;
 acidState.phase='setup';acidState.selected=null;acidState.pairAngle=-Math.PI/2;acidState.animation=0;acidState.comparison=false;
 $('acidQuestion').hidden=true;$('acidComparison').hidden=true;$('acidNext').hidden=true;$('acidCompare').hidden=true;
 renderAcidEquation(null);acidMessage('Escolha uma espécie no banco e toque na âncora onde deseja colocá-la. Você também pode arrastar do banco.');
 acidRenderMenu();acidDraw();
}
function acidRenderMenu(){
 const c=acidCurrent(),t=ACID_THEORIES[acidState.theory],list=ACID_CHALLENGES.filter(c=>c.theory===acidState.theory);
 $('acidTheoryQuestion').textContent=t.question;$('acidTheoryDescription').textContent=t.description;$('acidTitle').textContent=c.title;
 $('acidGoal').textContent=c.goal;$('acidProgress').textContent=`${list.filter(c=>acidState.progress.includes(c.id)).length} de ${list.length} desafios concluídos`;
 for(const button of $('acidTheories').children){const active=button.dataset.theory===acidState.theory;button.classList.toggle('active',active);button.setAttribute('aria-pressed',active)}
 $('acidChallenges').replaceChildren();list.forEach((item,n)=>{
  const b=document.createElement('button');b.className='challenge'+(item.id===c.id?' current':'')+(acidState.progress.includes(item.id)?' done':'');
  b.textContent=`${n+1}. ${item.title}`;b.onclick=()=>{acidState.index=ACID_CHALLENGES.indexOf(item);acidReset()};$('acidChallenges').append(b);
 });
 $('acidBank').replaceChildren();
 const choices=[...new Set([c.left,c.right,'water','hcl','ammonia','hydroxide',...(c.theory==='arrhenius'?['naoh','nacl']:c.theory==='lewis'?['bf3','proton']:['hydronium'])])];
 choices.forEach(key=>{
  const b=document.createElement('button');b.className='acid-species';b.textContent=ACID_SPECIES[key].formula;b.dataset.species=key;b.setAttribute('aria-pressed',acidState.selected===key);b.setAttribute('aria-label','Selecionar '+ACID_SPECIES[key].formula);
  b.disabled=['animating','reacted','complete'].includes(acidState.phase);
  b.onclick=()=>{if(['animating','reacted','complete'].includes(acidState.phase))return;acidState.selected=key;acidRenderMenu();acidMessage(`${ACID_SPECIES[key].formula} selecionado. Agora toque em uma âncora.`)};
  b.onpointerdown=ev=>{if(['animating','reacted','complete'].includes(acidState.phase))return;acidState.drag={kind:'bank',key,x:ev.clientX,y:ev.clientY,moved:false}};
  $('acidBank').append(b);
 });
 const water=c.mechanism==='water';
 $('acidLeftLabel').textContent=water?'Substância a adicionar':c.mechanism==='pair'?'Base · doadora do par':'Ácido · doador de H⁺';
 $('acidRightLabel').textContent=water?'Água · solvente':c.mechanism==='pair'?'Ácido · receptor do par':'Base · receptora de H⁺';
 $('acidLeftSlot').textContent=acidState.left?ACID_SPECIES[acidState.left].formula:'Colocar à esquerda';
 $('acidRightSlot').textContent=acidState.right?ACID_SPECIES[acidState.right].formula:'Colocar à direita';$('acidRightSlot').disabled=water||['animating','reacted','complete'].includes(acidState.phase);$('acidLeftSlot').disabled=['animating','reacted','complete'].includes(acidState.phase);
 $('acidPairControls').hidden=c.mechanism!=='pair';
 $('acidAction').textContent=water?'Adicionar à água':c.mechanism==='pair'?'Compartilhar par alinhado':'Transferir H⁺';
 $('acidAction').disabled=['animating','reacted','complete'].includes(acidState.phase);
 $('acidWaterNotice').hidden=c.theory!=='arrhenius';
 $('acidGestureHelp').textContent=water?'Escolha a substância, coloque-a à esquerda e adicione à água.':c.mechanism==='pair'?'Gire o domínio verde do doador para a direita (arraste ou use Q/E). Depois leve o par ao receptor. O botão também executa a ação.':'Puxe o H marcado na espécie à esquerda até o centro da espécie à direita. Ele viaja como H⁺, sem elétrons. O botão também executa a ação.';
}
function acidPlace(side,key=acidState.selected){
 if(['animating','reacted','complete'].includes(acidState.phase))return;
 if(!key){acidMessage('Selecione primeiro uma espécie no banco.',true);return}
 if(side==='right'&&acidCurrent().mechanism==='water'){acidMessage('A água já está presente como solvente. Coloque a substância à esquerda.');return}
 acidState[side]=key;acidState.phase='setup';acidRenderMenu();acidDraw();acidMessage('Reagente posicionado. '+acidCurrent().goal);
}
function acidSvgPoint(ev){const p=$('acidScene').createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;return p.matrixTransform($('acidScene').getScreenCTM().inverse())}
function acidHydration(key,parent,x,y,compact=false){
 const s=ACID_SPECIES[key];if(!s.charge||key==='proton'||key==='hydronium')return;
 const g=svg('g',{'data-hydration':key,'data-facing':s.charge>0?'oxygen':'hydrogen',transform:`translate(${x} ${y})`,'pointer-events':'none'},parent);
 const radius=compact?45:105,bond=compact?16:28;
 for(let i=0;i<5;i++){
  const angle=-Math.PI/2+i*2*Math.PI/5,{oxygen:o,hydrogens:hs}=hydrationWaterGeometry(s.charge,angle,radius,bond);
  const water=svg('g',{'data-hydration-water':'true'},g);
  for(const h of hs)svg('line',{x1:o.x,y1:o.y,x2:h.x,y2:h.y,stroke:'#88c9df','stroke-width':compact?1:1.7},water);
  svg('circle',{cx:o.x,cy:o.y,r:compact?6:11,fill:'#163747',stroke:'#ffaaa2','stroke-width':1.3},water);
  svg('text',{x:o.x,y:o.y+(compact?3:4),'text-anchor':'middle',fill:'#ffaaa2','font-size':compact?8:12},water,'O');
  for(const h of hs){svg('circle',{cx:h.x,cy:h.y,r:compact?5:8,fill:'#19394a',stroke:'#d1f1ff','stroke-width':1},water);svg('text',{x:h.x,y:h.y+(compact?2.5:3.3),'text-anchor':'middle',fill:'#d1f1ff','font-size':compact?7:10},water,'H')}
  if(i===0&&!compact){
   svg('text',{x:o.x+20,y:o.y+3,fill:'#ffb4ab','font-size':14},water,'δ−');
   const h=hs[1];svg('text',{x:h.x+10,y:h.y,fill:'#c7f2ff','font-size':14},water,'δ+');
  }
 }
}
function acidMolecule(key,parent,x,y,scale=1,options={}){
 const s=ACID_SPECIES[key],g=svg('g',{transform:`translate(${x} ${y}) scale(${scale})`,'data-acid-molecule':key},parent);
 if(s.ions){s.ions.forEach((ion,i)=>acidMolecule(ion,g,(i-(s.ions.length-1)/2)*95,0,.67));return g}
 const nodes=s.nodes.map((n,i)=>{
  if(!options.lewisDonor||i===0)return n;
  const positions=key==='ammonia'?[[-65,0],[0,-65],[0,65]]:key==='water'?[[-56,-32],[-56,32]]:null;
  return positions?.[i-1]?{...n,x:positions[i-1][0],y:positions[i-1][1]}:n;
 });
 const displayedCharge=options.lostProton?s.charge-1:s.charge;
 if(displayedCharge)svg('text',{x:Math.max(...nodes.map(n=>n.x))+28,y:Math.min(...nodes.map(n=>n.y))-15,fill:'#d9effa','font-size':17,'font-weight':650},g,chargeText(displayedCharge));
 for(const [a,b]of s.edges){if(options.lostProton&&(a===1||b===1))continue;const n=nodes[a],m=nodes[b];svg('line',{x1:n.x,y1:n.y,x2:m.x,y2:m.y,stroke:'#b7eaf2','stroke-width':3},g);
  if(acidState.electrons)for(const dy of [-3,3])svg('circle',{cx:(n.x+m.x)/2,cy:(n.y+m.y)/2+dy,r:2.5,fill:'#6ff0dd'},g);
 }
 nodes.forEach((n,i)=>{
  if(options.lostProton&&i===1)return;
  const color=ELEMENTS[n.s]?.c||(n.s==='B'?'#e8bd91':'#a5e2ed');
  const group=svg('g',{transform:`translate(${n.x} ${n.y})`},g);
  svg('circle',{r:23,fill:color,'fill-opacity':.09,stroke:color,'stroke-opacity':.6,'stroke-width':1.3},group);
  svg('circle',{r:12,fill:color,'fill-opacity':.13},group);
  svg('text',{y:6,'text-anchor':'middle',fill:color,'font-size':18,'font-weight':650},group,n.s);
  if(n.formal)svg('text',{x:15,y:-18,fill:'#ffe0a2','font-size':13},group,chargeText(n.formal));
  if(acidState.electrons){
   const occupied=s.edges.filter(([a,b])=>a===i||b===i).filter(([a,b])=>!options.lostProton||(a!==1&&b!==1)).map(([a,b])=>{const m=nodes[a===i?b:a];return Math.atan2(m.y-n.y,m.x-n.x)});
   let count=n.pairs+(options.lostProton&&i===0?1:0)-(options.donorPair&&i===0?1:0);const chosen=[];
   for(let j=0;j<count;j++){
    const diff=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b))),score=a=>Math.min(Math.PI,...occupied.concat(chosen).map(b=>diff(a,b)));
    const angle=Array.from({length:16},(_,k)=>k*Math.PI/8).sort((a,b)=>score(b)-score(a))[0];chosen.push(angle);
    for(const off of [-3,3])svg('circle',{cx:Math.cos(angle)*30-Math.sin(angle)*off,cy:Math.sin(angle)*30+Math.cos(angle)*off,r:2.5,fill:'#d2c2ff'},group);
   }
  }
 });return g;
}
function acidDraw(){
 const scene=$('acidScene');scene.replaceChildren();const c=acidCurrent(),water=acidAqueous(c);
 $('acidHydrationLegend').hidden=!water;
 if(water){
  svg('path',{d:'M 60 90 Q 450 115 840 90 L 840 490 Q 450 515 60 490 Z',fill:'#247ca2','fill-opacity':.09,stroke:'#42778f','stroke-width':1.4},scene);
  for(const [x,y]of [[100,135],[440,120],[780,150],[95,430],[445,430],[790,420]]){const g=svg('g',{opacity:.17},scene);acidMolecule('water',g,x,y,.35)}
 }
 const reacted=['reacted','complete'].includes(acidState.phase);
 if(reacted){
  const products=c.products,n=products.length;
  products.forEach((key,i)=>{
   const x=n===1?450:n===2?235+i*415:180+i*270;
   if(water)acidHydration(key,scene,x,245);
   acidMolecule(key,scene,x,245,key==='adduct'?1.35:water&&key==='hydroxide'?.85:1.12);
   svg('text',{x,y:380,'text-anchor':'middle',fill:'#d6f5ff','font-size':25},scene,ACID_SPECIES[key].formula);
   if(c.mechanism==='proton')svg('text',{x,y:410,'text-anchor':'middle',fill:'#a6cadb','font-size':16},scene,i===0?'Base conjugada':'Ácido conjugado');
  });
  if(c.mechanism==='pair')svg('text',{x:450,y:420,'text-anchor':'middle',fill:'#8debe3','font-size':18},scene,'O par participa da nova ligação covalente.');
 }else{
  for(const [side,x]of [['left',235],['right',650]]){
   svg('circle',{cx:x,cy:245,r:140,fill:'#7ad9ff','fill-opacity':.025,stroke:'#46809a','stroke-width':1.5,'stroke-dasharray':acidState[side]?'':'6 8'},scene);
   const key=acidState[side];
   if(key){
    const lost=side==='left'&&acidState.phase==='animating'&&(c.mechanism==='proton'||c.left==='hcl'&&c.mechanism==='water');
    const dissolving=side==='left'&&acidState.phase==='animating'&&c.mechanism==='water'&&c.left!=='hcl';
    if(!dissolving){
     if(water)acidHydration(lost?c.products[0]:key,scene,x,245);
     acidMolecule(key,scene,x,245,water&&key==='hydroxide'?.85:1,{lostProton:lost,donorPair:side==='left'&&c.mechanism==='pair'&&acidState.electrons,lewisDonor:side==='left'&&c.mechanism==='pair'});
    }
    svg('text',{x,y:385,'text-anchor':'middle',fill:'#d6f5ff','font-size':23},scene,ACID_SPECIES[lost?c.products[0]:key].formula);
    if(lost){const q=ACID_SPECIES[key].charge-1;svg('text',{x,y:415,'text-anchor':'middle',fill:'#ffe0ad','font-size':16},scene,'Após saída de H⁺: carga '+(q>0?'+':'')+q)}
   }else svg('text',{x,y:252,'text-anchor':'middle',fill:'#88acbe','font-size':18},scene,'Coloque uma espécie');
  }
  if(acidState.left&&acidState.right&&acidState.phase!=='animating'&&c.mechanism!=='water'){
   if(c.mechanism==='proton'&&ACID_SPECIES[acidState.left].nodes?.[1]?.s==='H'){
    const handle=svg('g',{'data-acid-handle':'proton',role:'button',tabindex:0,'aria-label':'Arraste H mais para o receptor, ou pressione Enter para transferir'},scene);
    svg('circle',{cx:300,cy:245,r:29,fill:'transparent',stroke:'#ffdf9f','stroke-width':2,'stroke-dasharray':'4 4'},handle);
    svg('text',{x:300,y:198,'text-anchor':'middle',fill:'#ffdf9f','font-size':16},handle,'Puxe H⁺');
    handle.onpointerdown=ev=>{ev.preventDefault();acidState.drag={kind:'proton',point:acidSvgPoint(ev)};scene.setPointerCapture(ev.pointerId)};
    handle.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();acidAct()}};
   }
   if(c.mechanism==='pair'&&ACID_SPECIES[acidState.left].nodes?.[0]?.pairs){
    const angle=acidState.pairAngle,x=235+Math.cos(angle)*43,y=245+Math.sin(angle)*43;
    const handle=svg('g',{'data-acid-handle':'pair',role:'button',tabindex:0,'aria-label':'Par doador. Use Q ou E para girar e Enter para compartilhar'},scene);
    svg('circle',{cx:x,cy:y,r:18,fill:'#65efcf','fill-opacity':.14,stroke:'#6de7da','stroke-width':2},handle);
    for(const off of [-4,4])svg('circle',{cx:x-Math.sin(angle)*off,cy:y+Math.cos(angle)*off,r:3.5,fill:'#8af5dd'},handle);
    svg('text',{x:235,y:175,'text-anchor':'middle',fill:'#8af5dd','font-size':16},scene,'Gire o par para o receptor');
    handle.onpointerdown=ev=>{ev.preventDefault();acidState.drag={kind:'pair',point:acidSvgPoint(ev)};scene.setPointerCapture(ev.pointerId)};
    handle.onkeydown=ev=>{if(['q','e','Q','E'].includes(ev.key)){ev.preventDefault();acidRotate(ev.key.toLowerCase()==='q'?-1:1)}else if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();acidAct()}};
    if(acidGestureCheck(c,angle,0).ok)svg('line',{x1:x+24,y1:y,x2:620,y2:245,stroke:'#83edce','stroke-width':2,'stroke-dasharray':'5 8'},scene);
   }
  }
  if(acidState.phase==='animating'){
   const t=acidState.animation;
   if(c.mechanism==='proton'||c.mechanism==='water'&&c.left==='hcl'){
    const x=300+350*t,y=245-100*4*t*(1-t);
    svg('circle',{cx:x,cy:y,r:19,fill:'#173845',stroke:'#ffdf9f','stroke-width':2},scene);
    svg('text',{x,y:y+6,'text-anchor':'middle',fill:'#ffdf9f','font-size':18},scene,'H⁺');
    svg('text',{x:450,y:90,'text-anchor':'middle',fill:'#ffdf9f','font-size':17},scene,'H⁺ em transferência · o par da ligação fica no doador');
   }else if(c.mechanism==='pair'){
    const x=278+310*t,y=245-70*4*t*(1-t);
    for(const off of [-5,5])svg('circle',{cx:x,cy:y+off,r:4,fill:'#8af5dd'},scene);
    svg('path',{d:`M 278 245 Q 450 140 650 245`,fill:'none',stroke:'#8af5dd','stroke-width':2,'stroke-dasharray':'5 8'},scene);
    svg('text',{x:450,y:90,'text-anchor':'middle',fill:'#8af5dd','font-size':17},scene,'O par passa a ser compartilhado na nova ligação');
   }else{
    const n=c.products.length;c.products.forEach((key,i)=>{const origin=235+(i-(n-1)/2)*75,target=n===2?235+i*415:180+i*270,x=origin+(target-origin)*t;
     if(t>.35){const shell=svg('g',{opacity:(t-.35)/.65},scene);acidHydration(key,shell,x,245)}
     acidMolecule(key,scene,x,245,key==='hydroxide'?.67+.18*t:.67+.45*t)});
   }
  }
 }
 if(c.spectators){
  svg('text',{x:450,y:510,'text-anchor':'middle',fill:'#a4c6d6','font-size':17},scene,'Na⁺ e Cl⁻ permanecem hidratados · íons espectadores');
  acidHydration('sodium',scene,120,420,true);acidHydration('chloride',scene,780,420,true);
  acidMolecule('sodium',scene,120,420,.6);acidMolecule('chloride',scene,780,420,.6);
 }
 if(acidState.drag?.kind==='proton'){
  const p=acidState.drag.point;svg('circle',{cx:p.x,cy:p.y,r:18,fill:'#163747',stroke:'#ffe0a3','stroke-width':2},scene);svg('text',{x:p.x,y:p.y+6,'text-anchor':'middle',fill:'#ffe0a3','font-size':18},scene,'H⁺');
 }
}
function acidRotate(direction){if(acidState.phase!=='setup')return;acidState.pairAngle+=direction*Math.PI/12;acidDraw();$('acidScene').querySelector('[data-acid-handle="pair"]')?.focus()}
function acidAct(distance=0){
 if(['animating','reacted','complete'].includes(acidState.phase))return;
 const c=acidCurrent(),setup=acidSetupCheck(c,acidState.left,acidState.right);
 if(!setup.ok){acidMessage(setup.message,true);return}
 const gesture=acidGestureCheck(c,acidState.pairAngle,distance);
 if(!gesture.ok){acidMessage(gesture.message,true);return}
 acidState.phase='animating';acidState.animation=0;acidState.drag=null;acidRenderMenu();acidDraw();
 const duration=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?0:850,start=performance.now();
 acidMessage(c.mechanism==='pair'?'Formando uma ligação a partir do par doador…':c.mechanism==='proton'?'Transferindo H⁺; os elétrons permanecem no doador…':'Observando a transformação em água…');
 const tick=now=>{
  acidState.animation=duration?Math.min(1,(now-start)/duration):1;acidDraw();
  if(acidState.animation<1){acidState.frame=requestAnimationFrame(tick);return}
  acidState.frame=null;acidState.phase='reacted';acidDraw();renderAcidEquation(c);acidRenderQuestion();acidRenderMenu();plop(true);
  acidMessage('Transformação representada. Responda à pergunta para concluir o desafio.');
 };
 acidState.frame=requestAnimationFrame(tick);
}
function renderAcidEquation(c){
 const el=$('acidEquation');el.replaceChildren();el.classList.toggle('has-solvent',!!c?.solvent);el.removeAttribute('aria-label');
 if(!c){el.textContent='Monte os reagentes para descobrir a transformação.';return}
 if(!c.solvent){el.textContent=c.equation;return}
 const [left,right]=c.equation.split(' → '),arrow=document.createElement('span'),label=document.createElement('span'),glyph=document.createElement('span');
 arrow.className='reaction-arrow';label.className='reaction-solvent';label.textContent=c.solvent;glyph.textContent='→';arrow.append(label,glyph);
 el.append(document.createTextNode(left+' '),arrow,document.createTextNode(' '+right));
 el.setAttribute('aria-label','Em água: '+c.equation);
}
function acidRenderQuestion(){
 const c=acidCurrent();$('acidQuestion').hidden=false;$('acidQuestionTitle').textContent=c.question;$('acidAnswers').replaceChildren();$('acidExplanation').textContent='';
 c.options.forEach((text,i)=>{const b=document.createElement('button');b.textContent=text;b.onclick=()=>{
  if(i!==c.answer){acidMessage('Reveja as espécies e o que mudou na reação. '+(c.mechanism==='pair'?'Procure a origem do par compartilhado.':c.theory==='arrhenius'?'Observe os íons presentes na água.':'Acompanhe quem perdeu e quem recebeu H⁺.'),true);return}
  acidState.phase='complete';if(!acidState.progress.includes(c.id))acidState.progress.push(c.id);
  try{localStorage.setItem('nexus-acids-progress-v1',JSON.stringify(acidState.progress))}catch{}
  $('acidExplanation').textContent=c.explanation;acidMessage('Desafio concluído! '+ACID_THEORIES[c.theory].question);$('acidNext').hidden=false;$('acidCompare').hidden=false;
  for(const button of $('acidAnswers').children){button.disabled=true;button.classList.toggle('active',button===b)}acidRenderMenu();plop(true);
 };$('acidAnswers').append(b)});
}
function acidCompare(){
 const c=acidCurrent();$('acidComparison').hidden=!$('acidComparison').hidden;if($('acidComparison').hidden)return;
 $('acidComparisonText').replaceChildren();
 const lines=c.compare||[
  'Arrhenius observa a formação ou o fornecimento de H₃O⁺ e OH⁻ no meio aquoso. Nem toda reação ácido-base se resume a esse cenário.',
  'Brønsted–Lowry acompanha a transferência de H⁺. Procure espécies conjugadas que diferem por um próton.',
  'Lewis acompanha o par que forma uma ligação. Uma base pode compartilhar um par com um ácido sem transferência de H⁺.'
 ];for(const line of lines){const p=document.createElement('p');p.textContent=line;$('acidComparisonText').append(p)}
}
function initAcids(){
 $('startAcids').onclick=openAcids;
 const previousHome=$('homeButton').onclick;$('homeButton').onclick=()=>{acidCancel();$('acidGame').hidden=true;previousHome()};
 const previousHelp=$('help').onclick;$('help').onclick=()=>{if(acidVisible()){$('acidGuide').hidden=!$('acidGuide').hidden}else previousHelp()};
 for(const b of $('acidTheories').children)b.onclick=()=>{acidState.theory=b.dataset.theory;acidState.index=ACID_CHALLENGES.findIndex(c=>c.theory===acidState.theory);acidReset()};
 $('acidLeftSlot').onclick=()=>acidPlace('left');$('acidRightSlot').onclick=()=>acidPlace('right');$('acidReset').onclick=acidReset;$('acidAction').onclick=()=>acidAct();
 $('acidRotateLeft').onclick=()=>acidRotate(-1);$('acidRotateRight').onclick=()=>acidRotate(1);
 $('acidElectrons').onchange=()=>{acidState.electrons=$('acidElectrons').checked;acidDraw()};$('acidCompare').onclick=acidCompare;
 $('acidNext').onclick=()=>{const index=acidState.index+1;if(index>=ACID_CHALLENGES.length){$('homeButton').click();return}acidState.index=index;acidState.theory=acidCurrent().theory;acidReset();$('acidTitle').focus()};
 window.addEventListener('pointermove',ev=>{
  const d=acidState.drag;if(!d||!acidVisible())return;
  if(d.kind==='bank'){d.moved ||= Math.hypot(ev.clientX-d.x,ev.clientY-d.y)>8;return}
  const p=acidSvgPoint(ev);d.point=p;
  if(d.kind==='pair')acidState.pairAngle=Math.atan2(p.y-245,p.x-235);
  acidDraw();
 });
 window.addEventListener('pointerup',ev=>{
  const d=acidState.drag;if(!d||!acidVisible())return;acidState.drag=null;
  if(d.kind==='bank'){
   if(d.moved){const rect=$('acidScene').getBoundingClientRect();if(ev.clientX>=rect.left&&ev.clientX<=rect.right&&ev.clientY>=rect.top&&ev.clientY<=rect.bottom){const p=acidSvgPoint(ev);acidPlace(p.x<450?'left':'right',d.key)}}return;
  }
  const p=acidSvgPoint(ev),distance=Math.hypot(p.x-650,p.y-245);
  if(d.kind==='pair'){
   // Rotation near the donor only or a transfer along its facing direction.
   if(distance<=85){const startAngle=Math.atan2(p.y-245,p.x-235);acidState.pairAngle=startAngle;acidAct(distance)}else{acidDraw();acidMessage('Par orientado. Aponte-o para o receptor e use Compartilhar par alinhado, ou arraste o par até ele.')}
  }else acidAct(distance);
 });
 window.addEventListener('pointercancel',()=>{if(acidState.drag){acidState.drag=null;acidDraw()}});
}
initAcids();
