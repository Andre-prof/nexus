/* Orientação dos domínios livres no plano didático. Ângulos em radianos. */
const COVALENT_MERGE_DISTANCE=124;
function electronDomains(atom,element,bonds,order=1){
 const used=bonds.reduce((n,b)=>n+((b.a===atom.id||b.b===atom.id)?b.order:0),0);
 const free=Math.max(0,element.max-used),groups=[];
 for(let left=free;left>0;left-=order)groups.push({electrons:Math.min(order,left),bonding:true});
 for(let i=0;i<(element.v-element.max)/2;i++)groups.push({electrons:2,bonding:false});
 return groups.map((g,i)=>({...g,angle:(atom.rotation??-Math.PI/2)+i*2*Math.PI/groups.length}));
}
function angleDistance(a,b){return Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))}
function alignedDomains(a,b,ea,eb,bonds,order=1){
 const angle=Math.atan2(b.y-a.y,b.x-a.x),tolerance=28*Math.PI/180;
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
if(typeof module!=='undefined')module.exports={COVALENT_MERGE_DISTANCE,electronDomains,angleDistance,alignedDomains,initialBondOrder,covalentBondState};
