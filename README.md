# Laboratório de Ligações

Protótipo independente em português. Abra `dist/index.html` em um navegador. Funciona sem servidor ou dependências externas, com progresso salvo no navegador quando disponível.

13 elementos e 6 íons compostos; 16 desafios covalentes e 17 iônicos. Cada atividade tem quatro níveis selecionáveis e avanço para o próximo desafio após validação. O estoque mostra as espécies usadas no nível escolhido. Arraste partículas para conectar; os controles também permitem selecionar e conectar pelo teclado. Efeitos “plop” sintetizados com Web Audio, sem música.

Covalentes: dois átomos iguais; dois diferentes; mais de dois átomos; três elementos e cadeias. Iônicas: proporção 1:1 entre íons monoatômicos; proporções diferentes; introdução a íons compostos; proporções complexas com íons compostos. Íons compostos disponíveis: OH⁻, NH₄⁺, NO₃⁻, CO₃²⁻, SO₄²⁻ e PO₄³⁻. Os grupos são fornecidos já formados e permanecem inteiros.

Modelo introdutório: dueto para H, octeto usual para C/N/O/F/P/S/Cl nos desafios propostos. Não modela radicais, octetos expandidos, geometria 3D, energia ou polaridade quantitativa. Íons já formados no módulo iônico; as linhas são pareamentos didáticos de carga, não ligações covalentes nem uma representação completa do retículo.

Verificação: `node check.cjs` e `node --check dist/app.js`.

Ligações covalentes exigem orientação: arraste a borda ou os domínios para girar e o centro para mover. Os domínios verdes dos dois átomos precisam apontar um para o outro (tolerância de 36°, com encaixe no alinhamento exato ao soltar) e estar próximos antes da mesclagem. Q/E também giram. A escolha da ordem reorganiza os elétrons livres em grupos de 1, 2 ou 3 para a ligação. Pares não ligantes aparecem em roxo; os domínios livres podem ser reorientados sem desfazer conexões existentes neste modelo 2D. Testes de orientação: `node check-domains.cjs`.

O seletor da ordem fica acima da bancada. Desafios com uma única ordem de ligação iniciam nessa ordem (O₂ e CO₂: dupla; N₂: tripla). Desafios com ordens mistas começam em simples. É possível substituir a ordem de uma ligação existente selecionando outra ordem, alinhando e aproximando novamente. Guias de proximidade indicam se os domínios estão alinhados.

Abertura com cientista maior e glow azul, esferas aqua em camadas independentes com flutuação, detalhes orbitais e controles arredondados. A animação respeita a preferência `prefers-reduced-motion` do dispositivo. A direção visual está em `dist/orbital.css`; a camada do cientista e seu prompt estão documentados em `image-prompt.md`.

O painel acima da bancada informa ao vivo se falta aproximação ou rotação. O tracejado verde só aparece quando o mesmo critério de união está satisfeito. Scripts e estilos são versionados na URL para evitar reuso de versões antigas. Teste com mouse em Chrome isolado: node browser-probe.cjs (usa Playwright do runtime local); cobre distância, desalinhamento, alinhamento aproximado, tracejado durante arraste, união ao soltar e validação do O₂.
