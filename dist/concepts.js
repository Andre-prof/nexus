/* Original in-game lessons; no external page is needed to read them. */
const NEXUS_LESSONS={
 covalent:{title:'Ligações covalentes',question:'Quantos pares os átomos compartilham?',speech:'Observe os elétrons entre os núcleos. Cada ligação simples corresponde a um par compartilhado; uma dupla tem dois e uma tripla tem três.',equation:'H–H · O=O · N≡N · H–C≡N',activityMode:'cov',sections:[
  ['O par pertence à ligação','Na ligação covalente, os elétrons compartilhados participam da região entre os átomos. No desenho de Lewis, uma linha representa um par. Compartilhar não significa que um átomo transfira definitivamente o elétron ao outro.'],
  ['Simples, dupla e tripla','H₂ tem um par compartilhado. O₂ tem dois, e N₂ tem três. No HCN, o carbono faz uma ligação simples com H e uma tripla com N. Troque o exemplo no desenho para comparar as quantidades de pares.'],
  ['Pares isolados também contam','Os elétrons que não participam de uma ligação podem formar pares isolados. Na água, o oxigênio faz duas ligações simples e conserva dois pares isolados. Na bancada, pares não ligantes aparecem em roxo e os domínios disponíveis para novos contatos aparecem em verde.'],
  ['Dueto e octeto no modelo','Ao contar os elétrons ao redor de cada átomo, um par compartilhado conta para as duas pontas da ligação. O H completa dois elétrons; C, N, O e os demais participantes seguem as capacidades introdutórias cadastradas nos desafios. Dueto e octeto ajudam a explicar esses exemplos, mas não são regras universais sem exceções.'],
  ['Como construir no NEXUS','Arraste um domínio verde para girá-lo independentemente. A borda gira o conjunto de elétrons; o centro move toda a estrutura conectada. Aproxime domínios voltados um para o outro: o tracejado aparece quando o contato pode formar uma ligação. O seletor agrupa elétrons, sem impor a mesma ordem a todas as ligações.']
 ],remember:'Os desenhos organizam ligações e pares eletrônicos em duas dimensões. A água não é linear e o metano não é plano: a estrutura de Lewis não substitui a geometria molecular em 3D.'},
 ionic:{title:'Ligações iônicas',question:'Como as cargas determinam a proporção?',speech:'Acompanhe a perda e o ganho de elétrons. Depois confira quantos íons positivos e negativos são necessários para que a carga total seja zero.',equation:'Na⁺ : Cl⁻ = 1 : 1  ·  Mg²⁺ : Cl⁻ = 1 : 2',activityMode:'ion',sections:[
  ['Do átomo ao íon','Perder elétrons produz um cátion, de carga positiva. Ganhar elétrons produz um ânion, de carga negativa. Na formação representada por Na e Cl, um elétron sai do sódio e chega ao cloro, formando Na⁺ e Cl⁻. Troque Antes e Depois para comparar.'],
  ['O que mantém os íons associados','A ligação iônica envolve atração eletrostática entre cargas opostas. No sólido, muitos íons se organizam em um retículo, não em pares de moléculas isoladas de NaCl. O arco da bancada é uma animação didática da transferência, e não a trajetória física real do elétron.'],
  ['Uma proporção que neutraliza cargas','Na⁺ e Cl⁻ combinam na proporção 1:1. Mg²⁺ exige dois Cl⁻, na proporção 1:2: +2 −1 −1 = 0. Cada cloro recebe um elétron; o magnésio perde dois. Ao perder sua camada externa, o cátion pode passar a mostrar a camada anterior completa como a nova valência.'],
  ['Íons compostos continuam inteiros','OH⁻, NO₃⁻ e SO₄²⁻ são grupos com ligações internas e carga total. Em Ca(OH)₂, um Ca²⁺ se associa a dois OH⁻. Os parênteses indicam que o índice multiplica o grupo inteiro. O NEXUS fornece esses grupos já formados; não ocorre uma nova transferência para montá-los nesse desafio.'],
  ['Como construir no NEXUS','Nos níveis iniciais, adicione átomos neutros e aproxime doador e receptor para observar a transferência. Nos níveis com íons compostos, combine espécies já carregadas e preserve os grupos. As conexões iônicas registram associação de cargas; duas unidades de carga não significam uma ligação covalente dupla.']
 ],remember:'Formar íons a partir de átomos neutros é diferente de dissolver um sal que já contém íons. Em água, esses íons podem ficar hidratados; conheça também a página de hidratação.'},
 arrhenius:{title:'Arrhenius',question:'O que a substância faz na água?',speech:'Comece pelo meio aquoso. Observe quais espécies aparecem quando a substância é adicionada à água.',equation:'HCl + H₂O → H₃O⁺ + Cl⁻',theory:'arrhenius',example:['chloride','hydronium'],sections:[
  ['Ácido e base em água','Um ácido de Arrhenius aumenta a concentração de H₃O⁺ no meio aquoso. Uma base aumenta a concentração de OH⁻. Nos primeiros desafios, usamos hidróxidos para observar o fornecimento direto de OH⁻ por dissociação.'],
  ['Ionização e dissociação','HCl molecular reage com água: o cloro fica com o par da ligação e o próton se associa à água, formando H₃O⁺. Já o NaOH é um composto iônico; ao dissolver, seus íons Na⁺ e OH⁻ se dispersam. Essa dissolução não transfere elétrons de um átomo para outro.'],
  ['Neutralização','H₃O⁺ + OH⁻ → 2 H₂O. Na mistura de soluções de HCl e NaOH, Na⁺ e Cl⁻ permanecem hidratados como íons espectadores. Não aparece automaticamente um cristal ou uma molécula de NaCl.'],
  ['O que observar no NEXUS','Compare HCl, NaOH e NaCl. A presença de íons por si só não torna toda substância um ácido ou uma base. A proporção mostrada para Ca(OH)₂ se refere à parte dissolvida; sua solubilidade é limitada.']
 ],remember:'H⁺(aq) é uma abreviação usual. Em água, o próton está solvatado; nesta atividade, ele é representado por H₃O⁺.'},
 bronsted:{title:'Brønsted–Lowry',question:'Quem doa e quem recebe H⁺?',speech:'Siga o próton. O ácido o doa e a base o recebe. Os elétrons da ligação rompida ficam no doador.',equation:'H₂O + NH₃ ⇌ OH⁻ + NH₄⁺',theory:'bronsted',example:['hydroxide','ammonium'],sections:[
  ['Dois papéis em uma transformação','O ácido de Brønsted–Lowry doa um próton, H⁺, e a base o recebe. Esses papéis são identificados na reação: uma mesma espécie pode ter papéis diferentes conforme seu parceiro.'],
  ['Pares conjugados','H₂O e OH⁻ formam um par conjugado, assim como NH₄⁺ e NH₃. Os membros de um par diferem por um H⁺. Perder H⁺ reduz a carga em uma unidade; recebê-lo aumenta a carga em uma unidade. Uma base conjugada não precisa ser negativa: NH₄⁺ pode perder H⁺ e formar NH₃ neutra.'],
  ['Água que doa e que recebe','Na reação com HCl, a água recebe H⁺. Na reação com NH₃, ela pode doar H⁺. Por isso é anfiprótica. Na autoionização, duas águas podem formar H₃O⁺ e OH⁻, mas a fração ionizada é muito pequena.'],
  ['O significado da seta dupla','H₂O + NH₃ ⇌ OH⁻ + NH₄⁺ representa um equilíbrio. Nas condições usuais, os reagentes predominam. A animação destaca um evento para mostrar o mecanismo; não significa que todas as moléculas tenham reagido.']
 ],remember:'Puxar H⁺ não é puxar um átomo neutro de hidrogênio. O próton é transferido sem levar o par eletrônico da ligação.'},
 lewis:{title:'Lewis',question:'De onde vem o par da nova ligação?',speech:'Agora acompanhe dois elétrons juntos. A base fornece o par que será compartilhado com o ácido na nova ligação.',equation:'NH₃ + BF₃ → H₃N→BF₃',theory:'lewis',example:['adduct'],sections:[
  ['Um olhar para o par eletrônico','Uma base de Lewis doa um par de elétrons para formar uma ligação; um ácido de Lewis recebe esse par. A formação da ligação não exige transferência de um próton.'],
  ['O nitrogênio e o boro','NH₃ tem um par isolado no nitrogênio. Em BF₃, o boro tem seis elétrons ao redor e pode receber esse par. No NEXUS, gire o domínio verde para o boro e compartilhe o par para formar a conexão N–B.'],
  ['O que a seta e as cargas querem dizer','A seta N→B indica a origem do par compartilhado. A estrutura do aduto tem carga formal +1 em N e −1 em B, com carga total zero. Carga formal é uma contabilidade da estrutura de Lewis; não descreve, sozinha, a distribuição real de carga.'],
  ['O próton também pode receber um par','NH₃ + H⁺ → NH₄⁺ e H₂O + H⁺ → H₃O⁺ destacam uma ligação formada com um par isolado. Em NH₄⁺ as quatro ligações N–H são equivalentes. O H⁺ isolado é uma simplificação desta etapa; em água ele está solvatado.']
 ],remember:'Doar um par para uma ligação não é a mesma coisa que transferir elétrons e produzir íons separados, como na representação de formação iônica.'},
 hydration:{title:'Hidratação dos íons',question:'Qual lado da água aponta para o íon?',speech:'A água é angular e polar. Veja como o sinal do íon muda a orientação das moléculas ao seu redor.',equation:'O: δ−  ·  H: δ+  ·  H–O–H ≈ 104,5°',theory:'arrhenius',example:['sodium'],sections:[
  ['Uma molécula angular e polar','O oxigênio atrai mais os elétrons das ligações O–H. Ele apresenta carga parcial negativa, δ−, enquanto os hidrogênios apresentam carga parcial positiva, δ+. A geometria angular faz com que a molécula tenha um dipolo resultante. Essas cargas parciais não tornam a água um íon.'],
  ['Ao redor de um cátion','O lado do oxigênio, δ−, fica preferencialmente voltado para o íon positivo. Os hidrogênios apontam mais para fora da camada de hidratação. Troque o íon no desenho para comparar.'],
  ['Ao redor de um ânion','O lado dos hidrogênios, δ+, fica preferencialmente voltado para o íon negativo. As águas continuam sendo moléculas neutras; a orientação representa a interação íon–dipolo.'],
  ['Uma camada esquemática','As moléculas de água da solução se movem e trocam de posição. O anel do NEXUS mostra a orientação preferencial, não uma estrutura rígida nem um número universal de águas de coordenação. Em água, o próton é representado inicialmente como H₃O⁺; a estrutura real da solvatação do próton é mais complexa.']
 ],remember:'Hidratação é a solvatação pela água. Ela envolve atração e orientação das moléculas do solvente, sem criar uma ligação covalente comum entre cada água e o íon neste desenho.'}
};
let conceptOrigin=null;
function showConcept(topic,push=true){
 if(!NEXUS_LESSONS[topic])return;
 if(ionicTransfer&&!$('game').hidden){message('Aguarde a transferência terminar antes de abrir a explicação.',false);return}
 if(acidState.phase==='animating'&&acidVisible()){acidMessage('Aguarde a transformação terminar antes de abrir a explicação.');return}
 if($('conceptGame').hidden){
  conceptOrigin={screen:acidVisible()?'acidGame':!$('game').hidden?'game':'welcome',scroll:window.scrollY,focus:document.activeElement};
 }
 $('welcome').hidden=true;$('game').hidden=true;$('acidGame').hidden=true;$('conceptGame').hidden=false;$('homeButton').hidden=false;$('help').hidden=true;
 const lesson=NEXUS_LESSONS[topic];$('conceptTitle').textContent=lesson.title;$('conceptQuestion').textContent=lesson.question;$('conceptSpeech').textContent=lesson.speech;
 $('conceptEquation').textContent=lesson.equation;$('conceptRemember').textContent=lesson.remember;$('conceptSections').replaceChildren();
 for(const [title,text]of lesson.sections){const section=document.createElement('section'),h=document.createElement('h3'),p=document.createElement('p');h.textContent=title;p.textContent=text;section.append(h,p);$('conceptSections').append(section)}
 for(const button of $('conceptTopics').children){const active=button.dataset.topic===topic;button.classList.toggle('active',active);button.setAttribute('aria-pressed',active)}
 $('conceptHydrationControls').hidden=topic!=='hydration';
 $('conceptBondControls').hidden=topic!=='covalent';$('conceptIonicControls').hidden=topic!=='ionic';
 $('conceptTry').textContent=lesson.activityMode&&conceptOrigin?.screen==='game'&&mode===lesson.activityMode?'Voltar à minha montagem':'Experimentar na atividade';
 $('conceptTry').onclick=()=>{
  const preserve=lesson.activityMode&&conceptOrigin?.screen==='game'&&mode===lesson.activityMode;
  hideConcept(false);
  if(!preserve){
   if(lesson.activityMode){acidCancel();$('acidGame').hidden=true;openActivity(lesson.activityMode)}
   else{openAcids();acidState.theory=lesson.theory;acidState.index=ACID_CHALLENGES.findIndex(c=>c.theory===lesson.theory);acidReset()}
  }
  history.replaceState({},'',location.pathname+location.search);
 };
 drawConceptExample(topic,'sodium');
 if(push)history.pushState({},'','#conceitos/'+topic);
 window.scrollTo(0,0);$('conceptTitle').focus({preventScroll:true});
}
function drawConceptExample(topic,ion){
 const scene=$('conceptScene');scene.replaceChildren();const lesson=NEXUS_LESSONS[topic];
 if(topic==='covalent'){drawCovalentLesson(ion==='sodium'?'H₂':ion);return}
 if(topic==='ionic'){drawIonicLesson(ion==='sodium'?'NaCl':ion,false);return}
 scene.setAttribute('viewBox',topic==='hydration'?'160 0 330 330':'0 0 650 330');
 const keys=topic==='hydration'?[ion]:lesson.example;
 keys.forEach((key,i)=>{
  const x=keys.length===1?325:165+i*320;
  if(topic==='hydration'||topic==='arrhenius'||topic==='bronsted')acidHydration(key,scene,x,155);
  acidMolecule(key,scene,x,155,key==='adduct'?1.05:key==='hydroxide'?.85:1);
  svg('text',{x,y:310,'text-anchor':'middle',fill:'#d6f5ff','font-size':23},scene,ACID_SPECIES[key].formula);
 });
 if(topic==='hydration'){
  $('conceptIonPositive').setAttribute('aria-pressed',ion==='sodium');$('conceptIonNegative').setAttribute('aria-pressed',ion==='chloride');
  $('conceptExampleCaption').textContent=ion==='sodium'?'Cátion: oxigênios δ− voltados para Na⁺.':'Ânion: hidrogênios δ+ voltados para Cl⁻.';
 }else $('conceptExampleCaption').textContent='Representação didática em duas dimensões. As espécies e suas cargas estão indicadas no desenho.';
}
function drawCovalentLesson(formula){
 const scene=$('conceptScene'),c=CHALLENGES.cov.find(c=>c.formula===formula);scene.replaceChildren();scene.setAttribute('viewBox','0 0 650 330');
 const sample=Object.entries(c.atoms).flatMap(([el,n])=>Array.from({length:n},()=>({el,id:0})));
 sample.forEach((a,i)=>a.id=i);const links=c.solution.map(([a,b,order])=>({a,b,order})),points=resultLayout(sample,links);
 const xs=points.map(a=>a.x),ys=points.map(a=>a.y),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
 const scale=Math.min(1.2,470/(Math.max(...xs)-Math.min(...xs)||1),160/(Math.max(...ys)-Math.min(...ys)||1));
 for(const a of points){a.x=325+(a.x-cx)*scale;a.y=150+(a.y-cy)*scale}
 for(const b of links){const a=points.find(a=>a.id===b.a),d=points.find(a=>a.id===b.b),dx=d.x-a.x,dy=d.y-a.y,length=Math.hypot(dx,dy);
  for(let i=0;i<b.order;i++){
   const off=(i-(b.order-1)/2)*9;
   svg('line',{x1:a.x+dx/length*24-dy/length*off,y1:a.y+dy/length*24+dx/length*off,x2:d.x-dx/length*24-dy/length*off,y2:d.y-dy/length*24+dx/length*off,stroke:'#b8eaf2','stroke-width':2,'data-lesson-bond':b.order},scene);
   for(const shift of [-3,3])svg('circle',{cx:(a.x+d.x)/2-dy/length*(off+shift),cy:(a.y+d.y)/2+dx/length*(off+shift),r:2.8,fill:'#7af2dd','data-shared-electron':'true'},scene);
  }
 }
 for(const a of points){
  const color=ELEMENTS[a.el].c;svg('circle',{cx:a.x,cy:a.y,r:22,fill:color,'fill-opacity':.1,stroke:color,'stroke-width':1.2},scene);
  svg('text',{x:a.x,y:a.y+7,'text-anchor':'middle',fill:color,'font-size':22,'font-weight':650},scene,a.el);
  for(const angle of lonePairAngles(a,points,links,ELEMENTS))for(const off of [-3.5,3.5])svg('circle',{cx:a.x+Math.cos(angle)*33-Math.sin(angle)*off,cy:a.y+Math.sin(angle)*33+Math.cos(angle)*off,r:2.8,fill:'#d2c2ff','data-lone-electron':'true'},scene);
 }
 svg('text',{x:325,y:305,'text-anchor':'middle',fill:'#d6f5ff','font-size':23},scene,c.formula+' · '+c.name);
 const pairCount=links.reduce((n,b)=>n+b.order,0);
 $('conceptExampleCaption').textContent=`${pairCount} par(es) compartilhado(s) em verde. Pares isolados em roxo. Desenho de Lewis em 2D, sem representar os ângulos reais da molécula.`;
 for(const b of $('conceptBondControls').children)b.setAttribute('aria-pressed',b.dataset.formula===formula);
}
function drawIonicLesson(formula,after){
 const scene=$('conceptScene');scene.replaceChildren();scene.setAttribute('viewBox','0 0 650 330');scene.dataset.ionicExample=formula;
 const samples={NaCl:['Na','Cl'],'MgCl₂':['Cl','Mg','Cl'],'Ca(OH)₂':['OH','Ca','OH']},keys=samples[formula],compound=formula==='Ca(OH)₂';
 if(compound)after=true;
 keys.forEach((key,i)=>{
  const e=ELEMENTS[key],x=keys.length===2?200+i*250:135+i*190,y=145,color=e.c;
  const group=svg('g',{'data-lesson-ion':key,'data-charge':after?e.q:0},scene);
  svg('circle',{cx:x,cy:y,r:e.poly?47:34,fill:color,'fill-opacity':.1,stroke:color,'stroke-width':1.5},group);
  svg('text',{x,y:y+8,'text-anchor':'middle',fill:color,'font-size':e.poly?22:25,'font-weight':650},group,e.symbol||key);
  if(after)svg('text',{x:x+28,y:y-29,fill:color,'font-size':18},group,chargeText(e.q));
  if(!e.poly){
   const electrons=after?8:e.v;
   for(let j=0;j<electrons;j++){const a=-Math.PI/2+j*2*Math.PI/electrons;svg('circle',{cx:x+Math.cos(a)*44,cy:y+Math.sin(a)*44,r:3,fill:color,'data-lesson-electron':'true'},group)}
  }
  svg('text',{x,y:245,'text-anchor':'middle',fill:'#ceeaf5','font-size':19},scene,(e.symbol||key)+(after?chargeText(e.q):' · neutro'));
  if(e.poly)svg('text',{x,y:274,'text-anchor':'middle',fill:'#a7c8d9','font-size':15},scene,'grupo inteiro');
 });
 if(!compound&&!after){
  const defs=svg('defs',{},scene),marker=svg('marker',{id:'concept-electron-arrow',viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:6,markerHeight:6,orient:'auto'},defs);
  svg('path',{d:'M 0 0 L 10 5 L 0 10 Z',fill:'#8fe9dc'},marker);
  const paths=formula==='NaCl'?[[225,425,'1 e⁻']]:[[300,165,'1 e⁻'],[350,490,'1 e⁻']];
  for(const [x1,x2,label]of paths){svg('path',{d:`M ${x1} 90 Q ${(x1+x2)/2} 35 ${x2} 90`,fill:'none',stroke:'#8fe9dc','stroke-width':2,'stroke-dasharray':'4 6','marker-end':'url(#concept-electron-arrow)'},scene);svg('text',{x:(x1+x2)/2,y:48,'text-anchor':'middle',fill:'#8fe9dc','font-size':16},scene,label)}
 }
 $('conceptIonicBefore').disabled=compound;$('conceptIonicAfter').disabled=compound;
 $('conceptIonicBefore').setAttribute('aria-pressed',!after);$('conceptIonicAfter').setAttribute('aria-pressed',after);
 for(const b of $('conceptIonicExamples').children)b.setAttribute('aria-pressed',b.dataset.formula===formula);
 $('conceptExampleCaption').textContent=compound?'Um Ca²⁺ e dois OH⁻: +2 −1 −1 = 0. Os grupos já chegam carregados e permanecem inteiros.':after?'Cargas formadas e proporção equilibrada. O cátion mostra a camada anterior completa como nova valência; ela não foi criada pela transferência.':'Átomos neutros e elétrons da camada de valência. A guia indica para onde cada elétron será transferido.';
}
function hideConcept(update=true){
 if($('conceptGame').hidden)return;
 $('conceptGame').hidden=true;$('help').hidden=false;const origin=conceptOrigin||{screen:'welcome',scroll:0};$(origin.screen).hidden=false;$('homeButton').hidden=origin.screen==='welcome';
 if(update)history.replaceState({},'',location.pathname+location.search);
 window.scrollTo(0,origin.scroll);origin.focus?.focus?.({preventScroll:true});conceptOrigin=null;
}
function initConcepts(){
 $('bondConceptButton').onclick=()=>showConcept(mode==='cov'?'covalent':'ionic');
 for(const button of document.querySelectorAll('[data-open-concept]'))button.onclick=()=>showConcept(button.dataset.openConcept);
 for(const button of $('conceptTopics').children)button.onclick=()=>showConcept(button.dataset.topic);
 $('conceptBack').onclick=()=>hideConcept();
 $('conceptIonPositive').onclick=()=>drawConceptExample('hydration','sodium');$('conceptIonNegative').onclick=()=>drawConceptExample('hydration','chloride');
 for(const button of $('conceptBondControls').children)button.onclick=()=>drawConceptExample('covalent',button.dataset.formula);
 for(const button of $('conceptIonicExamples').children)button.onclick=()=>{ $('conceptScene').dataset.ionicExample=button.dataset.formula;drawIonicLesson(button.dataset.formula,false) };
 $('conceptIonicBefore').onclick=()=>drawIonicLesson($('conceptScene').dataset.ionicExample||'NaCl',false);
 $('conceptIonicAfter').onclick=()=>drawIonicLesson($('conceptScene').dataset.ionicExample||'NaCl',true);
 const home=$('homeButton').onclick;$('homeButton').onclick=()=>{if(!$('conceptGame').hidden){$('conceptGame').hidden=true;$('help').hidden=false;conceptOrigin=null;history.replaceState({},'',location.pathname+location.search)}home()};
 window.addEventListener('popstate',()=>{const topic=location.hash.match(/^#conceitos\/(\w+)$/)?.[1];if(NEXUS_LESSONS[topic])showConcept(topic,false);else hideConcept(false)});
 const topic=location.hash.match(/^#conceitos\/(\w+)$/)?.[1];if(NEXUS_LESSONS[topic])showConcept(topic,false);
}
initConcepts();
