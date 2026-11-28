# Direção sonora do NEXUS

Referência fornecida: áudio AAC e vídeo MP4 em `C:/Users/Andre/Desktop/Colisions/Scott Pilgrim vs The World (Boss Battle #3-Bass Battle)/`, aproximadamente 75,08 segundos.

Análise por FFT do arquivo local: a maior parte da energia de vários trechos se concentra abaixo de 250 Hz, com componentes recorrentes na região de 60–62 Hz e 122–125 Hz. O arquivo contém a cena completa; as medições não equivalem a transcrição musical ou identificação precisa de cada instrumento.

Decisão de composição: riff original, registro grave em torno de B1 e notas próximas, com silêncio entre frases, notas curtas, ghost notes, variação de intensidade e pequenos slides. O timbre anterior de osciladores contínuos foi substituído por corda dedilhada sintetizada por linha de atraso com amortecimento, saturação suave e filtro que fecha após o ataque. A filtragem final de 550 Hz mantém o grave sem pratos ou linhas agudas. A marcação regular de bumbo foi retirada.

Não há gravação ou sample do filme no jogo. O arquivo de referência permanece fora da distribuição. A composição original usa dezesseis compassos em 6/8 a 112 BPM (semínima pontuada) e o volume inicial continua em 22%, com controles independentes para música e efeitos.

Prévia revisada: `output/nexus-baixo-6-8-preview.wav`, gerada por `node audio-preview.cjs output/nexus-baixo-6-8-preview.wav`. Verificação da reprodução e controles: `node browser-probe.cjs --music-only`.

Revisão métrica: acentos em dois grupos de três, grade de seis subdivisões por pulso e motivo melódico reescrito com saltos de quinta e descidas, evitando o desenho anterior de notas repetidas seguido de terça menor ascendente. O andamento sobe de 104 para 112 BPM; a métrica passa de 4/4 para 6/8.
Revisão pela tablatura enviada em PDF: a estrutura passou a usar blocos de nota pedal repetida, resposta curta e retorno à base. Os quatro primeiros compassos permanecem na mesma altura, com uma pequena respiração ao final; os compassos seguintes trazem variações breves, também com notas repetidas. O loop conserva 6/8 e 112 BPM. Prévia atual: output/nexus-baixo-base-variacoes-preview.wav.
Versão atual: o usuário forneceu C:/Users/Andre/Desktop/music.mp3. Esse arquivo substitui integralmente a síntese e é servido em dist/assets/nexus-music-user.mp3, sem alteração de bytes, filtros, notas, velocidade ou timbre. Duração aproximada: 6,74 s. Reprodução nativa em loop, volume inicial 22%, controles independentes. A síntese anterior está preservada em music-history/procedural-ostinato.js apenas como histórico.
Revisão para retirar a textura: original preservado; versão ativa nexus-music-bass-clean.mp3, derivada por soma média dos canais, passa-altas 38 Hz, passa-baixas 190 Hz em duas etapas e gate suave. Sem ressíntese ou mudança de andamento. A comparação em PCM preserva a quantidade de amostras, apresenta correlação de envelope de 0,9763 e redução de energia acima de 300 Hz de 27,5 dB. O resultado é filtragem de uma mixagem, não separação perfeita de stems. Prévia: output/nexus-baixo-limpo.wav.
