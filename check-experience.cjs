const assert=require('node:assert/strict');
const {ELEMENTS,CHALLENGES,validate}=require('./dist/chemistry.js');
const {connectedIds,moveStructure,resultLayout,lonePairAngles,organizedBoardLayout}=require('./dist/presentation.js');
const atoms=[{id:1,el:'C',x:150,y:160},{id:2,el:'H',x:238,y:160},{id:3,el:'N',x:500,y:260}];
const bonds=[{a:1,b:2,order:1}];
moveStructure(atoms,bonds,2,45,30);
assert.deepEqual(atoms.map(a=>[a.x,a.y]),[[195,190],[283,190],[500,260]],'only connected particles move');
moveStructure(atoms,bonds,1,1000,-1000);
assert.equal(atoms[1].x,835);assert.equal(atoms[0].y,65);
assert.equal(atoms[1].x-atoms[0].x,88,'boundary clamps entire structure without stretching');
assert.deepEqual([...connectedIds(3,bonds)],[3]);
for(const c of CHALLENGES.cov){
 const input=Object.entries(c.atoms).flatMap(([el,n])=>Array.from({length:n},()=>({el,id:0,x:200,y:200})));
 input.forEach((a,i)=>a.id=i);
 const links=c.solution.map(([a,b,order])=>({a,b,order})),before=JSON.stringify(input),points=resultLayout(input,links);
 assert.equal(JSON.stringify(input),before,'result does not change student positions');
 assert.equal(new Set(points.map(a=>a.x.toFixed(3)+','+a.y.toFixed(3))).size,input.length,'no overlapping symbols for '+c.formula);
 for(const b of links){const a=points.find(p=>p.id===b.a),d=points.find(p=>p.id===b.b);assert(Math.abs(Math.hypot(a.x-d.x,a.y-d.y)-100)<1e-6,'uniform bonds for '+c.formula)}
 for(const a of points)assert.equal(lonePairAngles(a,points,links,ELEMENTS).length,(ELEMENTS[a.el].v-ELEMENTS[a.el].max)/2);
 assert(validate(points,links,c,'cov').ok);
 const organized=organizedBoardLayout(input,links);
 assert.equal(JSON.stringify(input),before);
 assert(organized.every(a=>a.x>=65&&a.x<=835&&a.y>=65&&a.y<=475));
 for(let i=0;i<organized.length;i++)for(let j=i+1;j<organized.length;j++)assert(Math.hypot(organized[i].x-organized[j].x,organized[i].y-organized[j].y)>=106,'shells do not overlap in '+c.formula);
 assert(validate(organized,links,c,'cov').ok);
}
const water=CHALLENGES.cov.find(c=>c.formula==='H₂O');
assert.match(validate([{id:0,el:'O'}],[],water,'cov').message,/Adicione 2 H/);
assert.match(validate([{id:0,el:'O'},{id:1,el:'O'},{id:2,el:'C'}],[],water,'cov').message,/Remova 1 O/);
assert.match(validate([{id:0,el:'O'},{id:1,el:'O'},{id:2,el:'C'}],[],water,'cov').message,/Remova C/);
const oxygen=CHALLENGES.cov.find(c=>c.formula==='O₂');
assert.match(validate([{id:1,el:'O'},{id:2,el:'O'}],[{a:1,b:2,order:1}],oxygen,'cov').message,/falta\(m\) 1/);
console.log('Experiência validada: arraste conectado, limites, 16 desenhos sem sobreposição, pares isolados e feedback específico.');
