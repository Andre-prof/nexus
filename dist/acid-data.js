/* Separate species models: formal charges and electron pairs are explicit here. */
const ACID_SPECIES={};
function acidSpecies(key,formula,charge,composition,core,arms,pairs=0){
 const nodes=[{s:core,x:0,y:0,pairs}],edges=[];
 arms.forEach(([s,x,y])=>{nodes.push({s,x,y,pairs:s==='F'?3:0});edges.push([0,nodes.length-1])});
 ACID_SPECIES[key]={key,formula,charge,composition,nodes,edges};
}
acidSpecies('water','H₂O',0,{H:2,O:1},'O',[['H',65,0],['H',65*Math.cos(104.5*Math.PI/180),65*Math.sin(104.5*Math.PI/180)]],2);
acidSpecies('hydronium','H₃O⁺',1,{H:3,O:1},'O',[['H',65,0],['H',-32,56],['H',-32,-56]],1);
acidSpecies('hydroxide','OH⁻',-1,{O:1,H:1},'O',[['H',65,0]],3);
acidSpecies('ammonia','NH₃',0,{N:1,H:3},'N',[['H',65,0],['H',-32,56],['H',-32,-56]],1);
acidSpecies('ammonium','NH₄⁺',1,{N:1,H:4},'N',[['H',65,0],['H',0,65],['H',-65,0],['H',0,-65]],0);
acidSpecies('hcl','HCl',0,{H:1,Cl:1},'Cl',[['H',65,0]],3);
acidSpecies('chloride','Cl⁻',-1,{Cl:1},'Cl',[],4);
acidSpecies('sodium','Na⁺',1,{Na:1},'Na',[],4);
acidSpecies('calcium','Ca²⁺',2,{Ca:1},'Ca',[],4);
acidSpecies('proton','H⁺',1,{H:1},'H',[],0);
acidSpecies('bf3','BF₃',0,{B:1,F:3},'B',[['F',65,0],['F',-32,56],['F',-32,-56]],0);
ACID_SPECIES.naoh={key:'naoh',formula:'NaOH',charge:0,composition:{Na:1,O:1,H:1},ions:['sodium','hydroxide']};
ACID_SPECIES.caoh2={key:'caoh2',formula:'Ca(OH)₂',charge:0,composition:{Ca:1,O:2,H:2},ions:['calcium','hydroxide','hydroxide']};
ACID_SPECIES.nacl={key:'nacl',formula:'NaCl',charge:0,composition:{Na:1,Cl:1},ions:['sodium','chloride']};
ACID_SPECIES.adduct={key:'adduct',formula:'H₃N→BF₃',charge:0,composition:{H:3,N:1,B:1,F:3},nodes:[
 {s:'N',x:-48,y:0,pairs:0,formal:1},{s:'B',x:48,y:0,pairs:0,formal:-1},
 {s:'H',x:-103,y:0,pairs:0},{s:'H',x:-65,y:-65,pairs:0},{s:'H',x:-65,y:65,pairs:0},
 {s:'F',x:103,y:0,pairs:3},{s:'F',x:65,y:-65,pairs:3},{s:'F',x:65,y:65,pairs:3}
],edges:[[0,1],[0,2],[0,3],[0,4],[1,5],[1,6],[1,7]]};

