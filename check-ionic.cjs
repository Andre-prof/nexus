const assert=require('node:assert/strict');
const {ELEMENTS,CHALLENGES,validate}=require('./dist/chemistry.js');
const {preformedIonicChallenge,ionicParticleState,ionicTransferPlan,ionicAnimationFrame}=require('./dist/ionic.js');
let transfers=0;
for(const c of CHALLENGES.ion){
 const atoms=Object.entries(c.atoms).flatMap(([el,n])=>Array.from({length:n},()=>({id:0,el,x:100,y:100})));atoms.forEach((a,i)=>a.id=i);
 const preformed=preformedIonicChallenge(c,ELEMENTS),bonds=[];
 for(const a of atoms){const state=ionicParticleState(a,ELEMENTS[a.el],bonds,preformed);assert.equal(state.charge,preformed?ELEMENTS[a.el].q:0);if(!preformed)assert.equal(state.electrons,ELEMENTS[a.el].v)}
 for(const a of atoms.filter(a=>ELEMENTS[a.el].q>0))for(const b of atoms.filter(a=>ELEMENTS[a.el].q<0)){
  const plan=ionicTransferPlan(a,b,ELEMENTS,bonds,preformed);if(!plan.ok)continue;
  assert.equal(plan.animate,!preformed);assert.equal(plan.from.id,a.id);assert.equal(plan.to.id,b.id);
  if(!preformed){
   const pending={count:plan.count,start:0,duration:1000,gap:350};
   for(const time of [0,200,700,1100,1800]){
    const frame=ionicAnimationFrame(pending,time);const charge=atoms.reduce((n,v)=>n+ionicParticleState(v,ELEMENTS[v.el],bonds,false,v.id===a.id?frame.sent:v.id===b.id?frame.arrived:0).charge,0);
    assert.equal(charge-frame.flights.length,0,c.formula+' conserva carga incluindo elétrons em voo');
   }
  }
  bonds.push({a:a.id,b:b.id,order:plan.count});transfers++;
 }
 assert(validate(atoms,bonds,c,'ion').ok,c.formula+' solução final');
 for(const a of atoms){const state=ionicParticleState(a,ELEMENTS[a.el],bonds,preformed);assert.equal(state.charge,ELEMENTS[a.el].q);if(!ELEMENTS[a.el].poly)assert.equal(state.electrons,8,c.formula+' octeto final')}
}
const na={id:1,el:'Na',x:100,y:100},cl={id:2,el:'Cl',x:300,y:100};assert(!ionicTransferPlan(na,cl,ELEMENTS,[]).ok,'não transfere longe');
assert(!ionicTransferPlan(na,{...na,id:3},ELEMENTS,[]).ok,'não transfere entre dois doadores');
console.log(`Transferência iônica verificada: estados neutros, carga durante voo, octetos, íons compostos e ${transfers} associações dos 17 desafios.`);
