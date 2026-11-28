/* NEXUS: composição original para baixo sintetizado, 92 BPM, sem samples externos. */
const NEXUS_BASS_BPM=92;
const NEXUS_BASS_PATTERN=[
 [0,40,.65],[1.5,40,.3],[2.5,43,.3],[3.25,47,.4],
 [4,40,.8],[5.5,38,.3],[6.25,40,.35],[7,35,.65],
 [8,40,.65],[9.25,47,.3],[10,43,.5],[11.5,40,.3],
 [12,38,.7],[13.5,35,.3],[14.25,38,.3],[15,40,.65],
 [16,40,.7],[17.5,40,.3],[18.25,43,.4],[19.25,45,.4],
 [20,47,.6],[21.5,43,.35],[22.25,40,.4],[23.25,38,.45],
 [24,35,.7],[25.5,38,.3],[26.25,40,.4],[27.25,43,.4],
 [28,38,.7],[29.5,35,.3],[30.25,38,.3],[31,40,.7]
];
function nexusBassNote(ctx,out,midi,time,length,voices){
 const frequency=440*Math.pow(2,(midi-69)/12),amp=ctx.createGain();
 amp.gain.setValueAtTime(.0001,time);amp.gain.exponentialRampToValueAtTime(.46,time+.018);amp.gain.exponentialRampToValueAtTime(.2,time+.09);amp.gain.exponentialRampToValueAtTime(.0001,time+length+.14);amp.connect(out);
 for(const [type,ratio,level]of [['triangle',1,.6],['sine',.5,.2],['sine',2,.4]]){
  const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=type;osc.frequency.setValueAtTime(frequency*ratio*1.012,time);osc.frequency.exponentialRampToValueAtTime(frequency*ratio,time+.045);gain.gain.value=level;osc.connect(gain);gain.connect(amp);osc.start(time);osc.stop(time+length+.16);
  if(voices){voices.add(osc);osc.onended=()=>voices.delete(osc)}
 }
}
function nexusLowPulse(ctx,out,time,voices){
 const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.setValueAtTime(83,time);osc.frequency.exponentialRampToValueAtTime(42,time+.16);gain.gain.setValueAtTime(.0001,time);gain.gain.exponentialRampToValueAtTime(.16,time+.016);gain.gain.exponentialRampToValueAtTime(.0001,time+.23);osc.connect(gain);gain.connect(out);osc.start(time);osc.stop(time+.25);if(voices){voices.add(osc);osc.onended=()=>voices.delete(osc)}
}
class NexusBassMusic{
 constructor(){this.enabled=true;this.volume=22;this.timer=null;this.voices=new Set();this.unlocked=false;this.ctx=null;this.step=0;this.next=0;this.master=null;this.filter=null;this.analyser=null}
 async start(){
  if(!this.enabled)return false;
  const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;
  if(!this.ctx){this.ctx=new Audio();this.filter=this.ctx.createBiquadFilter();this.filter.type='lowpass';this.filter.frequency.value=550;this.filter.Q.value=.55;this.master=this.ctx.createGain();this.master.gain.value=this.volume/100*.65;const limiter=this.ctx.createDynamicsCompressor();limiter.threshold.value=-20;limiter.ratio.value=4;this.analyser=this.ctx.createAnalyser();this.analyser.fftSize=2048;this.filter.connect(this.master);this.master.connect(limiter);limiter.connect(this.analyser);this.analyser.connect(this.ctx.destination)}
  await this.ctx.resume();if(!this.enabled)return false;if(this.ctx.state!=='running')throw Error('Áudio ainda não foi liberado');this.unlocked=true;
  if(this.timer!==null)return true;
  this.next=this.ctx.currentTime+.08;this.step=0;const beat=60/NEXUS_BASS_BPM;
  const tick=()=>{while(this.next<this.ctx.currentTime+.22){const index=this.step%128,position=index/4;for(const [p,n,d]of NEXUS_BASS_PATTERN)if(Math.abs(position-p)<.001)nexusBassNote(this.ctx,this.filter,n,this.next,d*beat,this.voices);if(index%16===0||index%16===10)nexusLowPulse(this.ctx,this.filter,this.next,this.voices);this.next+=beat/4;this.step++}};
  tick();this.timer=setInterval(tick,65);return true;
 }
 pause(){if(this.timer!==null)clearInterval(this.timer);this.timer=null;for(const osc of this.voices)try{osc.stop()}catch{}this.voices.clear()}
 setVolume(value){this.volume=Math.max(0,Math.min(100,Number(value)||0));if(this.master)this.master.gain.setTargetAtTime(this.volume/100*.65,this.ctx.currentTime,.06)}
 async toggle(){this.enabled=this.timer===null;if(this.enabled)return this.start();this.pause();return false}
}
let nexusMusic=null;
function syncMusicControls(){if(!nexusMusic)return;const playing=nexusMusic.timer!==null;$('music').textContent=playing?'Música: ligada':nexusMusic.unlocked?'Música: desligada':'Música: tocar';$('music').setAttribute('aria-pressed',String(playing));$('musicVolume').value=String(nexusMusic.volume)}
async function startNexusMusic(){try{await nexusMusic?.start();syncMusicControls()}catch{$('music').textContent='Música: tocar'}}
function initNexusMusic(){nexusMusic=new NexusBassMusic();$('music').onclick=async()=>{try{await nexusMusic.toggle()}catch{}syncMusicControls()};$('musicVolume').oninput=()=>{nexusMusic.setVolume($('musicVolume').value)};document.addEventListener('visibilitychange',()=>{if(document.hidden){nexusMusic.pause();syncMusicControls()}else if(nexusMusic.enabled&&nexusMusic.unlocked)startNexusMusic()});window.addEventListener('pagehide',()=>nexusMusic.pause());syncMusicControls()}
