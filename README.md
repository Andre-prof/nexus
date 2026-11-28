# NEXUS — Laboratório de ligações

**Um jogo educativo em português para explorar como os átomos compartilham elétrons, formam íons e se combinam em compostos.**

[Jogar no navegador](https://andre-prof.github.io/nexus/) · [Documento de projeto e avaliação](docs/NEXUS_Documento_de_Projeto.pdf)

![Abertura do NEXUS com cientista em neon azul e seleção das atividades](docs/images/nexus-abertura.png)

## Para que serve

O NEXUS transforma a montagem de ligações químicas em uma atividade interativa. O estudante escolhe espécies, posiciona partículas em uma bancada e orienta elétrons de valência para construir representações de moléculas ou combinar íons. A proposta é apoiar aulas introdutórias de química, permitindo experimentar, observar o resultado e discutir o raciocínio com o professor.

O jogo trabalha compartilhamento e transferência de elétrons, dueto do hidrogênio e octeto nos desafios propostos, ligações simples, duplas e triplas, formação de cátions e ânions e proporções que equilibram cargas. Também introduz íons compostos e a interpretação de índices e parênteses em fórmulas.

É um protótipo em desenvolvimento. Os testes verificam seu comportamento técnico; sua eficácia pedagógica ainda precisa de avaliação com professores e alunos.

## Três atividades e 45 desafios

| Atividade | Progressão | Exemplos |
| --- | --- | --- |
| Ligações covalentes · 16 desafios | Dois átomos iguais; dois diferentes; moléculas maiores; três elementos e cadeias | H₂, O₂, N₂, HF, H₂O, NH₃, CH₄, CO₂, HCN e CH₃OH |
| Ligações iônicas · 17 desafios | Transferência entre dois átomos; proporções maiores; íons compostos; proporções com grupos compostos | NaCl, MgO, MgCl₂, Al₂O₃, NaOH, Ca(OH)₂, Ca₃(PO₄)₂ e Al₂(SO₄)₃ |
| Ácidos e bases · 12 desafios | Arrhenius; Brønsted–Lowry; Lewis; interpretação e comparação das teorias | Dissociação de NaOH, neutralização, pares conjugados e aduto NH₃–BF₃ |

As duas atividades de ligações têm quatro níveis selecionáveis, com acesso livre. Ácidos e bases tem cinco desafios de Arrhenius, quatro de Brønsted–Lowry e três de Lewis. O inventário da bancada de ligações contém **13 elementos** — H, C, N, O, F, P, S, Cl, Na, K, Mg, Ca e Al — e **6 íons compostos**: OH⁻, NH₄⁺, NO₃⁻, CO₃²⁻, SO₄²⁻ e PO₄³⁻. As espécies disponíveis dependem do nível escolhido.

## Como jogar

1. Escolha uma atividade, um nível e um desafio.
2. Leia a fórmula e a dica; clique no banco de espécies ou arraste partículas para a bancada.
3. No modo covalente, arraste um domínio verde para girar seus elétrons independentemente. Arrastar a borda gira o conjunto; arrastar o centro move o átomo.
4. Aproxime domínios disponíveis e alinhados. O tracejado aparece quando o contato permite uma ligação; solte para uni-los. O agrupamento de elétrons ajuda a preparar contatos simples, duplos ou triplos.
5. No modo iônico com elementos simples, aproxime doador e receptor e observe os elétrons percorrerem um arco, formando as cargas. Nos desafios com íons compostos, os participantes já chegam carregados e devem ser associados em proporções corretas.
6. Use **Verificar montagem** para receber o retorno e registrar a conclusão no navegador.

Setas movem a partícula selecionada. **Q/E** giram o domínio selecionado ou o conjunto; **Delete** remove uma partícula. O diálogo **Como jogar** explica os controles. Música e efeitos “plop” têm controles independentes; a reprodução de áudio depende de interação do usuário.

O progresso é local: não há conta de aluno, sincronização entre dispositivos ou painel de turma. A montagem em andamento não é recuperada ao trocar de desafio ou fechar a sessão.

### Ácidos e bases

A abertura inclui uma terceira atividade, com **12 novos desafios**: cinco de Arrhenius, quatro de Brønsted–Lowry e três de Lewis. O aluno posiciona espécies, observa transformações em água, transfere H⁺ ou orienta pares eletrônicos e responde a perguntas. O módulo mantém o visual do NEXUS, mostra fórmulas e cargas e oferece comparação das teorias. Não calcula pH ou constantes de equilíbrio. Os íons em água mostram hidratação orientada pela polaridade. As explicações de Arrhenius, Brønsted–Lowry, Lewis e hidratação abrem dentro do jogo, com o cientista em nova pose e retorno à atividade preservando seu estado. Veja [a documentação do módulo](docs/ACIDOS_E_BASES.md).

### Guia, organização da bancada e explicações

A primeira etapa de melhorias acrescenta um guia rápido de três passos por atividade, mensagens que detalham espécies faltantes ou excedentes e valências incompletas, arraste das partículas conectadas como conjunto e um painel de resultado após o acerto. Após o acerto, a bancada covalente também se organiza, preservando os átomos e as ligações; o painel mostra uma estrutura de Lewis com pares isolados opcionais ou a proporção dos íons, conforme a atividade. Esses desenhos não são uma representação de geometria 3D.

O guia pode ser reaberto pelo botão **Guia rápido**; a conclusão é lembrada neste navegador. As setas também movem toda a estrutura conectada. Alterar a bancada oculta o resultado anterior até uma nova verificação. Consulte [o registro das melhorias](docs/EVOLUCAO_LOCAL.md).

As atividades de ligações têm o botão **O cientista explica**, com páginas internas de conceitos, exemplos interativos e retorno à montagem sem perdê-la. A mesma seção reúne Arrhenius, Brønsted–Lowry, Lewis e hidratação.

## Uso pedagógico e limites do modelo

O professor pode pedir que o estudante preveja a combinação, construa a representação e explique por que ela funciona. Comparar O₂ com N₂, NaCl com MgCl₂ e Ca(OH)₂ com Ca₃(PO₄)₂ ajuda a discutir pares compartilhados, cargas e proporções.

Os desenhos são modelos didáticos 2D. Não calculam geometria molecular, eletronegatividade quantitativa, energia, orbitais quânticos, ressonância ou um retículo cristalino completo. O arco iônico é uma convenção visual, não uma trajetória física real. Os grupos de elétrons manipuláveis não representam necessariamente um único orbital. Íons compostos são fornecidos inteiros, sem montagem de suas ligações internas.

A correção atual verifica composição, conectividade e saturação das valências ou pareamento de cargas. **Não compara toda a conectividade com uma solução molecular específica**; isso precisa evoluir antes de ampliar o catálogo para isômeros. O arraste em conjunto preserva as distâncias existentes, sem otimização física de ligações. Acessibilidade e uso em aparelhos reais ainda precisam de auditoria.

O [documento de projeto](docs/NEXUS_Documento_de_Projeto.pdf), com 23 páginas, detalha regras internas, catálogo completo, limitações, testes, prioridades e uma ficha de avaliação. Ele retrata a revisão anterior à publicação no GitHub; suas referências à hospedagem privada descrevem aquele momento. A edição deste repositório é disponibilizada pelo GitHub Pages.

## Executar localmente

O aplicativo é estático, feito com HTML, CSS, JavaScript e SVG, sem framework ou dependências externas de execução. Com Python instalado, na raiz do repositório:

```sh
python -m http.server 8000 --directory dist
```

Abra <http://localhost:8000>. Outro servidor HTTP estático também pode servir a pasta `dist`. Não há backend de química nem dependência do servidor do Collisions. O projeto ainda não oferece PWA ou instalador offline.

## Estrutura do código

| Caminho | Função |
| --- | --- |
| `dist/index.html` | Abertura, controles e bancada SVG |
| `dist/chemistry.js` | Elementos, íons, níveis, desafios e validação |
| `dist/domains.js` | Domínios covalentes, alinhamento e plano de contato |
| `dist/ionic.js` | Cargas, transferência animada e associação iônica |
| `dist/app.js` | Estado, gestos, teclado, navegação e desenho |
| `dist/music.js` | Reprodução, volume, pausa e repetição musical |
| `dist/acid-data.js` e `dist/acid-game.js` | Espécies, desafios, reações, hidratação e questões de ácidos e bases |
| `dist/concepts.js` | Seis páginas de explicações com exemplos interativos e o cientista apresentador |
| `dist/presentation.js` e `dist/experience.js` | Movimento de conjuntos, desenho final e guia rápido |
| `dist/*.css` e `dist/assets/` | Identidade azul/ciano, estilos, imagens e áudio |
| `docs/` | Documento de projeto e imagens de apresentação |
| `.github/workflows/pages.yml` | Testes e publicação automática de `dist` no GitHub Pages |

A música ativa é `dist/assets/nexus-music-loop-smooth.wav`, preparada a partir do trecho fornecido pelo proponente, com suavização da emenda. Arquivos em `music-history/` e notas de referência registram experiências anteriores; não descrevem necessariamente a trilha ativa.

## Verificações

Com Node.js instalado, execute:

```sh
node check.cjs
node check-domains.cjs
node check-contact.cjs
node check-ionic.cjs
node check-oxygen-flow.cjs
node check-experience.cjs
node check-acids.cjs
```

Esses testes cobrem catálogo, composição, valência, alinhamento, contatos simples e múltiplos, fluxo do O₂, cargas durante a transferência e íons compostos. São executados também no fluxo de publicação.

`browser-probe.cjs` e `test-user-music.cjs` apoiam a verificação automatizada em Chrome, mas ainda usam caminhos do ambiente de desenvolvimento original e precisam ser adaptados para outro computador. Não integram o teste portátil do GitHub Actions.

## Publicação e colaboração

O GitHub Pages publica apenas a pasta `dist`, após as verificações, a cada envio para `main`. A documentação permanece acessível no repositório. A configuração `.openai/hosting.json` registra a hospedagem original e não é necessária ao Pages.

Sugestões podem ser registradas nas [Issues](https://github.com/Andre-prof/nexus/issues), indicando a atividade, o desafio, o navegador, os passos e o resultado esperado. As prioridades iniciais são clareza científica, previsibilidade dos gestos, acessibilidade, feedback explicativo e critérios de correção mais completos.

## Origem e recursos

O projeto foi desenvolvido a partir da proposta pedagógica e das escolhas visuais e sonoras do proponente. O Collisions, da Playmada, foi apresentado como referência de interação. NEXUS é uma implementação independente, sem vínculo declarado com a Playmada, e não distribui o código-fonte do Collisions.

A imagem do cientista foi preparada para o projeto; a trilha deriva de áudio fornecido pelo proponente. A publicação não atribui uma licença de reutilização geral ao código ou aos recursos. Eventuais condições de redistribuição devem ser definidas pelo responsável pelo projeto.
