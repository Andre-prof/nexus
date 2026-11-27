const assert=require('node:assert/strict');
const {CHALLENGES,validate}=require('./dist/chemistry.js');
function sample(mode,i,edges){let id=0;const atoms=Object.entries(CHALLENGES[mode][i].atoms).flatMap(([el,n])=>Array.from({length:n},()=>({id:++id,el})));return {atoms,bonds:edges.map(([a,b,order])=>({a,b,order}))}}
for(const [mode,i,edges]of [['cov',0,[[1,2,1]]],['cov',1,[[1,3,1],[2,3,1]]],['cov',4,[[1,2,2],[1,3,2]]],['cov',5,[[1,2,3]]],['ion',1,[[1,2,1],[1,3,1]]],['ion',4,[[1,2,2]]]]){const s=sample(mode,i,edges);assert.equal(validate(s.atoms,s.bonds,CHALLENGES[mode][i],mode).ok,true);assert.equal(validate(s.atoms,[],CHALLENGES[mode][i],mode).ok,false)}
const invalid=sample('cov',4,[[1,2,1],[1,3,1]]);assert.equal(validate(invalid.atoms,invalid.bonds,CHALLENGES.cov[4],'cov').ok,false);
const wrong=sample('ion',1,[[1,2,1]]);wrong.atoms.pop();assert.equal(validate(wrong.atoms,wrong.bonds,CHALLENGES.ion[1],'ion').ok,false);
console.log('Validação química: 14 verificações aprovadas.');
