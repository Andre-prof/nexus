# Primeira etapa de evolução do NEXUS

Alterações desenvolvidas e verificadas localmente em 28 de novembro de 2026 e incluídas na atualização do GitHub Pages autorizada pelo proponente.

## Implementado

- Guia inicial de três passos, específico para covalentes e iônicas. Não bloqueia a bancada, pode ser fechado e reaberto. A conclusão ou dispensa é lembrada no navegador, separadamente por atividade.
- Feedback de composição com quantidades a adicionar ou remover e indicação de espécies indevidas. Composição correta com grupos separados recebe orientação de conexão; valência incompleta informa pares compartilhados e o que falta. A correção química continua usando as regras existentes.
- Arraste pelo centro move todas as partículas do componente conectado. As setas fazem o mesmo. O limite da bancada considera o conjunto para evitar esticar as ligações nas bordas. O encaixe de uma nova ligação desloca o conjunto envolvido, preservando conexões anteriores.
- Painel após a validação correta com estrutura de Lewis, comprimentos uniformes e pares isolados opcionais. O desenho usa o grafo efetivamente montado, sem substituir suas conexões por uma resposta pronta. Após o acerto, a bancada covalente também é centralizada e endireitada, com espaçamento uniforme e pares isolados voltados para regiões livres. Nos iônicos, mostra espécies e cargas em proporção, sem desenhar ligações covalentes entre os íons. Alterar a bancada esconde o painel anterior.

## Verificações realizadas

Os cinco testes de regras existentes passaram. `check-experience.cjs` cobre translação dos conjuntos, limites, ausência de sobreposição dos símbolos e comprimentos uniformes para as 16 moléculas, contagem de pares isolados, preservação de átomos e conexões e mensagens específicas.

`browser-experience.cjs` verifica o guia e sua persistência, feedback, painel de H₂O e HCN, alternância de pares isolados, proporção iônica de Ca₃(PO₄)₂, arraste real com mouse, movimento por teclado, reinício e viewport de 390 pixels. `browser-probe.cjs` também passou para os fluxos anteriores de O₂, HCN e transferências iônicas. São verificações técnicas locais, sem avaliação pedagógica com alunos ou teste em celular físico.

## Limites desta etapa

### Explicações do cientista nas ligações

As atividades covalente e iônica incluem o botão **O cientista explica**, que abre a página correspondente dentro do jogo usando a mesma arte do cientista apresentador já existente. O retorno mantém partículas, conexões, seleção e desafio. Quando a página foi aberta da mesma atividade, **Voltar à minha montagem** também preserva o estado. Uma explicação não pode ser aberta no meio de uma transferência iônica em andamento.

Na página covalente é possível alternar H₂, O₂, N₂, H₂O e HCN, com pares compartilhados e isolados visíveis. O texto explica ordens de ligação, dueto, octeto, gestos e limites da representação 2D. Na página iônica, NaCl e MgCl₂ permitem comparar átomos neutros e íons; Ca(OH)₂ demonstra proporção e preservação dos grupos compostos, sem simular uma nova transferência para esses grupos.

Os endereços `#conceitos/covalent` e `#conceitos/ionic` também permitem entrada direta. `browser-bond-lessons.cjs` confere contagens de elétrons dos cinco exemplos covalentes, cargas e proporções iônicas, retorno com estado preservado, abertura por endereço e tela estreita. A suíte das páginas de ácidos e hidratação também passou após essa ampliação.

O desenho final é uma representação plana de Lewis; não é VSEPR nem um modelo 3D. Não foi alterado o catálogo, o sistema de conectividades aceitas ou a persistência da bancada. Acessibilidade ainda precisa de auditoria; o guia é instrutivo, não um tutorial interativo que exige completar cada gesto.

## Próximas etapas propostas

1. Avaliar e ajustar esta experiência com o proponente e professores.
2. Polaridade e eletronegatividade, distinguindo ligação polar de molécula polar.
3. Ampliar o catálogo iônico dentro das regras suportadas.
4. Geometria molecular básica como visualização distinta de Lewis.
5. Forças intermoleculares simplificadas.
6. pH e colisões moleculares em módulos próprios.

Antes de ampliar o catálogo covalente para isômeros, definir conectividades aceitas por desafio. A documentação de projeto em PDF permanece como retrato da revisão original.
