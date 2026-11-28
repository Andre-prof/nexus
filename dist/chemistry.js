/* Modelos didáticos introdutórios: moléculas neutras, íons e proporções em sólidos. */
const ELEMENTS={
  "H": {
    "name": "Hidrogênio",
    "v": 1,
    "max": 1,
    "c": "#d6f2ff"
  },
  "C": {
    "name": "Carbono",
    "v": 4,
    "max": 4,
    "c": "#d3c3ff"
  },
  "N": {
    "name": "Nitrogênio",
    "v": 5,
    "max": 3,
    "c": "#8cb9ff"
  },
  "O": {
    "name": "Oxigênio",
    "v": 6,
    "max": 2,
    "q": -2,
    "c": "#ff9e97"
  },
  "F": {
    "name": "Flúor",
    "v": 7,
    "max": 1,
    "q": -1,
    "c": "#9ae8c4"
  },
  "P": {
    "name": "Fósforo",
    "v": 5,
    "max": 3,
    "c": "#f5b786"
  },
  "S": {
    "name": "Enxofre",
    "v": 6,
    "max": 2,
    "q": -2,
    "c": "#f2dd8a"
  },
  "Cl": {
    "name": "Cloro",
    "v": 7,
    "max": 1,
    "q": -1,
    "c": "#a4e7a4"
  },
  "Na": {
    "name": "Sódio",
    "v": 1,
    "q": 1,
    "c": "#ffc294"
  },
  "K": {
    "name": "Potássio",
    "v": 1,
    "q": 1,
    "c": "#e0b1ff"
  },
  "Mg": {
    "name": "Magnésio",
    "v": 2,
    "q": 2,
    "c": "#b1d6ed"
  },
  "Ca": {
    "name": "Cálcio",
    "v": 2,
    "q": 2,
    "c": "#f0b2ca"
  },
  "Al": {
    "name": "Alumínio",
    "v": 3,
    "q": 3,
    "c": "#f0bedf"
  },
  "OH": {
    "name": "Hidróxido",
    "symbol": "OH",
    "q": -1,
    "poly": true,
    "c": "#70dae7",
    "composition": {
      "O": 1,
      "H": 1
    }
  },
  "NH4": {
    "name": "Amônio",
    "symbol": "NH₄",
    "q": 1,
    "poly": true,
    "c": "#ffb28d",
    "composition": {
      "N": 1,
      "H": 4
    }
  },
  "NO3": {
    "name": "Nitrato",
    "symbol": "NO₃",
    "q": -1,
    "poly": true,
    "c": "#94d4ff",
    "composition": {
      "N": 1,
      "O": 3
    }
  },
  "CO3": {
    "name": "Carbonato",
    "symbol": "CO₃",
    "q": -2,
    "poly": true,
    "c": "#acd9e5",
    "composition": {
      "C": 1,
      "O": 3
    }
  },
  "SO4": {
    "name": "Sulfato",
    "symbol": "SO₄",
    "q": -2,
    "poly": true,
    "c": "#e6dd91",
    "composition": {
      "S": 1,
      "O": 4
    }
  },
  "PO4": {
    "name": "Fosfato",
    "symbol": "PO₄",
    "q": -3,
    "poly": true,
    "c": "#c7b5ff",
    "composition": {
      "P": 1,
      "O": 4
    }
  }
};
const STAGES={
  "cov": [
    {
      "name": "Dois átomos iguais",
      "description": "Pares do mesmo elemento: ligações simples, duplas e triplas."
    },
    {
      "name": "Dois átomos diferentes",
      "description": "Dois elementos diferentes em uma molécula diatômica."
    },
    {
      "name": "Mais de dois átomos",
      "description": "Moléculas com três ou mais átomos e dois elementos."
    },
    {
      "name": "Três elementos e cadeias",
      "description": "Estruturas maiores com três elementos e diferentes ordens de ligação."
    }
  ],
  "ion": [
    {
      "name": "Dois átomos · transferência",
      "description": "Observe a transferência de elétrons entre dois elementos, formando íons na proporção 1:1."
    },
    {
      "name": "Mais átomos · proporções",
      "description": "Distribua os elétrons do metal entre os receptores e forme íons em proporções diferentes."
    },
    {
      "name": "Primeiros íons compostos",
      "description": "Grupos de átomos que já chegam unidos e carregados à bancada."
    },
    {
      "name": "Íons compostos · proporções",
      "description": "Cargas maiores e combinações entre íons compostos."
    }
  ]
};
const CHALLENGES={
  "cov": [
    {
      "stage": 0,
      "name": "Hidrogênio",
      "formula": "H₂",
      "atoms": {
        "H": 2
      },
      "tip": "Dois hidrogênios compartilham um par. Cada um passa a contar com dois elétrons.",
      "solution": [
        [
          0,
          1,
          1
        ]
      ]
    },
    {
      "stage": 0,
      "name": "Flúor",
      "formula": "F₂",
      "atoms": {
        "F": 2
      },
      "tip": "Uma ligação simples completa os octetos dos dois átomos de flúor.",
      "solution": [
        [
          0,
          1,
          1
        ]
      ]
    },
    {
      "stage": 0,
      "name": "Oxigênio",
      "formula": "O₂",
      "atoms": {
        "O": 2
      },
      "tip": "Escolha ligação dupla: dois pares compartilhados.",
      "solution": [
        [
          0,
          1,
          2
        ]
      ]
    },
    {
      "stage": 0,
      "name": "Nitrogênio",
      "formula": "N₂",
      "atoms": {
        "N": 2
      },
      "tip": "Uma ligação tripla compartilha três pares de elétrons entre os átomos.",
      "solution": [
        [
          0,
          1,
          3
        ]
      ]
    },
    {
      "stage": 1,
      "name": "Fluoreto de hidrogênio",
      "formula": "HF",
      "atoms": {
        "H": 1,
        "F": 1
      },
      "tip": "Uma ligação simples completa o dueto de H e o octeto de F.",
      "solution": [
        [
          0,
          1,
          1
        ]
      ]
    },
    {
      "stage": 1,
      "name": "Cloreto de hidrogênio",
      "formula": "HCl",
      "atoms": {
        "H": 1,
        "Cl": 1
      },
      "tip": "H e Cl compartilham um par; o Cl conserva três pares não ligantes.",
      "solution": [
        [
          0,
          1,
          1
        ]
      ]
    },
    {
      "stage": 1,
      "name": "Monofluoreto de cloro",
      "formula": "ClF",
      "atoms": {
        "Cl": 1,
        "F": 1
      },
      "tip": "Dois halogênios diferentes também compartilham um par.",
      "solution": [
        [
          0,
          1,
          1
        ]
      ]
    },
    {
      "stage": 2,
      "name": "Água",
      "formula": "H₂O",
      "atoms": {
        "H": 2,
        "O": 1
      },
      "tip": "O oxigênio forma duas ligações simples e conserva dois pares de elétrons não ligantes.",
      "solution": [
        [
          0,
          2,
          1
        ],
        [
          1,
          2,
          1
        ]
      ]
    },
    {
      "stage": 2,
      "name": "Amônia",
      "formula": "NH₃",
      "atoms": {
        "N": 1,
        "H": 3
      },
      "tip": "O nitrogênio forma três ligações simples e conserva um par não ligante.",
      "solution": [
        [
          0,
          1,
          1
        ],
        [
          0,
          2,
          1
        ],
        [
          0,
          3,
          1
        ]
      ]
    },
    {
      "stage": 2,
      "name": "Metano",
      "formula": "CH₄",
      "atoms": {
        "C": 1,
        "H": 4
      },
      "tip": "O carbono forma quatro ligações simples. O desenho na bancada é um esquema em 2D.",
      "solution": [
        [
          0,
          1,
          1
        ],
        [
          0,
          2,
          1
        ],
        [
          0,
          3,
          1
        ],
        [
          0,
          4,
          1
        ]
      ]
    },
    {
      "stage": 2,
      "name": "Dióxido de carbono",
      "formula": "CO₂",
      "atoms": {
        "C": 1,
        "O": 2
      },
      "tip": "Escolha ligação dupla e conecte cada oxigênio ao carbono: O=C=O.",
      "solution": [
        [
          0,
          1,
          2
        ],
        [
          0,
          2,
          2
        ]
      ]
    },
    {
      "stage": 2,
      "name": "Sulfeto de hidrogênio",
      "formula": "H₂S",
      "atoms": {
        "H": 2,
        "S": 1
      },
      "tip": "O enxofre pode formar duas ligações simples neste modelo introdutório.",
      "solution": [
        [
          0,
          2,
          1
        ],
        [
          1,
          2,
          1
        ]
      ]
    },
    {
      "stage": 2,
      "name": "Fosfina",
      "formula": "PH₃",
      "atoms": {
        "P": 1,
        "H": 3
      },
      "tip": "Aqui o fósforo forma três ligações simples e conserva um par não ligante.",
      "solution": [
        [
          0,
          1,
          1
        ],
        [
          0,
          2,
          1
        ],
        [
          0,
          3,
          1
        ]
      ]
    },
    {
      "stage": 3,
      "name": "Cianeto de hidrogênio",
      "formula": "HCN",
      "atoms": {
        "H": 1,
        "C": 1,
        "N": 1
      },
      "tip": "Monte H−C≡N: uma ligação simples e uma tripla.",
      "solution": [
        [
          0,
          1,
          1
        ],
        [
          1,
          2,
          3
        ]
      ]
    },
    {
      "stage": 3,
      "name": "Metanal",
      "formula": "CH₂O",
      "atoms": {
        "C": 1,
        "H": 2,
        "O": 1
      },
      "tip": "Conecte dois H ao C por ligações simples e um O ao C por uma dupla.",
      "solution": [
        [
          0,
          1,
          1
        ],
        [
          0,
          2,
          1
        ],
        [
          0,
          3,
          2
        ]
      ]
    },
    {
      "stage": 3,
      "name": "Metanol",
      "formula": "CH₃OH",
      "atoms": {
        "C": 1,
        "H": 4,
        "O": 1
      },
      "tip": "Monte CH₃ ligado a OH. Todas as ligações são simples.",
      "solution": [
        [
          0,
          1,
          1
        ],
        [
          0,
          2,
          1
        ],
        [
          0,
          3,
          1
        ],
        [
          0,
          5,
          1
        ],
        [
          5,
          4,
          1
        ]
      ]
    }
  ],
  "ion": [
    {
      "name": "Cloreto de sódio",
      "formula": "NaCl",
      "atoms": {
        "Na": 1,
        "Cl": 1
      },
      "tip": "Um Na⁺ equilibra um Cl⁻. O sólido é um retículo de íons; NaCl indica a proporção 1:1.",
      "stage": 0
    },
    {
      "stage": 0,
      "name": "Fluoreto de potássio",
      "formula": "KF",
      "atoms": {
        "K": 1,
        "F": 1
      },
      "tip": "Um K⁺ equilibra um F⁻."
    },
    {
      "name": "Óxido de magnésio",
      "formula": "MgO",
      "atoms": {
        "Mg": 1,
        "O": 1
      },
      "tip": "Mg²⁺ e O²⁻ equilibram suas cargas na proporção 1:1.",
      "stage": 0
    },
    {
      "name": "Cloreto de magnésio",
      "formula": "MgCl₂",
      "atoms": {
        "Mg": 1,
        "Cl": 2
      },
      "tip": "O Mg²⁺ precisa de dois Cl⁻: +2 − 1 − 1 = 0.",
      "stage": 1
    },
    {
      "name": "Fluoreto de cálcio",
      "formula": "CaF₂",
      "atoms": {
        "Ca": 1,
        "F": 2
      },
      "tip": "Um Ca²⁺ combina com dois F⁻ para equilibrar as cargas.",
      "stage": 1
    },
    {
      "name": "Sulfeto de sódio",
      "formula": "Na₂S",
      "atoms": {
        "Na": 2,
        "S": 1
      },
      "tip": "Dois Na⁺ equilibram um S²⁻.",
      "stage": 1
    },
    {
      "stage": 1,
      "name": "Óxido de alumínio",
      "formula": "Al₂O₃",
      "atoms": {
        "Al": 2,
        "O": 3
      },
      "tip": "Dois Al³⁺ e três O²⁻ somam +6 e −6. Distribua os pareamentos entre os íons."
    },
    {
      "stage": 2,
      "name": "Hidróxido de sódio",
      "formula": "NaOH",
      "atoms": {
        "Na": 1,
        "OH": 1
      },
      "tip": "OH⁻ é um único íon composto por O e H. Conecte-o inteiro ao Na⁺."
    },
    {
      "stage": 2,
      "name": "Cloreto de amônio",
      "formula": "NH₄Cl",
      "atoms": {
        "NH4": 1,
        "Cl": 1
      },
      "tip": "NH₄⁺ é um cátion composto. Um NH₄⁺ equilibra um Cl⁻."
    },
    {
      "stage": 2,
      "name": "Nitrato de potássio",
      "formula": "KNO₃",
      "atoms": {
        "K": 1,
        "NO3": 1
      },
      "tip": "NO₃⁻ tem carga total −1. O grupo inteiro age como uma unidade."
    },
    {
      "stage": 2,
      "name": "Carbonato de cálcio",
      "formula": "CaCO₃",
      "atoms": {
        "Ca": 1,
        "CO3": 1
      },
      "tip": "Ca²⁺ e CO₃²⁻ combinam na proporção 1:1."
    },
    {
      "stage": 2,
      "name": "Sulfato de magnésio",
      "formula": "MgSO₄",
      "atoms": {
        "Mg": 1,
        "SO4": 1
      },
      "tip": "Um Mg²⁺ equilibra um SO₄²⁻. Preserve o grupo sulfato inteiro."
    },
    {
      "stage": 3,
      "name": "Hidróxido de cálcio",
      "formula": "Ca(OH)₂",
      "atoms": {
        "Ca": 1,
        "OH": 2
      },
      "tip": "Dois grupos OH⁻ para cada Ca²⁺. Os parênteses agrupam o íon composto."
    },
    {
      "stage": 3,
      "name": "Nitrato de alumínio",
      "formula": "Al(NO₃)₃",
      "atoms": {
        "Al": 1,
        "NO3": 3
      },
      "tip": "Um Al³⁺ precisa de três NO₃⁻. Cada nitrato vale uma carga negativa."
    },
    {
      "stage": 3,
      "name": "Carbonato de amônio",
      "formula": "(NH₄)₂CO₃",
      "atoms": {
        "NH4": 2,
        "CO3": 1
      },
      "tip": "Dois cátions compostos NH₄⁺ equilibram um ânion composto CO₃²⁻."
    },
    {
      "stage": 3,
      "name": "Fosfato de cálcio",
      "formula": "Ca₃(PO₄)₂",
      "atoms": {
        "Ca": 3,
        "PO4": 2
      },
      "tip": "Três Ca²⁺ equilibram dois PO₄³⁻: +6 e −6."
    },
    {
      "stage": 3,
      "name": "Sulfato de alumínio",
      "formula": "Al₂(SO₄)₃",
      "atoms": {
        "Al": 2,
        "SO4": 3
      },
      "tip": "Dois Al³⁺ e três SO₄²⁻: distribua seis unidades de carga entre os grupos."
    }
  ]
};
function bondTotal(id,bonds){return bonds.reduce((n,b)=>n+((b.a===id||b.b===id)?b.order:0),0)}
function connected(atoms,bonds){if(!atoms.length)return false;const seen=new Set([atoms[0].id]);let change=true;while(change){change=false;for(const b of bonds){if(seen.has(b.a)&&!seen.has(b.b)){seen.add(b.b);change=true}if(seen.has(b.b)&&!seen.has(b.a)){seen.add(b.a);change=true}}}return seen.size===atoms.length}
function validate(atoms,bonds,challenge,mode){
 const counts={};for(const a of atoms)counts[a.el]=(counts[a.el]||0)+1;
 const label=s=>ELEMENTS[s]?.symbol||s;
 const changes=[];
 for(const [s,n]of Object.entries(challenge.atoms)){
  const actual=counts[s]||0;
  if(actual<n)changes.push(`Adicione ${n-actual} ${label(s)}: a fórmula pede ${n} e há ${actual} na bancada.`);
  if(actual>n)changes.push(`Remova ${actual-n} ${label(s)}: a fórmula pede ${n} e há ${actual} na bancada.`);
 }
 for(const s of Object.keys(counts))if(!(s in challenge.atoms))changes.push(`Remova ${label(s)}: essa espécie não participa de ${challenge.formula}.`);
 if(changes.length)return {ok:false,message:'Confira a composição. '+changes.join(' ')};
 if(!connected(atoms,bonds)){
  const isolated=atoms.filter(a=>!bonds.some(b=>b.a===a.id||b.b===a.id));
  const detail=isolated.length?` Há ${isolated.length} partícula(s) sem conexão.`:' Existem grupos separados na bancada.';
  return {ok:false,message:'A composição está correta, mas a montagem ainda não está conectada.'+detail+(mode==='cov'?' Aproxime e alinhe os domínios verdes disponíveis para formar as ligações.':' Aproxime participantes com sinais opostos para completar as associações.')};
 }
 if(mode==='cov'){
  const missing=[];
  for(const a of atoms){const e=ELEMENTS[a.el],n=bondTotal(a.id,bonds);
   if(n<e.max)missing.push(`${label(a.el)} tem ${n} de ${e.max} pares compartilhados necessários neste modelo; falta(m) ${e.max-n}.`);
   if(n>e.max)missing.push(`${label(a.el)} tem ${n} pares compartilhados, acima dos ${e.max} previstos neste modelo. Desfaça uma ligação e reorganize.`);
  }
  if(missing.length)return {ok:false,message:missing.join(' ')+' Uma ligação simples conta um par; dupla, dois; tripla, três.'};
 }else{
  const charge=atoms.reduce((n,a)=>n+ELEMENTS[a.el].q,0);
  if(charge!==0)return {ok:false,message:`A carga total é ${charge>0?'+':''}${charge}. As cargas positivas e negativas precisam somar zero; reveja a proporção de íons.`};
  for(const a of atoms){const used=bondTotal(a.id,bonds),needed=Math.abs(ELEMENTS[a.el].q);
   if(used!==needed)return {ok:false,message:used<needed?`${label(a.el)} ainda tem ${needed-used} unidade(s) de carga sem pareamento. Aproxime um participante de sinal oposto com capacidade disponível. A carga do íon permanece; a associação equilibra o conjunto.`:`${label(a.el)} tem associações em excesso. Desfaça a última associação e redistribua as unidades de carga.`};
  }
 }
 return {ok:true,message:mode==='cov'?'Molécula construída! Os pares compartilhados completam o dueto do H e o octeto dos demais átomos deste desafio. Compare sua montagem com o desenho organizado abaixo.':'Cargas equilibradas! Você encontrou a proporção de íons do composto. No sólido, essa proporção se repete em um retículo cristalino. Veja a proporção organizada abaixo.'};
}
if(typeof module!=='undefined')module.exports={ELEMENTS,STAGES,CHALLENGES,bondTotal,connected,validate};
