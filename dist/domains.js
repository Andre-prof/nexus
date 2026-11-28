/* Orientação dos domínios livres no plano didático. Ângulos em radianos. */
const COVALENT_MERGE_DISTANCE=124;
const DOMAIN_ALIGNMENT_TOLERANCE=36*Math.PI/180;
function electronDomains(atom,element,bonds,order=1){
 const used=bonds.reduce((n,b)=>n+((b.a===atom.id||b.b===atom.id)?b.order:0),0);
 const free=Math.max(0,element.max-used),groups=[];
 for(let left=free;left>0;left-=order)groups.push({electrons:Math.min(order,left),bonding:true});
 for(let i=0;i<(element.v-element.max)/2;i++)groups.push({electrons:2,bonding:false});
 return groups.map((g,i)=>{const key=`${free}:${order}:${g.bonding?'bond':'lone'}:${i}`,baseAngle=i*2*Math.PI/groups.length;return {...g,key,baseAngle,angle:(atom.rotation??-Math.PI/2)+baseAngle+(atom.domainOffsets?.[key]||0)}});
}
function setDomainAngle(atom,domain,angle){atom.domainOffsets??={};atom.domainOffsets[domain.key]=angle-(atom.rotation??-Math.PI/2)-domain.baseAngle}
function angleDistance(a,b){return Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))}
function alignedDomains(a,b,ea,eb,bonds,order=1){
 const angle=Math.atan2(b.y-a.y,b.x-a.x),tolerance=DOMAIN_ALIGNMENT_TOLERANCE;
 return electronDomains(a,ea,bonds,order).some(d=>d.bonding&&d.electrons>=order&&angleDistance(d.angle,angle)<=tolerance)&&electronDomains(b,eb,bonds,order).some(d=>d.bonding&&d.electrons>=order&&angleDistance(d.angle,angle+Math.PI)<=tolerance);
}
function initialBondOrder(challenge){const orders=new Set((challenge.solution||[]).map(b=>b[2]));return orders.size===1?[...orders][0]:1}
function covalentBondState(a,b,ea,eb,bonds,order){
 const existing=bonds.find(v=>(v.a===a.id&&v.b===b.id)||(v.a===b.id&&v.b===a.id));
 if(existing?.order===order)return {ok:false,message:'Essa ligação já tem a ordem escolhida.'};
 const baseBonds=existing?bonds.filter(v=>v!==existing):bonds;
 const used=id=>baseBonds.reduce((n,v)=>n+((v.a===id||v.b===id)?v.order:0),0);
 if(used(a.id)+order>ea.max||used(b.id)+order>eb.max)return {ok:false,message:'Essa ordem ultrapassa a capacidade de um dos átomos. Confira o seletor acima da bancada.'};
 if(Math.hypot(a.x-b.x,a.y-b.y)>COVALENT_MERGE_DISTANCE)return {ok:false,message:'Os domínios precisam estar alinhados e os átomos próximos. Mova pelo centro para aproximar.'};
 if(!alignedDomains(a,b,ea,eb,baseBonds,order))return {ok:false,message:'Gire os domínios verdes dos dois átomos para que apontem um para o outro. Depois aproxime para mesclar.'};
 return {ok:true,baseBonds,existing};
}
function nearestBondingDomain(a,b,element,bonds,order){
 const angle=Math.atan2(b.y-a.y,b.x-a.x);
 return electronDomains(a,element,bonds,order).filter(d=>d.bonding&&d.electrons>=order).sort((x,y)=>angleDistance(x.angle,angle)-angleDistance(y.angle,angle))[0];
}
function bondFeedback(atoms,bonds,elements,order){
 if(atoms.length<2)return 'Coloque dois átomos na bancada. Depois gire os domínios verdes para voltá-los um ao outro.';
 const pairs=[];
 for(let i=0;i<atoms.length;i++)for(let j=i+1;j<atoms.length;j++){
  const a=atoms[i],b=atoms[j],old=bonds.find(v=>(v.a===a.id&&v.b===b.id)||(v.a===b.id&&v.b===a.id));
  if(old?.order===order)continue;
  const base=old?bonds.filter(v=>v!==old):bonds;
  const da=nearestBondingDomain(a,b,elements[a.el],base,order),db=nearestBondingDomain(b,a,elements[b.el],base,order);
  if(da&&db)pairs.push({a,b,base,da,db,distance:Math.hypot(a.x-b.x,a.y-b.y),ready:covalentBondState(a,b,elements[a.el],elements[b.el],bonds,order).ok});
 }
 if(!pairs.length)return bonds.length?'Ligação formada. Confira sua montagem no botão Verificar montagem.':'Não há domínios disponíveis para essa ordem. Confira os átomos e a ordem escolhida.';
 pairs.sort((a,b)=>Number(b.ready)-Number(a.ready)||a.distance-b.distance);const p=pairs[0];
 if(p.ready)return 'Pronto! O tracejado verde indica que você pode soltar para unir os átomos.';
 if(p.distance>COVALENT_MERGE_DISTANCE)return 'Aproxime mais os átomos movendo pelo centro. Ainda estão fora da distância de união.';
 const angle=Math.atan2(p.b.y-p.a.y,p.b.x-p.a.x);
 const atom=angleDistance(p.da.angle,angle)>DOMAIN_ALIGNMENT_TOLERANCE?p.a:p.b;
 const side=Math.abs(p.a.x-p.b.x)>=Math.abs(p.a.y-p.b.y)?(atom.x<((p.a.x+p.b.x)/2)?'da esquerda':'da direita'):(atom.y<((p.a.y+p.b.y)/2)?'de cima':'de baixo');
 return 'A distância está boa. Gire o domínio verde do átomo '+side+' na direção do outro átomo.';
}
if(typeof module!=='undefined')module.exports={COVALENT_MERGE_DISTANCE,DOMAIN_ALIGNMENT_TOLERANCE,electronDomains,setDomainAngle,angleDistance,alignedDomains,initialBondOrder,covalentBondState,nearestBondingDomain,bondFeedback};
