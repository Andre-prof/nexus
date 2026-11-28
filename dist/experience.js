/* Guidance and a separate, non-destructive result view. */
let tutorialStep=0;
const tutorialContent={
 cov:[['Escolha os átomos','Leia a fórmula e toque nos elementos do banco para colocá-los na bancada. Você pode mover cada conjunto pelo centro.'],['Gire os elétrons verdes','Arraste um domínio verde para girar só ele. A borda gira o conjunto de elétrons. Os pares roxos são não ligantes.'],['Aproxime e confira','Aponte domínios verdes um para o outro e aproxime os átomos. Quando aparecer o tracejado, solte para ligar. Depois, verifique a montagem.']],
 ion:[['Escolha os participantes','Leia a fórmula e adicione as espécies do banco. Nos desafios iniciais, os átomos começam neutros.'],['Observe a transferência','Aproxime um doador e um receptor. O arco mostra a transferência de elétrons e as cargas aparecem durante o movimento.'],['Equilibre as proporções','Com íons compostos, preserve os grupos: eles já chegam carregados. Combine cargas opostas e verifique a montagem.']]
};
function renderTutorial(){
 const [title,text]=tutorialContent[mode][tutorialStep];
 $('tutorialProgress').textContent=`Guia rápido · ${tutorialStep+1} de 3`;
 $('tutorialTitle').textContent=title;$('tutorialText').textContent=text;
 $('tutorialNext').textContent=tutorialStep===2?'Concluir guia':'Continuar';
}
function showTutorial(force=false){
 let seen=false;try{seen=localStorage.getItem('nexus-tutorial-'+mode)==='done'}catch{}
 if(!force&&seen){$('quickGuide').hidden=true;return}
 tutorialStep=0;$('quickGuide').hidden=false;renderTutorial();
}
function dismissTutorial(){
 $('quickGuide').hidden=true;try{localStorage.setItem('nexus-tutorial-'+mode,'done')}catch{}
}
function hideResultPanel(){$('structureResult').hidden=true}
function organizeBoard(){
 if(mode!=='cov')return;
 const points=organizedBoardLayout(atoms,bonds);
 for(const a of atoms){
  const p=points.find(v=>v.id===a.id);a.x=p.x;a.y=p.y;
  a.rotation=0;a.domainOffsets={};
  const angles=lonePairAngles(a,points,bonds,ELEMENTS);
  electronDomains(a,ELEMENTS[a.el],bonds,Number($('order').value)).filter(d=>!d.bonding).forEach((d,i)=>setDomainAngle(a,d,angles[i]));
 }
 selected=null;selectedDomain=null;drag=null;draw();
}
function drawStructureResult(){
 const scene=$('resultScene');scene.replaceChildren();
 $('resultFormula').textContent=challenge().formula;
 $('resultName').textContent=challenge().name;
 $('lonePairsControl').hidden=mode!=='cov';
 $('resultRepresentation').textContent=mode==='cov'?'Estrutura de Lewis · desenho em duas dimensões':'Proporção de íons · unidade de fórmula';
 $('resultExplanation').textContent=mode==='cov'?'As linhas representam pares compartilhados. A montagem na bancada também foi organizada, preservando seus átomos e ligações. Os desenhos são planos e não representam a geometria molecular em 3D.':'Cada grupo permanece inteiro e as cargas se equilibram. Este conjunto mostra a proporção da fórmula, não uma molécula isolada nem o retículo cristalino do sólido.';
 if(mode==='ion'){
  const sorted=[...atoms].sort((a,b)=>ELEMENTS[b.el].q-ELEMENTS[a.el].q),cols=Math.min(sorted.length,4),rows=Math.ceil(sorted.length/cols);
  scene.setAttribute('viewBox',`-75 -65 ${cols*150} ${rows*130}`);
  sorted.forEach((a,i)=>{const e=ELEMENTS[a.el],x=i%cols*150,y=Math.floor(i/cols)*130,c=e.q>0?'#ffb49b':'#8eeaf5';
   svg('circle',{cx:x,cy:y,r:47,fill:c,'fill-opacity':.08,stroke:c,'stroke-width':1.5},scene);
   svg('text',{x,y:y+7,'text-anchor':'middle',fill:c,'font-size':22},scene,(e.symbol||a.el)+chargeText(e.q));
  });return;
 }
 const points=resultLayout(atoms,bonds),xs=points.map(a=>a.x),ys=points.map(a=>a.y);
 const minx=Math.min(...xs)-65,miny=Math.min(...ys)-65,w=Math.max(...xs)-minx+65,he=Math.max(...ys)-miny+65;
 scene.setAttribute('viewBox',`${minx} ${miny} ${w} ${he}`);
 for(const b of bonds){
  const a=points.find(v=>v.id===b.a),c=points.find(v=>v.id===b.b),dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy)||1;
  for(let i=0;i<b.order;i++){const off=(i-(b.order-1)/2)*7;
   svg('line',{x1:a.x+dx/d*22-dy/d*off,y1:a.y+dy/d*22+dx/d*off,x2:c.x-dx/d*22-dy/d*off,y2:c.y-dy/d*22+dx/d*off,stroke:'#c3f5ff','stroke-width':2.5,'stroke-linecap':'round'},scene);
  }
 }
 for(const a of points){
  svg('text',{x:a.x,y:a.y+9,'text-anchor':'middle',fill:ELEMENTS[a.el].c,'font-size':27,'font-weight':650},scene,a.el);
  if($('showLonePairs').checked)for(const angle of lonePairAngles(a,points,bonds,ELEMENTS))for(const offset of [-4,4]){
   svg('circle',{cx:a.x+Math.cos(angle)*31-Math.sin(angle)*offset,cy:a.y+Math.sin(angle)*31+Math.cos(angle)*offset,r:2.7,fill:'#d2c2ff'},scene);
  }
 }
}
function showResultPanel(){drawStructureResult();$('structureResult').hidden=false}
function initExperience(){
 $('tutorialNext').onclick=()=>{if(tutorialStep===2)dismissTutorial();else{tutorialStep++;renderTutorial()}};
 $('tutorialDismiss').onclick=dismissTutorial;
 $('quickGuideButton').onclick=()=>showTutorial(true);
 $('showLonePairs').onchange=drawStructureResult;
}
