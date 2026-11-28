const fs=require('node:fs'),path=require('node:path');
const output=process.argv[2]||'output/nexus-musica-atual.mp3';
if(path.extname(output).toLowerCase()!=='.mp3')throw Error('A trilha atual é o MP3 fornecido pelo usuário. Use uma saída .mp3.');
fs.mkdirSync(path.dirname(output),{recursive:true});fs.copyFileSync('dist/assets/nexus-music-bass-clean.mp3',output);
console.log('Prévia idêntica à trilha atual: '+output);

