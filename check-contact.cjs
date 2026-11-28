const assert=require('node:assert/strict');const {ELEMENTS}=require('./dist/chemistry.js');const {electronDomains,setDomainAngle,covalentContactPlan}=require('./dist/domains.js');
const h={id:1,x:100,y:100,rotation:0},c={id:2,x:210,y:100,rotation:0},n={id:3,x:320,y:100,rotation:Math.PI};
let plan=covalentContactPlan(h,c,ELEMENTS.H,ELEMENTS.C,[],3);assert(plan.ok,'H–C com seletor em 3');assert.equal(plan.order,1,'hidrogênio forma apenas um par');
const bonds=[{a:1,b:2,order:1}];plan=covalentContactPlan(c,n,ELEMENTS.C,ELEMENTS.N,bonds,3);assert(plan.ok);assert.equal(plan.order,3);assert.equal(bonds[0].order,1);
const carbon={id:4,x:100,y:100,rotation:0},nitrogen={id:5,x:210,y:100,rotation:Math.PI};
plan=covalentContactPlan(carbon,nitrogen,ELEMENTS.C,ELEMENTS.N,[],1);assert(plan.ok);assert.equal(plan.order,1);
const single=[{a:4,b:5,order:1}];for(const d of electronDomains(carbon,ELEMENTS.C,single,1).filter(d=>d.bonding))setDomainAngle(carbon,d,0);for(const d of electronDomains(nitrogen,ELEMENTS.N,single,1).filter(d=>d.bonding))setDomainAngle(nitrogen,d,Math.PI);
plan=covalentContactPlan(carbon,nitrogen,ELEMENTS.C,ELEMENTS.N,single,1);assert(plan.ok,'completa ligação sem mudar seletor');assert.equal(plan.order,3);assert.equal(plan.added,2);
console.log('Contato validado: simples e tripla no HCN sem bloqueio pelo seletor; conclusão progressiva dos pares.');
