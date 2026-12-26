import {useEffect,useRef,useState} from 'react'
const tracks=['Rainfall / Lo-fi 02','Slow ocean / Lo-fi 03','Forest wind / Lo-fi 01']
export default function AmbiencePlayer({level}:{level:number}){
 const [i,setI]=useState(0),[playing,setPlaying]=useState(false),[t,setT]=useState(0)
 const ctx=useRef<AudioContext|null>(null),gain=useRef<GainNode|null>(null),nodes=useRef<AudioNode[]>([])
 useEffect(()=>{if(gain.current)gain.current.gain.value=level/250},[level])
 useEffect(()=>{let id:number;const loop=(n:number)=>{setT(n/1000);id=requestAnimationFrame(loop)};id=requestAnimationFrame(loop);return()=>cancelAnimationFrame(id)},[])
 const stop=()=>{nodes.current.forEach(n=>{try{(n as AudioBufferSourceNode).stop?.()}catch{}});nodes.current=[]}
 const start=(idx:number)=>{stop();ctx.current??=new AudioContext();const c=ctx.current;c.resume();gain.current=c.createGain();gain.current.gain.value=level/250;
  const len=c.sampleRate*2,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);let last=0;
  for(let k=0;k<len;k++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[k]=last*3.2}
  const src=c.createBufferSource();src.buffer=buf;src.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=[900,500,1400][idx];
  const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=.12+idx*.07;lg.gain.value=180;lfo.connect(lg);lg.connect(f.frequency);
  src.connect(f);f.connect(gain.current);gain.current.connect(c.destination);src.start();lfo.start();nodes.current=[src,lfo]}
 const toggle=()=>{if(playing){stop();setPlaying(false)}else{start(i);setPlaying(true)}}
 const move=(d:number)=>{const n=(i+d+tracks.length)%tracks.length;setI(n);if(playing)start(n)}
 const blob=Array.from({length:9},(_,k)=>{const a=k/9*Math.PI*2,r=34+9*Math.sin(t*1.4+k*1.7)+5*Math.cos(t*.9+k*2.3);return `${70+r*Math.cos(a)},${58+r*.72*Math.sin(a)}`}).join(' ')
 const pts=blob.split(' ').map(p=>p.split(',').map(Number));const mid=(a:number[],b:number[])=>[(a[0]+b[0])/2,(a[1]+b[1])/2];const smooth=`M${mid(pts[pts.length-1],pts[0]).join(',')} `+pts.map((p,i)=>{const n=pts[(i+1)%pts.length];return `Q${p.join(',')} ${mid(p,n).join(',')}`}).join(' ')+' Z'
 return <div className="player"><div className="album melt"><svg viewBox="0 0 140 116"><defs><radialGradient id="bg" cx="35%" cy="30%"><stop offset="0%" stopColor="#ffc09a"/><stop offset="55%" stopColor="#ff7a3c"/><stop offset="100%" stopColor="#f9571d"/></radialGradient></defs><path d={smooth} fill="url(#bg)" className="blob"/></svg><span className="drop">◆</span></div>
 <div className="track">{tracks[i]}</div><div className="goo-row"><button aria-label="Previous track" onClick={()=>move(-1)}>◀</button><button aria-label={playing?'Pause ambience':'Play ambience'} onClick={toggle}>{playing?'❚❚':'▶'}</button><button aria-label="Next track" onClick={()=>move(1)}>▶▶</button></div></div>
}
