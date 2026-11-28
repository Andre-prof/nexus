# NEXUS — Laboratório de ligações

Trilha atual: versão filtrada do áudio do usuário para reduzir a textura e destacar o baixo rítmico. Arquivo ativo: dist/assets/nexus-music-loop-smooth.wav, derivado do corte mais recente do usuário com a emenda suavizada em 12 ms. Original preservado em dist/assets/nexus-music-user.mp3. Volume inicial 22%, separado dos efeitos. Teste: node test-user-music.cjs. As descrições de síntese abaixo registram versões anteriores.

Protótipo independente em português. Abra `dist/index.html` em um navegador. Funciona sem servidor ou dependências externas, com progresso salvo no navegador quando disponível.

13 elementos e 6 íons compostos; 16 desafios covalentes e 17 iônicos. Cada atividade tem quatro níveis selecionáveis e avanço para o próximo desafio após validação. O estoque mostra as espécies usadas no nível escolhido. Arraste partículas para conectar; os controles também permitem selecionar e conectar pelo teclado. Efeitos “plop” sintetizados com Web Audio e trilha original de baixo eletrônico com controles independentes.

Identidade NEXUS na paleta azul original, com realces ciano, com subtítulo Laboratório de ligações. A trilha original está em `dist/music.js`: riff de dezesseis compassos em 6/8, a 112 BPM por semínima pontuada, corda dedilhada sintetizada, ghost notes e slides curtos, filtro passa-baixas de 550 Hz e compressor. Volume inicial de 22%; inicia por gesto no botão Música ou ao escolher uma atividade. Não usa música, gravação ou melodia do vídeo de referência. Pausa ao ocultar a página, respeita desligamento manual e evita duplicar o agendador. O teste de navegador verifica início, pausa, volume, filtro, ausência de trilhas sobrepostas e independência dos efeitos. O visual está em `dist/nexus.css`.

Covalentes: dois átomos iguais; dois diferentes; mais de dois átomos; três elementos e cadeias. Iônicas: proporção 1:1 entre íons monoatômicos; proporções diferentes; introdução a íons compostos; proporções complexas com íons compostos. Íons compostos disponíveis: OH⁻, NH₄⁺, NO₃⁻, CO₃²⁻, SO₄²⁻ e PO₄³⁻. Os grupos são fornecidos já formados e permanecem inteiros.

Modelo introdutório: dueto para H, octeto usual para C/N/O/F/P/S/Cl nos desafios propostos. Não modela radicais, octetos expandidos, geometria 3D, energia ou polaridade quantitativa. Nos desafios iônicos com elementos simples, os participantes começam neutros: elétrons da camada de valência percorrem arcos do metal ao receptor e as cargas se atualizam conforme a transferência. A camada anterior completa passa a ser a valência do cátion após esvaziar a externa. Nos desafios com íons compostos, todos os participantes já são íons; a associação equilibra cargas sem transferir elétrons adicionais aos grupos. As linhas iônicas indicam associação eletrostática, não pares compartilhados nem um retículo completo.

Teste da transferência: `node check-ionic.cjs`. O teste de navegador `node browser-probe.cjs` cobre NaCl (animação e desfazer), MgO (dois elétrons), MgCl₂ (duas etapas) e CaCO₃ (grupos preformados).

Verificação: `node check.cjs` e `node --check dist/app.js`.

Ligações covalentes exigem orientação: arraste um domínio para girar somente seus elétrons, a borda para girar o conjunto e o centro para mover. Os domínios verdes dos dois átomos precisam apontar um para o outro (tolerância de 36°, com encaixe no alinhamento exato ao soltar) e estar próximos antes da mesclagem. Q/E giram o domínio selecionado; sem seleção de domínio, giram o conjunto. A escolha da ordem reorganiza os elétrons livres em grupos de 1, 2 ou 3 para a ligação. Pares não ligantes aparecem em roxo; os domínios livres podem ser reorientados sem desfazer conexões existentes neste modelo 2D. Testes de orientação: `node check-domains.cjs`.

O seletor da ordem fica acima da bancada. Desafios com uma única ordem de ligação iniciam nessa ordem (O₂ e CO₂: dupla; N₂: tripla). Desafios com ordens mistas começam em simples. O seletor agrupa os elétrons, sem forçar uma ordem global: a quantidade de pares disponíveis e alinhados determina a ligação. É possível completar uma ligação existente alinhando os elétrons restantes e aproximando novamente. Guias de proximidade indicam se os domínios estão alinhados.

Abertura com cientista maior e glow azul, esferas aqua em camadas independentes com flutuação, detalhes orbitais e controles arredondados. A animação respeita a preferência `prefers-reduced-motion` do dispositivo. A direção visual está em `dist/orbital.css`; a camada do cientista e seu prompt estão documentados em `image-prompt.md`.

O painel acima da bancada informa ao vivo se falta aproximação ou rotação. O tracejado verde só aparece quando o mesmo critério de união está satisfeito. Scripts e estilos são versionados na URL para evitar reuso de versões antigas. Teste com mouse em Chrome isolado: node browser-probe.cjs (usa Playwright do runtime local); cobre distância, desalinhamento, alinhamento aproximado, tracejado durante arraste, união ao soltar e validação do O₂.


Movimento independente: cada domínio mantém um deslocamento angular próprio, sem alterar a rotação dos outros. O encaixe da ligação ajusta apenas os dois domínios envolvidos. O teste de navegador monta H–C≡N preservando C–H e verifica arraste individual e Q/E.

Correção do HCN: C–H e C≡N podem ser formadas sem alternar o agrupamento global, e uma ligação C–N pode receber pares adicionais. Testes: node check-contact.cjs e o fluxo misto no navegador. Música com ganho reforçado e harmônico grave adicional para caixas pequenas; a saída real foi medida em RMS acima de 0,012 no volume inicial. Prévia: output/nexus-baixo-preview.wav, gerada por node audio-preview.cjs.

Revisão pela referência local: ver music-reference-notes.md. Prévia atual: output/nexus-baixo-riff-preview.wav.

Estrutura musical atual: nota-base repetida por vários compassos, variação curta e retorno à base; mantém 6/8 e 112 BPM. Prévia: output/nexus-baixo-base-variacoes-preview.wav.



