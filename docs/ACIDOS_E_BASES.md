# Ácidos e bases no NEXUS

Módulo incluído na atualização do GitHub Pages de 28 de novembro de 2026. O módulo tem estado, modelos e validações próprios para não aplicar as valências simplificadas da bancada covalente a espécies como H₃O⁺, NH₄⁺ e BF₃.

## Percurso

O aluno escolhe uma teoria e um desafio, seleciona as espécies e as coloca nas âncoras por clique ou arraste. A transformação é seguida por uma questão de interpretação. Apenas realizar a animação não conclui o desafio: é necessário responder corretamente. O progresso é salvo por identificadores estáveis em `nexus-acids-progress-v1` no navegador.

O botão Comparar as teorias abre explicações sobre os diferentes enfoques. Há exemplos de comparação específicos para a reação de HCl com água e para NH₃ com BF₃; outros desafios apresentam uma síntese geral das três perspectivas.

## Catálogo inicial

| Teoria | Desafios |
| --- | --- |
| Arrhenius | HCl em água; dissociação de NaOH; proporção de Ca(OH)₂; dissolução de NaCl como contraste; neutralização com íons espectadores |
| Brønsted–Lowry | HCl/H₂O e conjugados; água doando H⁺ a NH₃; autoionização da água; H₃O⁺ reagindo com OH⁻ |
| Lewis | Aduto NH₃–BF₃; NH₃ recebendo H⁺; H₂O recebendo H⁺ |

## Interações

- Arrhenius apresenta o meio aquoso e um controle para adicionar a substância à água. A ionização do HCl mostra transferência de H⁺; os hidróxidos e o sal mostram separação de íons já constituintes do composto.
- Brønsted–Lowry permite puxar o H indicado até o receptor. O par da ligação permanece no doador. Um botão oferece alternativa ao arraste.
- Lewis permite girar o par com arraste, Q/E ou botões. O contato precisa estar orientado para o receptor. O par passa a participar de uma ligação, não de uma transferência redox com íons separados.
- Mostrar elétrons alterna o detalhamento estático. O par ativo de Lewis continua visível como controle da interação.
- Reiniciar ou sair cancela uma animação pendente. A preferência por movimento reduzido mostra diretamente o resultado, sem trajetória animada. Em telas estreitas, a bancada pode ser deslocada horizontalmente; as âncoras e ações também são acessíveis por botões.

## Convenções e limites

### Hidratação e páginas internas

Nos exemplos aquosos de Arrhenius e Brønsted–Lowry, íons dissolvidos são apresentados com águas de hidratação angulares, com 104,5 graus entre O–H. Oxigênio parcial negativo aponta para cátions; hidrogênios parciais positivos apontam para ânions. O número de águas desenhado é esquemático, não um número de coordenação fixo. H⁺ não recebe uma camada isolada: em água, ele continua sendo representado como H₃O⁺. Os íons espectadores também são hidratados.

As referências no rodapé agora abrem páginas do próprio jogo: Arrhenius, Brønsted–Lowry, Lewis e hidratação. A nova imagem do cientista apresenta os conceitos em outra pose. A página de hidratação permite alternar entre Na⁺ e Cl⁻. Voltar à atividade preserva reagentes, reação e pergunta. Os endereços usam fragmentos como `#conceitos/lewis`, compatíveis com hospedagem estática. Fontes externas permanecem nesta documentação, sem tirar o aluno do jogo.

`dist/concepts.js` e `dist/concepts.css` implementam essas páginas. A origem da nova arte e o prompt estão em `docs/CIENTISTA_PROFESSOR.md`. `browser-concepts.cjs` verifica páginas, navegação, persistência da atividade, orientação da hidratação e layout estreito.

As representações são planas e ilustram um evento, não concentrações, proporções de equilíbrio ou velocidades. As reações da água e da amônia exibem setas de equilíbrio e explicações sobre sua extensão; não há simulação cinética ou cálculo de pH, pOH, Ka ou Kw.

Ca(OH)₂ mostra a proporção da parte dissolvida e tem solubilidade limitada. NaCl não representa todos os sais: outros podem sofrer hidrólise. Na neutralização, Na⁺ e Cl⁻ permanecem como espectadores em solução.

BF₃ começa com seis elétrons ao redor do boro. O aduto apresenta N com carga formal +1 e B com carga formal -1, mantendo a carga total nula. Em NH₄⁺ as quatro ligações N–H são equivalentes; a origem do par não cria um tipo permanente de ligação. H⁺ isolado nos desafios de Lewis é uma etapa esquemática; em água o próton está solvatado.

Este primeiro módulo usa reações predeterminadas, sem sandbox, resistência de arraste dependente de força ácida ou integração de moléculas construídas na bancada covalente. Esses recursos podem ser avaliados depois.

## Arquivos e verificação

`dist/acid-data.js` contém espécies, composição, carga, pares eletrônicos e os 12 desafios. `dist/acid-game.js` controla interface, gestos, animações e progresso. `dist/acid-game.css` mantém o tema azul/ciano e adapta o layout.

`node check-acids.cjs` confere conservação de átomos, carga e elétrons, cargas formais do aduto, relações de conjugação e limites dos gestos. `browser-acids.cjs` exercita os 12 desafios no navegador, incluindo respostas erradas, alinhamento, arraste, persistência, cancelamento e navegação. O script de navegador aceita os caminhos de Playwright e Chrome pelas variáveis `NEXUS_PLAYWRIGHT` e `NEXUS_CHROME`.

Referências conceituais consultadas: [OpenStax sobre ácidos e bases e Brønsted–Lowry](https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases), [Lewis](https://openstax.org/books/chemistry-2e/pages/15-2-lewis-acids-and-bases) e [estruturas de Lewis](https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures). Os textos e desafios são próprios do NEXUS.
