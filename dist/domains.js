/* Orientação dos domínios livres no plano didático. Ângulos em radianos. */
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
if(typeof module!=='undefined')module.exports={electronDomains,angleDistance,alignedDomains};
