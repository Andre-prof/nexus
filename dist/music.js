/* NEXUS: baixo original em 6/8, 112 BPM por semínima pontuada (dois pulsos por compasso). */
const NEXUS_BASS_BPM=112;
const NEXUS_BASS_METER='6/8';
const NEXUS_SUBDIVISIONS_PER_PULSE=6;
const NEXUS_LOOP_PULSES=32;
const NEXUS_BASS_PATTERN=[
 [0,33,.64,.96],[2/3,33,.13,.28],[1,40,.35,.72],
 [2,37,.45,.84],[2+1/3,35,.13,.28],[3,33,.52,.76],
 [4,40,.5,.9],[4+2/3,40,.12,.27],[5,42,.33,.74,40],
 [6,37,.43,.84],[6+1/3,37,.12,.26],[7,35,.42,.73],
 [8,33,.62,.96],[8+2/3,33,.13,.29],[9,37,.4,.74],
 [10,42,.45,.87],[10+2/3,40,.13,.3],[11,35,.5,.73],
 [12,38,.5,.87],[12+1/3,38,.12,.26],[13,37,.36,.72],
 [14,40,.5,.88],[14+2/3,37,.13,.3],[15,33,.56,.78,35],
 [16,33,.6,.96],[16+2/3,33,.12,.27],[17,40,.4,.73],
 [18,37,.45,.85],[18+1/3,35,.13,.3],[19,40,.42,.75],
 [20,42,.5,.89],[20+2/3,40,.12,.28],[21,37,.4,.73],
 [22,35,.44,.83],[22+1/3,35,.13,.27],[23,33,.52,.76],
 [24,38,.54,.86],[24+2/3,38,.13,.3],[25,40,.4,.74],
 [26,37,.45,.84],[26+1/3,35,.13,.27],[27,42,.4,.76,40],
 [28,40,.54,.89],[28+2/3,37,.12,.28],[29,35,.4,.73],
 [30,37,.45,.86],[30+1/3,35,.12,.27],[31,33,.64,.78]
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
  const tick=()=>{while(this.next<this.ctx.currentTime+.22){const index=this.step%(NEXUS_LOOP_PULSES*NEXUS_SUBDIVISIONS_PER_PULSE),position=index/NEXUS_SUBDIVISIONS_PER_PULSE;for(const [p,n,d,v,slide]of NEXUS_BASS_PATTERN)if(Math.abs(position-p)<.001)nexusBassNote(this.ctx,this.filter,n,this.next,d*beat,this.voices,v,slide??null);this.next+=beat/NEXUS_SUBDIVISIONS_PER_PULSE;this.step++}};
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
