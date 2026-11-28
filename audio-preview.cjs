const fs=require('node:fs'),path=require('node:path');
const output=process.argv[2]||'output/nexus-loop-atual.wav';
if(path.extname(output).toLowerCase()!=='.wav')throw Error('A trilha atual é o WAV com a emenda suavizada. Use uma saída .wav.');
fs.mkdirSync(path.dirname(output),{recursive:true});fs.copyFileSync('dist/assets/nexus-music-loop-smooth.wav',output);
console.log('Prévia idêntica à trilha atual: '+output);


