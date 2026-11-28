/* Transferência introdutória entre átomos; íons compostos já chegam formados. */
function preformedIonicChallenge(challenge,elements){return Object.keys(challenge.atoms).some(s=>elements[s].poly)}
function ionicParticleState(atom,element,bonds,preformed=false,extra=0){
 const exchanged=bonds.reduce((n,b)=>n+((b.a===atom.id||b.b===atom.id)?b.order:0),0)+extra;
 const charge=preformed?element.q:(exchanged===0?0:element.q>0?exchanged:-exchanged);
 if(element.poly)return {charge,exchanged,complete:true,poly:true};
 const complete=preformed||exchanged===Math.abs(element.q);
 return {charge,exchanged,complete,poly:false,electrons:complete?8:element.v-(element.q>0?exchanged:-exchanged),contracted:element.q>0&&complete};
}
function ionicTransferPlan(a,b,elements,bonds,preformed=false){
 const ea=elements[a.el],eb=elements[b.el];
 if(ea.q*eb.q>=0)return {ok:false,message:'Escolha um doador de elétrons e um receptor. Para associar íons, combine sinais opostos.'};
 if(Math.hypot(a.x-b.x,a.y-b.y)>145)return {ok:false,message:'Aproxime os participantes para iniciar a transferência.'};
 if(bonds.some(v=>(v.a===a.id&&v.b===b.id)||(v.a===b.id&&v.b===a.id)))return {ok:false,message:'Esse par já participou da montagem.'};
 const used=id=>bonds.reduce((n,v)=>n+((v.a===id||v.b===id)?v.order:0),0);
 const count=Math.min(Math.abs(ea.q)-used(a.id),Math.abs(eb.q)-used(b.id));
 if(count<=0)return {ok:false,message:'Esse participante já completou sua transferência ou seus pareamentos.'};
 return {ok:true,count,animate:!preformed,from:ea.q>0?a:b,to:ea.q>0?b:a};
}
function ionicAnimationFrame(pending,now){
 let sent=0,arrived=0;const flights=[];
 for(let i=0;i<pending.count;i++){const t=(now-pending.start-i*pending.gap)/pending.duration;if(t>=0)sent++;if(t>=1)arrived++;else if(t>=0)flights.push({index:i,t})}
 return {sent,arrived,flights,done:arrived===pending.count};
}
let ionicTransfer=null,ionicFrameId=null;
function valenceElectronPosition(index,radius=48){const angle=-Math.PI/2+(index%4)*Math.PI/2,off=index<4?-5:5;return {x:radius*Math.cos(angle)-Math.sin(angle)*off,y:radius*Math.sin(angle)+Math.cos(angle)*off}}
function cancelIonicTransfer(){if(ionicFrameId!==null)cancelAnimationFrame(ionicFrameId);ionicFrameId=null;ionicTransfer=null;setIonicBusy(false)}
function setIonicBusy(busy){for(const id of ['check','undo','nextChallenge'])$(id).disabled=busy;for(const button of $('bank').children)button.disabled=busy}
function beginIonicTransfer(plan){
 const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 ionicTransfer={from:plan.from.id,to:plan.to.id,count:plan.count,start:performance.now(),duration:reduce?180:1000,gap:reduce?80:350};
 drag=null;setIonicBusy(true);message('Transferindo '+plan.count+' elétron(s) do átomo doador para o receptor.',false);
 function tick(now){if(!ionicTransfer)return;
  if(ionicAnimationFrame(ionicTransfer,now).done){const p=ionicTransfer;ionicTransfer=null;ionicFrameId=null;bonds.push({a:p.from,b:p.to,order:p.count});setIonicBusy(false);draw();plop(true);message(plan.count+' elétron(s) transferido(s). As cargas dos íons mostram a perda e o ganho de elétrons.',false);return}
  draw();ionicFrameId=requestAnimationFrame(tick);
 }
 ionicFrameId=requestAnimationFrame(tick);
}
function drawIonicParticle(a,e,g){
 const preformed=preformedIonicChallenge(challenge(),ELEMENTS),frame=ionicTransfer?ionicAnimationFrame(ionicTransfer,performance.now()):null;
 const extra=frame?(a.id===ionicTransfer.from?frame.sent:a.id===ionicTransfer.to?frame.arrived:0):0;
 const state=ionicParticleState(a,e,bonds,preformed,extra),color=state.charge===0?e.c:state.charge>0?'#ffaaa0':'#78e3f2';
 g.setAttribute('aria-label',e.name+(state.charge?' '+chargeText(state.charge):' neutro')+(e.poly?' íon composto':' com '+state.electrons+' elétrons na camada de valência'));
 const shell=g.querySelector('.shell');shell.setAttribute('stroke',selected===a.id?'#ffe1a0':color);shell.setAttribute('stroke-opacity',state.contracted?'.18':'.8');
 if(e.poly){
  svg('text',{y:-22,'text-anchor':'middle',fill:color,'font-size':10},g,'ÍON COMPOSTO');
  svg('text',{y:8,'text-anchor':'middle',fill:color,'font-size':20,'font-weight':650},g,(e.symbol||a.el)+chargeText(state.charge));
  svg('text',{y:33,'text-anchor':'middle',fill:'#b9cfd8','font-size':10},g,`${state.exchanged}/${Math.abs(e.q)} pareado`);return;
 }
 const radius=state.contracted?32:48;
 svg('circle',{r:18,fill:color,'fill-opacity':.16},g);
 svg('text',{y:6,'text-anchor':'middle',fill:color,'font-size':20,'font-weight':650},g,a.el);
 if(state.charge)svg('text',{x:23,y:-14,fill:color,'font-size':15,'font-weight':650},g,chargeText(state.charge));
 if(e.q>0){svg('circle',{r:32,fill:'none',stroke:color,'stroke-opacity':state.contracted?'.8':'.18'},g);if(!state.contracted)for(let i=0;i<8;i++){const t=i*Math.PI/4;svg('circle',{cx:32*Math.cos(t),cy:32*Math.sin(t),r:2,fill:color,opacity:.2},g)}}
 for(let i=0;i<state.electrons;i++){const p=valenceElectronPosition(i,radius);
  svg('circle',{cx:p.x,cy:p.y,r:3.8,fill:color,class:'valence-electron'},g)
 }
 svg('text',{y:76,'text-anchor':'middle',fill:state.complete?'#9de8c7':'#a8c3ce','font-size':11},g,state.complete?(state.contracted?'Nova camada externa · 8e⁻':'Octeto completo · 8e⁻'):`${state.electrons}e⁻ na valência`);
}
function drawElectronTransfer(scene){
 if(!ionicTransfer)return;const p=ionicTransfer,from=atoms.find(a=>a.id===p.from),to=atoms.find(a=>a.id===p.to);if(!from||!to)return;
 const frame=ionicAnimationFrame(p,performance.now()),dx=to.x-from.x,dy=to.y-from.y,len=Math.hypot(dx,dy)||1;
 for(const f of frame.flights){
  const sourceIndex=ELEMENTS[from.el].v-bondTotal(from.id,bonds)-1-f.index,targetIndex=ELEMENTS[to.el].v+bondTotal(to.id,bonds)+f.index;
  const point=(atom,index)=>{const p=valenceElectronPosition(index);return {x:atom.x+p.x,y:atom.y+p.y}};
  const start=point(from,sourceIndex),end=point(to,targetIndex),sx=start.x,sy=start.y,ex=end.x,ey=end.y;
  const cx=(from.x+to.x)/2+dy/len*(90+f.index*18),cy=(from.y+to.y)/2-dx/len*(90+f.index*18);
  svg('path',{d:`M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`,fill:'none',stroke:'#f5db86','stroke-width':1.5,'stroke-opacity':.4,'stroke-dasharray':'3 5',class:'electron-arc'},scene);
  const t=f.t,x=(1-t)*(1-t)*sx+2*(1-t)*t*cx+t*t*ex,y=(1-t)*(1-t)*sy+2*(1-t)*t*cy+t*t*ey;
  svg('circle',{cx:x,cy:y,r:10,fill:'#ffe6a2',opacity:.16},scene);svg('circle',{cx:x,cy:y,r:4.5,fill:'#fff0ae',class:'flying-electron'},scene);
 }
}
function ionicHint(){
 if(ionicTransfer)return 'Observe o elétron amarelo percorrendo o arco. As cargas aparecem conforme os elétrons saem e chegam.';
 if(preformedIonicChallenge(challenge(),ELEMENTS))return 'Aqui os íons já estão formados. Preserve os íons compostos inteiros e aproxime cargas opostas para equilibrar a proporção.';
 return 'Comece com átomos neutros. Aproxime um metal e um receptor: os elétrons percorrem um arco e formam os íons. O símbolo identifica o centro do átomo.';
}
if(typeof module!=='undefined')module.exports={preformedIonicChallenge,ionicParticleState,ionicTransferPlan,ionicAnimationFrame};
