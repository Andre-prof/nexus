# Laboratório de Ligações

Protótipo independente em português. Abra `dist/index.html` em um navegador. Funciona sem servidor ou dependências externas, com progresso salvo no navegador quando disponível.

13 elementos e 6 íons compostos; 16 desafios covalentes e 17 iônicos. Cada atividade tem quatro níveis selecionáveis e avanço para o próximo desafio após validação. O estoque mostra as espécies usadas no nível escolhido. Arraste partículas para conectar; os controles também permitem selecionar e conectar pelo teclado. Efeitos “plop” sintetizados com Web Audio, sem música.

Covalentes: dois átomos iguais; dois diferentes; mais de dois átomos; três elementos e cadeias. Iônicas: proporção 1:1 entre íons monoatômicos; proporções diferentes; introdução a íons compostos; proporções complexas com íons compostos. Íons compostos disponíveis: OH⁻, NH₄⁺, NO₃⁻, CO₃²⁻, SO₄²⁻ e PO₄³⁻. Os grupos são fornecidos já formados e permanecem inteiros.

Modelo introdutório: dueto para H, octeto usual para C/N/O/F/P/S/Cl nos desafios propostos. Não modela radicais, octetos expandidos, geometria 3D, energia ou polaridade quantitativa. Íons já formados no módulo iônico; as linhas são pareamentos didáticos de carga, não ligações covalentes nem uma representação completa do retículo.

Verificação: `node check.cjs` e `node --check dist/app.js`.

Abertura com cientista maior e glow azul, esferas aqua em camadas independentes com flutuação, detalhes orbitais e controles arredondados. A animação respeita a preferência `prefers-reduced-motion` do dispositivo. A direção visual está em `dist/orbital.css`; a camada do cientista e seu prompt estão documentados em `image-prompt.md`.