const ACID_THEORIES={
 arrhenius:{name:'Arrhenius',question:'O que aparece na água?',description:'Ácidos aumentam H₃O⁺ em água. Hidróxidos fornecem OH⁻ por dissociação. O meio aquoso é parte do modelo.'},
 bronsted:{name:'Brønsted–Lowry',question:'Quem doa e quem recebe H⁺?',description:'O ácido doa um próton; a base o recebe. As espécies de cada par conjugado diferem por um H⁺.'},
 lewis:{name:'Lewis',question:'Quem compartilha um par disponível?',description:'A base doa um par de elétrons para uma nova ligação; o ácido recebe esse par. Não é uma transferência de elétrons que forma íons separados.'}
};
const ACID_CHALLENGES=[
 {id:'arr-hcl',theory:'arrhenius',title:'Um ácido na água',left:'hcl',right:'water',mechanism:'water',inputs:['hcl','water'],products:['chloride','hydronium'],equation:'HCl + H₂O → Cl⁻ + H₃O⁺',goal:'Adicione HCl à água e descubra qual íon caracteriza a solução ácida.',question:'Qual espécie caracteriza o efeito ácido em água?',options:['H₃O⁺','Cl⁻','Na⁺'],answer:0,explanation:'HCl ioniza ao reagir com a água. A formação de H₃O⁺ caracteriza o comportamento ácido. H⁺(aq) é uma abreviação usual; o próton está solvatado.',compare:['Arrhenius: forma H₃O⁺ em água.','Brønsted–Lowry: HCl doa H⁺ e H₂O o recebe.','Lewis: um par do oxigênio estabelece a ligação com o próton.']},
 {id:'arr-naoh',theory:'arrhenius',title:'Uma base na água',left:'naoh',right:'water',mechanism:'water',inputs:['naoh'],products:['sodium','hydroxide'],equation:'NaOH → Na⁺(aq) + OH⁻(aq)',solvent:'H₂O',goal:'Dissolva NaOH e observe os íons que já constituíam o composto.',question:'Qual íon fornecido pelo NaOH caracteriza a base?',options:['Na⁺','OH⁻','H₃O⁺'],answer:1,explanation:'O NaOH se dissocia em água. O OH⁻ é fornecido pelo hidróxido; não há transferência de elétrons entre Na e O nesta dissolução.',compare:['Arrhenius: o hidróxido fornece OH⁻ em água.','Brønsted–Lowry: o OH⁻ pode receber H⁺ em uma reação posterior.','Lewis: um par do oxigênio pode formar uma nova ligação. Dissociação e reação ácido-base são etapas diferentes.']},
 {id:'arr-calcium',theory:'arrhenius',title:'Duas unidades de hidróxido',left:'caoh2',right:'water',mechanism:'water',inputs:['caoh2'],products:['calcium','hydroxide','hydroxide'],equation:'Ca(OH)₂ → Ca²⁺ + 2 OH⁻',goal:'Observe quantos OH⁻ aparecem por unidade de Ca(OH)₂ que se dissolve.',question:'Quantos OH⁻ são fornecidos por uma unidade dissolvida?',options:['Um','Dois','Três'],answer:1,explanation:'Cada unidade que se dissolve fornece um Ca²⁺ e dois OH⁻. A solubilidade é limitada: a cena mostra a proporção da parte dissolvida, sem calcular concentração ou pH.'},
 {id:'arr-salt',theory:'arrhenius',title:'Todo composto iônico é uma base?',left:'nacl',right:'water',mechanism:'water',inputs:['nacl'],products:['sodium','chloride'],equation:'NaCl → Na⁺ + Cl⁻',goal:'Dissolva NaCl e compare seus produtos com os do NaOH.',question:'O NaCl é classificado aqui como quê?',options:['Ácido de Arrhenius','Base de Arrhenius','Sal; não é ácido nem base neste exemplo'],answer:2,explanation:'NaCl se dissocia em Na⁺ e Cl⁻. Isso não fornece H₃O⁺ ou OH⁻ como os exemplos anteriores. Não generalize: outros sais podem alterar o pH por hidrólise.'},
 {id:'arr-neutral',theory:'arrhenius',title:'Neutralização em solução',left:'hydronium',right:'hydroxide',mechanism:'proton',inputs:['hydronium','hydroxide'],products:['water','water'],equation:'H₃O⁺ + OH⁻ → 2 H₂O',spectators:['sodium','chloride'],goal:'Leve H⁺ do hidrônio ao hidróxido. Observe os íons espectadores.',question:'O que acontece com Na⁺ e Cl⁻ durante esta etapa?',options:['Permanecem dispersos como espectadores','Viraram moléculas de NaCl','Receberam elétrons'],answer:0,explanation:'H₃O⁺ e OH⁻ formam água. Na⁺ e Cl⁻ permanecem na solução. A cena não representa precipitação de sal nem calcula o pH final de misturas arbitrárias.'},
 {id:'bl-hcl',theory:'bronsted',title:'Do ácido ao conjugado',left:'hcl',right:'water',mechanism:'proton',inputs:['hcl','water'],products:['chloride','hydronium'],equation:'HCl + H₂O → Cl⁻ + H₃O⁺',goal:'Puxe o H⁺ ligado ao cloro e entregue-o à molécula de água.',question:'Qual é o par ácido e base conjugada do HCl?',options:['HCl e H₃O⁺','HCl e Cl⁻','H₂O e Cl⁻'],answer:1,explanation:'HCl perde H⁺ e forma Cl⁻. O par eletrônico da ligação permanece com o cloro. H₂O recebe H⁺ e forma H₃O⁺.',compare:['Arrhenius: a reação aumenta H₃O⁺ em água.','Brønsted–Lowry: acompanha o H⁺ e os pares HCl/Cl⁻ e H₃O⁺/H₂O.','Lewis: acompanha o par da água que faz a nova ligação com H⁺.']},
 {id:'bl-ammonia',theory:'bronsted',title:'A água também pode doar',left:'water',right:'ammonia',mechanism:'proton',inputs:['water','ammonia'],products:['hydroxide','ammonium'],equation:'H₂O + NH₃ ⇌ OH⁻ + NH₄⁺',goal:'Transfira H⁺ da água para a amônia e identifique o papel da água.',question:'Nesta direção da reação, a água atua como quê?',options:['Base, pois recebe H⁺','Ácido, pois doa H⁺','Íon espectador'],answer:1,explanation:'H₂O doa H⁺ e forma OH⁻; NH₃ recebe H⁺ e forma NH₄⁺. O equilíbrio favorece os reagentes nas condições usuais. A animação mostra um evento, não conversão total.'},
 {id:'bl-water',theory:'bronsted',title:'Água com água',left:'water',right:'water',mechanism:'proton',inputs:['water','water'],products:['hydroxide','hydronium'],equation:'2 H₂O ⇌ OH⁻ + H₃O⁺',goal:'Faça uma água doar H⁺ e a outra recebê-lo.',question:'O que esta reação mostra sobre a água?',options:['Só pode ser ácida','Só pode ser básica','Pode doar ou receber H⁺'],answer:2,explanation:'A água é anfiprótica: pode doar ou receber prótons. Sua autoionização é muito pequena; os íons são destacados para visualização. Neutralidade significa [H₃O⁺] = [OH⁻], não ausência de íons.'},
 {id:'bl-neutral',theory:'bronsted',title:'Dois papéis na neutralização',left:'hydronium',right:'hydroxide',mechanism:'proton',inputs:['hydronium','hydroxide'],products:['water','water'],equation:'H₃O⁺ + OH⁻ → 2 H₂O',goal:'Transfira H⁺ e identifique a base que o recebeu.',question:'Qual reagente recebe o próton?',options:['H₃O⁺','OH⁻','Nenhum deles'],answer:1,explanation:'OH⁻ recebe H⁺ e atua como base; H₃O⁺ doa H⁺ e atua como ácido. Ambos formam água, mas por papéis diferentes.'},
 {id:'lewis-boron',theory:'lewis',title:'Uma ligação sem transferir H⁺',left:'ammonia',right:'bf3',mechanism:'pair',inputs:['ammonia','bf3'],products:['adduct'],equation:'NH₃ + BF₃ → H₃N→BF₃',goal:'Oriente o par isolado do nitrogênio para o boro e compartilhe-o na nova ligação.',question:'Qual é a base de Lewis nesta reação?',options:['BF₃, pois recebe o par','NH₃, pois doa o par','Nenhuma: não houve transferência de H⁺'],answer:1,explanation:'NH₃ doa um par e BF₃ o recebe. B tem seis elétrons ao redor antes da reação e completa o octeto no aduto. N⁺ e B⁻ indicam cargas formais na estrutura de Lewis; a carga total continua zero. O par fica compartilhado, não vira elétrons livres.',compare:['Arrhenius: não é uma classificação de ácido e base em meio aquoso neste exemplo.','Brønsted–Lowry: não há transferência de próton nesta reação.','Lewis: a base NH₃ fornece o par da ligação N–B ao ácido BF₃.']},
 {id:'lewis-ammonium',theory:'lewis',title:'O par que liga o próton',left:'ammonia',right:'proton',mechanism:'pair',inputs:['ammonia','proton'],products:['ammonium'],equation:'NH₃ + H⁺ → NH₄⁺',goal:'Oriente o par de N para o H⁺, receptor do par.',question:'Por que H⁺ é ácido de Lewis?',options:['Porque doa elétrons','Porque recebe o par que forma a ligação','Porque possui OH⁻'],answer:1,explanation:'O par isolado de NH₃ passa a compor a ligação N–H. Em NH₄⁺, as quatro ligações N–H são equivalentes; a seta registra a origem do par, não um tipo permanentemente diferente de ligação. H⁺ está isolado aqui apenas para destacar a etapa; em água, ele está solvatado.'},
 {id:'lewis-hydronium',theory:'lewis',title:'O par do oxigênio',left:'water',right:'proton',mechanism:'pair',inputs:['water','proton'],products:['hydronium'],equation:'H₂O + H⁺ → H₃O⁺',goal:'Use um par isolado do oxigênio para estabelecer a nova ligação O–H.',question:'A água atua como base de Lewis porque…',options:['Doa um par de elétrons','Doa um próton nesta etapa','Não possui pares isolados'],answer:0,explanation:'Um par isolado do oxigênio é compartilhado com H⁺ na nova ligação. A água passa de dois pares isolados a um, formando H₃O⁺. Esta é uma etapa representativa da solvatação do próton.'}
];
function acidTotals(keys){
 const out={charge:0,atoms:{}};for(const key of keys){const s=ACID_SPECIES[key];out.charge+=s.charge;for(const [el,n]of Object.entries(s.composition))out.atoms[el]=(out.atoms[el]||0)+n}return out;
}
function acidSetupCheck(c,left,right){
 if(!left||!right)return {ok:false,message:'Preencha as duas âncoras antes de iniciar. Selecione uma espécie e depois o lugar onde deseja colocá-la.'};
 if(left!==c.left||right!==c.right)return {ok:false,message:`Este desafio pede ${ACID_SPECIES[c.left].formula} à esquerda e ${ACID_SPECIES[c.right].formula} à direita. Reveja as espécies e seus papéis.`};
 return {ok:true};
}
function acidGestureCheck(c,angle,distance){
 if(distance>85)return {ok:false,message:'Leve a partícula até o centro da espécie receptora e solte dentro da âncora.'};
 if(c.mechanism==='pair'&&Math.abs(Math.atan2(Math.sin(angle),Math.cos(angle)))>Math.PI/6)return {ok:false,message:'Gire o par para a direita, na direção do receptor. Q e E também giram o par.'};
 return {ok:true};
}
function acidAqueous(c){return c.theory==='arrhenius'||c.theory==='bronsted'}
function hydrationWaterGeometry(charge,angle,radius=105,bond=28){
 const oxygen={x:radius*Math.cos(angle),y:radius*Math.sin(angle)};
 const toward=angle+(charge<0?Math.PI:0),halfAngle=104.5*Math.PI/360;
 const hydrogens=[-1,1].map(sign=>({x:oxygen.x+bond*Math.cos(toward+sign*halfAngle),y:oxygen.y+bond*Math.sin(toward+sign*halfAngle)}));
 return {oxygen,hydrogens,angle:104.5,charge};
}
if(typeof module!=='undefined')module.exports={ACID_SPECIES,ACID_THEORIES,ACID_CHALLENGES,acidTotals,acidSetupCheck,acidGestureCheck,acidAqueous,hydrationWaterGeometry};
