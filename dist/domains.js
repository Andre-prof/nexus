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
function covalentBondState(a,b,ea,eb,bonds,order){return covalentContactPlan(a,b,ea,eb,bonds,order)}
function nearestBondingDomain(a,b,element,bonds,order,minimum=order){
 const angle=Math.atan2(b.y-a.y,b.x-a.x);
 return electronDomains(a,element,bonds,order).filter(d=>d.bonding&&d.electrons>=minimum).sort((x,y)=>angleDistance(x.angle,angle)-angleDistance(y.angle,angle))[0];
}
function covalentContactPlan(a,b,ea,eb,bonds,grouping=1){
 const distance=Math.hypot(a.x-b.x,a.y-b.y);
 if(distance>COVALENT_MERGE_DISTANCE)return {ok:false,message:'Aproxime os átomos movendo pelo centro.'};
 const angle=Math.atan2(b.y-a.y,b.x-a.x),tolerance=DOMAIN_ALIGNMENT_TOLERANCE;
 const domainsA=electronDomains(a,ea,bonds,grouping).filter(d=>d.bonding&&angleDistance(d.angle,angle)<=tolerance);
 const domainsB=electronDomains(b,eb,bonds,grouping).filter(d=>d.bonding&&angleDistance(d.angle,angle+Math.PI)<=tolerance);
 const total=ds=>ds.reduce((n,d)=>n+d.electrons,0),added=Math.min(total(domainsA),total(domainsB));
 if(!added)return {ok:false,message:'Alinhe domínios verdes disponíveis nos dois átomos. A ligação usa os elétrons alinhados, independentemente do agrupamento escolhido.'};
 const existing=bonds.find(v=>(v.a===a.id&&v.b===b.id)||(v.a===b.id&&v.b===a.id)),order=(existing?.order||0)+added;
 if(order>3)return {ok:false,message:'Este modelo permite até três pares na mesma ligação.'};
 return {ok:true,domainsA,domainsB,added,order,existing,baseBonds:existing?bonds.filter(v=>v!==existing):bonds};
}
function bondFeedback(atoms,bonds,elements,order){
 if(atoms.length<2)return 'Coloque dois átomos na bancada. Depois gire os domínios verdes para voltá-los um ao outro.';
 const pairs=[];
 for(let i=0;i<atoms.length;i++)for(let j=i+1;j<atoms.length;j++){
  const a=atoms[i],b=atoms[j],old=bonds.find(v=>(v.a===a.id&&v.b===b.id)||(v.a===b.id&&v.b===a.id));

  const base=bonds;
  const da=nearestBondingDomain(a,b,elements[a.el],base,order,1),db=nearestBondingDomain(b,a,elements[b.el],base,order,1);
  if(da&&db)pairs.push({a,b,base,da,db,distance:Math.hypot(a.x-b.x,a.y-b.y),ready:covalentContactPlan(a,b,elements[a.el],elements[b.el],bonds,order).ok});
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
if(typeof module!=='undefined')module.exports={COVALENT_MERGE_DISTANCE,DOMAIN_ALIGNMENT_TOLERANCE,electronDomains,setDomainAngle,angleDistance,alignedDomains,initialBondOrder,covalentBondState,covalentContactPlan,nearestBondingDomain,bondFeedback};

