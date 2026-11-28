const assert=require('node:assert/strict');
const {ELEMENTS,CHALLENGES}=require('./dist/chemistry.js');
const {electronDomains,setDomainAngle,alignedDomains,angleDistance,initialBondOrder,covalentBondState}=require('./dist/domains.js');
const a={id:1,x:100,y:100,rotation:0},b={id:2,x:210,y:100,rotation:Math.PI};
assert(alignedDomains(a,b,ELEMENTS.H,ELEMENTS.H,[],1));
assert(!alignedDomains({...a,rotation:Math.PI/2},b,ELEMENTS.H,ELEMENTS.H,[],1));
assert(!alignedDomains(a,{...b,rotation:0},ELEMENTS.H,ELEMENTS.H,[],1));
assert(alignedDomains(a,b,ELEMENTS.O,ELEMENTS.O,[],2));
assert(alignedDomains(a,b,ELEMENTS.N,ELEMENTS.N,[],3));
assert(!alignedDomains(a,b,ELEMENTS.H,ELEMENTS.H,[],2));
assert(!alignedDomains(a,b,ELEMENTS.H,ELEMENTS.H,[{a:1,b:2,order:1}],1));
assert(angleDistance(Math.PI-.01,-Math.PI+.01)<.03);
assert.equal(electronDomains(a,ELEMENTS.O,[],1).filter(d=>!d.bonding).length,2);
const oxygen=CHALLENGES.cov.find(c=>c.formula==='O₂');
assert.equal(initialBondOrder(oxygen),2);
assert.equal(initialBondOrder(CHALLENGES.cov.find(c=>c.formula==='N₂')),3);
assert.equal(initialBondOrder(CHALLENGES.cov.find(c=>c.formula==='H₂O')),1);
assert.equal(initialBondOrder(CHALLENGES.cov.find(c=>c.formula==='HCN')),1);
const oldSingle=[{a:1,b:2,order:1}];
const upgrade=covalentBondState(a,b,ELEMENTS.O,ELEMENTS.O,oldSingle,2);
assert(upgrade.ok,'O−O pode ser corrigido para O=O sem desfazer a montagem');
assert.equal(upgrade.baseBonds.length,0);
assert.equal(oldSingle.length,1,'planejamento não remove ligação antes de validar');
assert(!covalentBondState({...a,rotation:Math.PI/2},b,ELEMENTS.O,ELEMENTS.O,oldSingle,2).ok);
assert(!covalentBondState(a,b,ELEMENTS.H,ELEMENTS.H,oldSingle,2).ok);
assert(!covalentBondState(a,{...b,x:400},ELEMENTS.O,ELEMENTS.O,[],2).ok);
assert(covalentBondState({...a,rotation:34*Math.PI/180},{...b,rotation:146*Math.PI/180},ELEMENTS.O,ELEMENTS.O,[],2).ok,'alinhamento aproximado recebe encaixe');
assert(!covalentBondState({...a,rotation:45*Math.PI/180},b,ELEMENTS.O,ELEMENTS.O,[],2).ok,'fora da tolerância continua recusado');
const carbon={id:10,x:100,y:100,rotation:-Math.PI/2};
const before=electronDomains(carbon,ELEMENTS.C,[],1);setDomainAngle(carbon,before[0],Math.PI/6);
const after=electronDomains(carbon,ELEMENTS.C,[],1);assert(angleDistance(after[0].angle,Math.PI/6)<1e-9);assert.equal(carbon.rotation,-Math.PI/2);
for(let i=1;i<before.length;i++)assert.equal(after[i].angle,before[i].angle,'outros domínios preservados');
const hcnBonds=[{a:10,b:11,order:1}],nitrogen={id:12,x:210,y:100,rotation:-Math.PI/2};
const cTriple=electronDomains(carbon,ELEMENTS.C,hcnBonds,3).find(d=>d.bonding),nTriple=electronDomains(nitrogen,ELEMENTS.N,hcnBonds,3).find(d=>d.bonding);
setDomainAngle(carbon,cTriple,0);setDomainAngle(nitrogen,nTriple,Math.PI);assert(covalentBondState(carbon,nitrogen,ELEMENTS.C,ELEMENTS.N,hcnBonds,3).ok);assert.equal(hcnBonds[0].order,1,'ligação C−H preservada');
// Every connection in every target must remain possible after previous bonds,
// with a rotation chosen to orient an available domain toward the new partner.
let connections=0;
for(const c of CHALLENGES.cov){
 const atoms=Object.entries(c.atoms).flatMap(([el,n])=>Array.from({length:n},()=>({el})));atoms.forEach((a,i)=>Object.assign(a,{id:i,x:100,y:100,rotation:0}));
 const bonds=[];
 for(const [i,j,order]of c.solution){
  const left=atoms[i],right=atoms[j];right.x=left.x+110;right.y=left.y;
  const ld=electronDomains(left,ELEMENTS[left.el],bonds,order).find(d=>d.bonding&&d.electrons>=order);
  const rd=electronDomains(right,ELEMENTS[right.el],bonds,order).find(d=>d.bonding&&d.electrons>=order);
  assert(ld&&rd,c.formula+' domaines disponibles');left.rotation-=ld.angle;right.rotation+=Math.PI-rd.angle;
  assert(alignedDomains(left,right,ELEMENTS[left.el],ELEMENTS[right.el],bonds,order),c.formula+' alignement');
  bonds.push({a:i,b:j,order});connections++;
 }
}
console.log(`Rotation vérifiée: alignement, refus hors axe, ordres multiples et ${connections} connexions des 16 molécules.`);
