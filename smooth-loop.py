import wave, json
from pathlib import Path
import numpy as np

source=Path('output/loop-user-trim.wav')
with wave.open(str(source),'rb') as w:
    rate=w.getframerate(); channels=w.getnchannels()
    x=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(float).reshape(-1,channels)/32768
overlap=round(rate*.012)
weights=(.5-.5*np.cos(np.linspace(0,np.pi,overlap)))[:,None]
cross=x[-overlap:]*(1-weights)+x[:overlap]*weights
y=np.concatenate([x[overlap:-overlap],cross])
# Rotate to a nearby zero crossing. The loop remains circularly identical.
mono=y.mean(axis=1); candidates=np.flatnonzero(mono[:round(rate*.020)-1]*mono[1:round(rate*.020)]<=0)+1
rotation=int(min(candidates,key=lambda i:abs(mono[i])+abs(mono[i-1]))) if len(candidates) else 0
y=np.concatenate([y[rotation:],y[:rotation]])
pcm=np.rint(np.clip(y,-1,1)*32767).astype('<i2')
def save(path,frames):
    with wave.open(str(path),'wb') as w:
        w.setnchannels(channels); w.setsampwidth(2); w.setframerate(rate); w.writeframes(frames.tobytes())
save('dist/assets/nexus-music-loop-smooth.wav',pcm)
save('output/nexus-loop-suave-3-voltas.wav',np.tile(pcm,(3,1)))
normalized=pcm.astype(float)/32768
before=float(abs(x[0]-x[-1]).max()); after=float(abs(normalized[0]-normalized[-1]).max())
normal=float(np.percentile(abs(np.diff(x,axis=0)),99))
assert after<normal*1.2, 'A emenda ainda é maior que os passos normais da forma de onda'
assert abs(normalized).max()<=abs(x).max()+.0001
report={'sample_rate':rate,'channels':channels,'crossfade_ms':overlap/rate*1000,'entry_rotation_ms':rotation/rate*1000,'before_boundary_step':before,'after_boundary_step':after,'normal_step_p99':normal,'duration_before':len(x)/rate,'duration_after':len(y)/rate,'pitch_or_tempo_processing':False}
Path('output/loop-smoothing-report.json').write_text(json.dumps(report,indent=2),encoding='utf8')
print(json.dumps(report,indent=2))
