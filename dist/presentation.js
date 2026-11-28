/* Presentation helpers do not change the student's graph or chemical rules. */
function connectedIds(id,bonds){
 const ids=new Set([id]);let changed=true;
 while(changed){changed=false;for(const b of bonds)if(ids.has(b.a)||ids.has(b.b)){for(const n of [b.a,b.b])if(!ids.has(n)){ids.add(n);changed=true}}}
 return ids;
}
function moveStructure(atoms,bonds,id,dx,dy){
 const ids=connectedIds(id,bonds),group=atoms.filter(a=>ids.has(a.id));
 if(!group.length)return;
 dx=Math.max(65-Math.min(...group.map(a=>a.x)),Math.min(dx,835-Math.max(...group.map(a=>a.x))));
 dy=Math.max(65-Math.min(...group.map(a=>a.y)),Math.min(dy,475-Math.max(...group.map(a=>a.y))));
 for(const a of group){a.x+=dx;a.y+=dy}
}
function resultLayout(atoms,bonds){
 if(!atoms.length)return [];
 const neighbours=id=>bonds.filter(b=>b.a===id||b.b===id).map(b=>b.a===id?b.b:b.a);
 const root=[...atoms].sort((a,b)=>neighbours(b.id).length-neighbours(a.id).length||Number(b.el==='C')-Number(a.el==='C')||a.id-b.id)[0];
 const points=new Map();
 function visit(id,x,y,angle,parent){
  if(points.has(id))return;points.set(id,{x,y});
  const children=neighbours(id).filter(n=>n!==parent);
  children.forEach((n,i)=>{
   const direction=parent===null?(children.length===1?0:i*2*Math.PI/children.length):angle+(i-(children.length-1)/2)*Math.PI/2;
   visit(n,x+100*Math.cos(direction),y+100*Math.sin(direction),direction,id);
  });
 }
 visit(root.id,0,0,0,null);
 return atoms.map(a=>({...a,...(points.get(a.id)||{x:0,y:0})}));
}
function lonePairAngles(atom,points,bonds,elements){
 const count=Math.max(0,(elements[atom.el].v-elements[atom.el].max)/2);
 const occupied=bonds.filter(b=>b.a===atom.id||b.b===atom.id).map(b=>points.find(a=>a.id===(b.a===atom.id?b.b:b.a))).filter(Boolean).map(a=>Math.atan2(a.y-atom.y,a.x-atom.x));
 const diff=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b))),chosen=[];
 for(let i=0;i<count;i++){
  const options=Array.from({length:16},(_,n)=>n*Math.PI/8);
  const score=a=>Math.min(...occupied.concat(chosen).map(b=>diff(a,b)),Math.PI);
  const best=options.sort((a,b)=>score(b)-score(a))[0];chosen.push(best);
 }
 return chosen;
}
function organizedBoardLayout(atoms,bonds){
 const points=resultLayout(atoms,bonds);
 if(!points.length)return points;
 let xs=points.map(a=>a.x),ys=points.map(a=>a.y);
 // Keep the longest dimension horizontal so shells have room on the board.
 if(Math.max(...ys)-Math.min(...ys)>Math.max(...xs)-Math.min(...xs)){
  for(const p of points){const x=p.x;p.x=-p.y;p.y=x}
 }
 xs=points.map(a=>a.x);ys=points.map(a=>a.y);
 const minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys);
 const scale=Math.min(1.4,700/(maxx-minx||1),330/(maxy-miny||1));
 return points.map(p=>({...p,x:450+(p.x-(minx+maxx)/2)*scale,y:260+(p.y-(miny+maxy)/2)*scale}));
}
if(typeof module!=='undefined')module.exports={connectedIds,moveStructure,resultLayout,lonePairAngles,organizedBoardLayout};
