/* Versão do áudio do usuário com textura reduzida por filtragem; ritmo e notas preservados. */
class NexusBassMusic{
 constructor(){this.enabled=true;this.volume=22;this.audio=null;this.unlocked=false}
 get playing(){return !!this.audio&&!this.audio.paused&&!this.audio.ended}
 async start(){
  if(!this.enabled)return false;
  if(!this.audio){this.audio=new Audio('assets/nexus-music-bass-clean.mp3');this.audio.loop=true;this.audio.preload='auto';this.audio.volume=this.volume/100;this.audio.setAttribute('playsinline','');this.audio.addEventListener('play',syncMusicControls);this.audio.addEventListener('pause',syncMusicControls);this.audio.addEventListener('error',()=>{$('music').textContent='Música indisponível';$('music').setAttribute('aria-pressed','false')})}
  if(this.playing)return true;
  await this.audio.play();
  if(!this.enabled||document.hidden){this.audio.pause();return false}
  this.unlocked=true;return true;
 }
 pause(){this.audio?.pause()}
 setVolume(value){this.volume=Math.max(0,Math.min(100,Number(value)||0));if(this.audio)this.audio.volume=this.volume/100}
 async toggle(){this.enabled=!this.playing;if(this.enabled)return this.start();this.pause();return false}
}
let nexusMusic=null;
function syncMusicControls(){if(!nexusMusic)return;const playing=nexusMusic.playing;$('music').textContent=playing?'Música: ligada':nexusMusic.unlocked?'Música: desligada':'Música: tocar';$('music').setAttribute('aria-pressed',String(playing));$('musicVolume').value=String(nexusMusic.volume)}
async function startNexusMusic(){try{await nexusMusic?.start();syncMusicControls()}catch{$('music').textContent='Música: tocar';$('music').setAttribute('aria-pressed','false')}}
function initNexusMusic(){nexusMusic=new NexusBassMusic();$('music').onclick=async()=>{try{await nexusMusic.toggle()}catch{}syncMusicControls()};$('musicVolume').oninput=()=>nexusMusic.setVolume($('musicVolume').value);document.addEventListener('visibilitychange',()=>{if(document.hidden){nexusMusic.pause();syncMusicControls()}else if(nexusMusic.enabled&&nexusMusic.unlocked)startNexusMusic()});window.addEventListener('pagehide',()=>nexusMusic.pause());syncMusicControls()}

