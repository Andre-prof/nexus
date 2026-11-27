const assert=require('node:assert/strict');
const {ELEMENTS,STAGES,CHALLENGES,validate}=require('./dist/chemistry.js');
let checks=0;
for(const mode of ['cov','ion']){
 for(let stage=0;stage<4;stage++)assert(CHALLENGES[mode].some(c=>c.stage===stage));
 for(const c of CHALLENGES[mode]){
  const atoms=Object.entries(c.atoms).flatMap(([el,n])=>Array.from({length:n},()=>({id:0,el})));atoms.forEach((a,i)=>a.id=i);
  let bonds=[];
  if(mode==='cov')bonds=c.solution.map(([a,b,order])=>({a,b,order}));
  else{
   const remain=atoms.map(a=>Math.abs(ELEMENTS[a.el].q));
   for(const a of atoms.filter(a=>ELEMENTS[a.el].q>0))for(const b of atoms.filter(a=>ELEMENTS[a.el].q<0)){
    const order=Math.min(remain[a.id],remain[b.id]);if(order){bonds.push({a:a.id,b:b.id,order});remain[a.id]-=order;remain[b.id]-=order}
   }
   assert.equal(remain.reduce((a,b)=>a+b,0),0,c.formula+' neutralidade');
  }
  assert.equal(validate(atoms,bonds,c,mode).ok,true,c.formula+' solução válida');checks++;
  assert.equal(validate(atoms,[],c,mode).ok,false,c.formula+' sem conexões');checks++;
  assert.equal(validate(atoms.slice(1),bonds.filter(b=>b.a!==0&&b.b!==0),c,mode).ok,false,c.formula+' partícula ausente');checks++;
  if(mode==='cov'){
   const kinds=Object.keys(c.atoms).length,total=atoms.length;
   if(c.stage===0){assert.equal(kinds,1);assert.equal(total,2)}
   if(c.stage===1){assert.equal(kinds,2);assert.equal(total,2)}
   if(c.stage===2){assert.equal(kinds,2);assert(total>2)}
   if(c.stage===3)assert(kinds>=3);
  }
 }
}
for(const s of ['OH','NH4','NO3','CO3','SO4','PO4']){assert(ELEMENTS[s].poly);assert(Object.keys(ELEMENTS[s].composition).length>1)}
const hydrogen=CHALLENGES.cov[0];assert.equal(validate([{id:0,el:'H'},{id:1,el:'H'}],[{a:0,b:1,order:2}],hydrogen,'cov').ok,false);checks++;
console.log(`${checks} verificações aprovadas; ${CHALLENGES.cov.length} desafios covalentes, ${CHALLENGES.ion.length} iônicos, ${STAGES.cov.length} níveis por atividade.`);
