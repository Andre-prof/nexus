const assert=require('node:assert/strict');
const {ACID_SPECIES:S,ACID_CHALLENGES:C,ACID_THEORIES:T,acidTotals,acidSetupCheck,acidGestureCheck,hydrationWaterGeometry,acidAqueous}=require('./dist/acid-data.js');
assert.equal(C.length,12);assert.equal(new Set(C.map(c=>c.id)).size,C.length);
for(const t of Object.keys(T))assert(C.some(c=>c.theory===t));
for(const c of C){
 assert(S[c.left]&&S[c.right]);assert(c.options[c.answer]);
 assert.deepEqual(acidTotals(c.inputs),acidTotals(c.products),'atoms and charge conserved: '+c.id);
 assert(acidSetupCheck(c,c.left,c.right).ok);
 assert(!acidSetupCheck(c,null,c.right).ok);
 assert(!acidSetupCheck(c,'proton','bf3').ok||c.left==='proton'&&c.right==='bf3');
 assert(!acidGestureCheck(c,0,90).ok);
 if(c.mechanism==='pair'){
  assert(!acidGestureCheck(c,Math.PI/2,0).ok);assert(acidGestureCheck(c,Math.PI/6,0).ok);
  assert(S[c.left].nodes[0].pairs>0);
 }
 if(c.mechanism==='proton'){
  const left=S[c.left],right=S[c.right],a=S[c.products[0]],b=S[c.products[1]];
  assert.equal(a.charge,left.charge-1);assert.equal(b.charge,right.charge+1);
  assert.equal(a.composition.H||0,(left.composition.H||0)-1);
  assert.equal(b.composition.H,(right.composition.H||0)+1);
  assert.equal(a.charge+1+right.charge,left.charge+right.charge,'in-flight proton preserves total charge');
 }
}
// Explicit electron bookkeeping: one shared pair on each edge, plus lone pairs.
const valence={H:1,B:3,N:5,O:6,F:7,Cl:7,Na:1,Ca:2};
for(const s of Object.values(S)){
 if(s.ions){assert.deepEqual(acidTotals(s.ions),acidTotals([s.key]));continue}
 const electronTotal=s.edges.length*2+s.nodes.reduce((n,a)=>n+2*a.pairs,0);
 const expected=Object.entries(s.composition).reduce((n,[el,k])=>n+valence[el]*k,0)-s.charge;
 // Na+ and Ca2+ show the previous filled shell, rather than lost valence electrons.
 if(['sodium','calcium'].includes(s.key))assert.equal(electronTotal,8);else assert.equal(electronTotal,expected,'electron count '+s.key);
 if(s.key==='adduct'){
  assert.equal(s.nodes.reduce((n,a)=>n+(a.formal||0),0),0);
  for(let i=0;i<s.nodes.length;i++)assert.equal((s.nodes[i].pairs*2+s.edges.filter(e=>e.includes(i)).length*2),s.nodes[i].s==='H'?2:8);
 }
}
console.log('Ácidos e bases: 12 desafios balanceados, três teorias, pares conjugados, elétrons, cargas formais e recusa de gestos inválidos.');
for(const charge of [-2,-1,1,2])for(let i=0;i<16;i++){
 const {oxygen:o,hydrogens:hs}=hydrationWaterGeometry(charge,i*Math.PI/8),r=Math.hypot(o.x,o.y);
 const vectors=hs.map(h=>({x:h.x-o.x,y:h.y-o.y}));
 const angle=Math.acos((vectors[0].x*vectors[1].x+vectors[0].y*vectors[1].y)/(28*28))*180/Math.PI;
 assert(Math.abs(angle-104.5)<1e-9);
 for(const h of hs)assert(charge>0?Math.hypot(h.x,h.y)>r:Math.hypot(h.x,h.y)<r,'correct ion-dipole orientation');
}
const [o,h1,h2]=S.water.nodes;
const waterAngle=Math.acos(((h1.x-o.x)*(h2.x-o.x)+(h1.y-o.y)*(h2.y-o.y))/(65*65))*180/Math.PI;
assert(Math.abs(waterAngle-104.5)<1e-9);
assert(C.filter(c=>c.theory==='lewis').every(c=>!acidAqueous(c)));
console.log('Hidratação: ângulo de 104,5° e orientação correta para cargas positivas e negativas em 16 posições.');
