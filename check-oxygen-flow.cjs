// Execute the actual application handlers with a minimal DOM adapter.
// This checks state transitions; it does not replace browser/visual QA.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class Element{
 constructor(){this.children=[];this.attrs={};this.value='1';this.parentElement={};this.style={setProperty(){}};this.classList={toggle(){}}}
 replaceChildren(){this.children=[]}append(...nodes){this.children.push(...nodes)}appendChild(n){this.children.push(n)}setAttribute(k,v){this.attrs[k]=String(v)}focus(){}querySelector(){return null}
}
const nodes=new Map(),handlers={};const context=vm.createContext({
 document:{getElementById(id){if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id)},createElement(){return new Element()},createElementNS(){return new Element()},addEventListener(){}},
 window:{addEventListener(name,callback){handlers[name]=callback}},localStorage:{getItem(){return null},setItem(){}},setTimeout,console
});
for(const file of ['chemistry.js','domains.js','ionic.js','music.js','presentation.js','experience.js','app.js'])vm.runInContext(fs.readFileSync('dist/'+file,'utf8'),context);
const run=code=>vm.runInContext(code,context);
run("sound=false;mode='cov';level=CHALLENGES.cov.findIndex(c=>c.formula==='O₂');reset()");
assert.equal(nodes.get('order').value,'2','O₂ inicia em ligação dupla');
run("atoms=[{id:1,el:'O',x:100,y:100,rotation:0},{id:2,el:'O',x:210,y:100,rotation:Math.PI}];connect(atoms[0],atoms[1])");
assert.equal(run('bonds.length'),1);assert.equal(run('bonds[0].order'),2);assert(run('validate(atoms,bonds,challenge(),mode).ok'));
run("reset();$('order').value='1';atoms=[{id:1,el:'O',x:100,y:100,rotation:0},{id:2,el:'O',x:210,y:100,rotation:Math.PI}];connect(atoms[0],atoms[1])");
assert.equal(run('bonds[0].order'),1);
run("$('order').value='2';$('order').onchange();drag={id:1,kind:'rotate'}");
handlers.pointerup({});
assert.equal(run('bonds.length'),1,'a ligação anterior é substituída');assert.equal(run('bonds[0].order'),2,'soltar após girar permite promover O−O para O=O');assert(run('validate(atoms,bonds,challenge(),mode).ok'));
run("reset();atoms=[{id:1,el:'O',x:100,y:100,rotation:Math.PI/2},{id:2,el:'O',x:210,y:100,rotation:Math.PI}];connect(atoms[0],atoms[1])");assert.equal(run('bonds.length'),0,'fora de alinhamento continua recusado');
console.log('Fluxo real do O₂ verificado: ordem inicial, ligação dupla, correção de simples para dupla pelo gesto e recusa fora de alinhamento.');
const guides=()=>nodes.get('scene').children.filter(e=>e.attrs['stroke-dasharray']==='4 6').length;
run('draw()');assert.equal(guides(),0,'sem tracejado quando desalinhados');
run('atoms[0].rotation=0;atoms[1].x=225;draw()');assert.equal(guides(),0,'sem tracejado fora da distância');
run("drag={id:1,kind:'move'}");handlers.pointerup({});assert.equal(run('bonds.length'),0,'sem união a 125 unidades');
run('atoms[1].x=224;draw()');assert.equal(guides(),1,'tracejado no limite exato quando alinhados');
run("drag={id:1,kind:'move'}");handlers.pointerup({});assert.equal(run('bonds.length'),1,'união no mesmo limite do tracejado');
console.log('Tracejado e união conferidos: ausentes fora do alinhamento/distância e presentes no limite de 124 unidades.');
run("reset();atoms=[{id:1,el:'O',x:100,y:100,rotation:0},{id:2,el:'O',x:100,y:180,rotation:0},{id:3,el:'O',x:210,y:100,rotation:Math.PI}];drag={id:1,kind:'move'}");handlers.pointerup({});
assert.equal(run('bonds.length'),1,'um vizinho desalinhado não bloqueia outro alinhado');assert(run('bonds[0].a===1&&bonds[0].b===3'));
