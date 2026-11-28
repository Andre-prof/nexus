/* NEXUS: riff original de baixo, 104 BPM. Corda dedilhada sintetizada, sem samples. */
const NEXUS_BASS_BPM=104;
const NEXUS_BASS_PATTERN=[
 [0,35,.26,1],[.75,35,.13,.48],[1.5,38,.28,.84],[2.25,40,.23,.78],[3.25,35,.34,.94,38],
 [4,35,.4,.95],[5.25,35,.12,.35],[5.75,33,.2,.7],[6.5,35,.3,.9],[7.25,42,.2,.64],
 [8,35,.28,1],[8.75,35,.14,.45],[9.5,40,.35,.86,38],[10.5,38,.23,.8],[11.25,35,.28,.94],
 [12,33,.45,.88],[13.25,35,.15,.6],[14,38,.27,.78],[15,35,.46,.96,38],
 [16,35,.27,1],[16.75,35,.13,.45],[17.5,38,.22,.8],[18.25,42,.28,.85],[19.25,40,.28,.8],
 [20,35,.32,.94,40],[21.25,35,.13,.4],[22,33,.23,.7],[22.75,35,.28,.9],[23.5,38,.15,.55],
 [24,40,.36,.86],[25.25,38,.24,.78],[26,35,.32,.95],[27,33,.28,.8],
 [28,35,.34,1],[29,35,.12,.35],[29.75,38,.24,.75],[30.5,33,.2,.65],[31.25,35,.28,.9,38]
];
const NEXUS_STRING_CACHE=new Map();
function nexusPluckedString(ctx,midi){
 const key=ctx.sampleRate+':'+midi;if(NEXUS_STRING_CACHE.has(key))return NEXUS_STRING_CACHE.get(key);
 const frequency=440*Math.pow(2,(midi-69)/12),period=Math.round(ctx.sampleRate/frequency-.5),line=new Float32Array(period),data=new Float32Array(Math.ceil(ctx.sampleRate*1.8));
 let seed=1731+midi;const noise=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296*2-1};
 for(let i=0;i<period;i++){const t=i/period,pluck=t<.22?t/.22:(1-t)/.78;line[i]=(pluck*2-1)*.75+noise()*.12}
 let peak=0;
 for(let i=0;i<data.length;i++){const j=i%period,value=line[j];data[i]=value;line[j]=.4975*(value+line[(j+1)%period]);peak=Math.max(peak,Math.abs(value))}
 const buffer=ctx.createBuffer(1,data.length,ctx.sampleRate),channel=buffer.getChannelData(0);for(let i=0;i<data.length;i++)channel[i]=data[i]/(peak||1)*.85;
 NEXUS_STRING_CACHE.set(key,buffer);return buffer;
}
function nexusBassNote(ctx,out,midi,time,length,voices,velocity=1,slideFrom=null){
 const source=ctx.createBufferSource(),amp=ctx.createGain(),tone=ctx.createBiquadFilter(),drive=ctx.createWaveShaper();source.buffer=nexusPluckedString(ctx,midi);
 const curve=new Float32Array(1024);for(let i=0;i<curve.length;i++)curve[i]=Math.tanh((i/(curve.length-1)*2-1)*1.7)/Math.tanh(1.7);drive.curve=curve;
 tone.type='lowpass';tone.frequency.setValueAtTime(680,time);tone.frequency.exponentialRampToValueAtTime(280,time+.13);tone.Q.value=.65;
 amp.gain.setValueAtTime(.0001,time);amp.gain.exponentialRampToValueAtTime(.72*velocity,time+.006);amp.gain.exponentialRampToValueAtTime(.22*velocity,time+.075);amp.gain.setTargetAtTime(.0001,time+length,.028);
 if(slideFrom!==null){source.playbackRate.setValueAtTime(Math.pow(2,(slideFrom-midi)/12),time);source.playbackRate.exponentialRampToValueAtTime(1,time+.075)}
 source.connect(drive);drive.connect(tone);tone.connect(amp);amp.connect(out);source.start(time);source.stop(time+length+.16);if(voices){voices.add(source);source.onended=()=>voices.delete(source)}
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
  const tick=()=>{while(this.next<this.ctx.currentTime+.22){const index=this.step%128,position=index/4;for(const [p,n,d,v,slide]of NEXUS_BASS_PATTERN)if(Math.abs(position-p)<.001)nexusBassNote(this.ctx,this.filter,n,this.next,d*beat,this.voices,v,slide??null);this.next+=beat/4;this.step++}};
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
