import {useCallback,useEffect,useMemo,useRef,useState} from 'react'
import ClockTimer from './components/ClockTimer';import AmbiencePlayer from './components/AmbiencePlayer'
import LiquidTube from './components/LiquidTube';import BreatheOrb from './components/BreatheOrb'
import GooToggle from './components/GooToggle';import Streak from './components/Streak'
type Session={id:number;label:string;minutes:number;at:string}
const load=<T,>(k:string,d:T):T=>{try{const v=localStorage.getItem('stillpoint:'+k);return v?JSON.parse(v):d}catch{return d}}
const save=(k:string,v:unknown)=>localStorage.setItem('stillpoint:'+k,JSON.stringify(v))
export default function App(){
 const [now,setNow]=useState(new Date()),[duration,setDuration]=useState(()=>load('duration',25)),[elapsed,setElapsed]=useState(0),[running,setRunning]=useState(false)
 const [level,setLevel]=useState(()=>load('level',64)),[dnd,setDnd]=useState(()=>load('dnd',true)),[streak,setStreak]=useState(()=>load('streak',12))
 const [block,setBlock]=useState(()=>load('block',7)),[label,setLabel]=useState(()=>load('label','deep work')),[sessions,setSessions]=useState<Session[]>(()=>load('sessions',[]))
 const [burst,setBurst]=useState(0),[toast,setToast]=useState(''),[saved,setSaved]=useState(false),[holding,setHolding]=useState(false);const holdRef=useRef<number>(0)
 useEffect(()=>{const id=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(id)},[])
 useEffect(()=>{save('duration',duration);save('level',level);save('dnd',dnd);save('streak',streak);save('block',block);save('label',label);save('sessions',sessions)},[duration,level,dnd,streak,block,label,sessions])
 const finish=useCallback(()=>{setRunning(false);setSessions(s=>[{id:Date.now(),label,minutes:duration,at:new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})},...s].slice(0,12));setStreak((s:number)=>s+1);setBurst(Date.now());setToast('Session complete. Well done.');
  try{const c=new AudioContext(),o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(880,c.currentTime);o.frequency.exponentialRampToValueAtTime(1320,c.currentTime+.35);g.gain.setValueAtTime(.12,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.7);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.75)}catch{}},[duration,label])
 useEffect(()=>{if(!running)return;const id=setInterval(()=>setElapsed(e=>{if(e+1>=duration*60){clearInterval(id);setTimeout(finish,0);return duration*60}return e+1}),1000);return()=>clearInterval(id)},[running,duration,finish])
 useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(''),3200);return()=>clearTimeout(id)},[toast])
 const toggle=useCallback(()=>setRunning(r=>!r),[])
 useEffect(()=>{const h=(e:KeyboardEvent)=>{if((e.target as HTMLElement).tagName==='INPUT')return;if(e.code==='Space'){e.preventDefault();toggle()}if(e.key==='r'||e.key==='R')setElapsed(0);if(e.key==='d'||e.key==='D')setDnd((v:boolean)=>!v)};addEventListener('keydown',h);return()=>removeEventListener('keydown',h)},[toggle])
 const until=useMemo(()=>new Date(now.getTime()+(duration*60-elapsed)*1000).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}),[now,duration,elapsed])
 const date=`${String(now.getDate()).padStart(2,'0')}/${String(now.getMonth()+1).padStart(2,'0')}`
 const time=now.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})
 return <main className="phone">
  {burst>0&&<div key={burst} className="burst" aria-hidden>{Array.from({length:26},(_,i)=><i key={i} style={{'--a':`${i*13.8}deg`,'--d':`${90+(i%7)*28}px`} as React.CSSProperties}/>)}</div>}
  <section className="top-card">
   <header><div><h1>{date}</h1><h1>{time}</h1></div><div className="badges"><span>S</span><span>{String(block).padStart(2,'0')}</span></div></header>
   <div className="block-pill"><div><span>Current block</span><strong>S.{String(block).padStart(2,'0')}</strong><em>DEEP</em></div>
    <button aria-label="Toggle do not disturb" onClick={()=>setDnd(!dnd)}>{dnd?'◐':'○'}</button><button aria-label="Session history" onClick={()=>document.getElementById('history')?.scrollIntoView({behavior:'smooth'})}>☰</button></div>
   <div className="timer-row"><ClockTimer elapsed={elapsed} duration={duration} running={running} onToggle={toggle}/><AmbiencePlayer level={level}/></div>
   <div className="picker" aria-label="Session duration">{[15,25,50].map(m=><button key={m} className={duration===m?'active':''} onClick={()=>{setDuration(m);setElapsed(0);setRunning(false)}}>{m} min</button>)}</div>
  </section>
  <section className="focus-row"><button className="focus melt" onClick={toggle}><i/>{running?`focusing · ${label}`:`start focus · ${label}`}</button>
   <button className="plus melt" aria-label="Add block" onClick={()=>{setBlock((b:number)=>b+1);setElapsed(0);setRunning(false);setToast(`Block S.${String(block+1).padStart(2,'0')} added`)}}>+</button></section>
  <label className="task">Task <input value={label} maxLength={28} onChange={e=>{setLabel(e.target.value);setSaved(true);setTimeout(()=>setSaved(false),900)}} aria-label="Task label"/><span className={`saved${saved?' show':''}`} aria-hidden>✓</span></label>
  <section className="widgets"><LiquidTube level={level} setLevel={setLevel}/><BreatheOrb/>
   <div className="side"><GooToggle on={dnd} setOn={setDnd} until={until}/><Streak days={streak} onTap={()=>setStreak((s:number)=>s+1)}/></div></section>
  <section id="history" className="history"><div><strong>Sessions</strong><span>{sessions.length?`${sessions.length} completed`:'finish one to start history'}</span></div>
   <div className="dots">{Array.from({length:12},(_,i)=><i key={i} className={i<sessions.length?'done':''}/>)}</div>
   {sessions.length===0&&<div className="empty-history">No sessions yet — your first finish will land here.</div>}
   {sessions.slice(0,4).map((s,i)=><p key={s.id} style={{'--i':i} as React.CSSProperties}><span>{s.label}</span><span>{s.minutes} min · {s.at}</span></p>)}
   <button className={`hold-reset${holding?' holding':''}`} aria-label="Press and hold to reset timer"
    onPointerDown={()=>{setHolding(true);holdRef.current=window.setTimeout(()=>{setElapsed(0);setRunning(false);setHolding(false);setToast('Timer reset')},650)}}
    onPointerUp={()=>{clearTimeout(holdRef.current);setHolding(false)}} onPointerLeave={()=>{clearTimeout(holdRef.current);setHolding(false)}}
    onKeyDown={e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat)e.currentTarget.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))}}
    onKeyUp={()=>{clearTimeout(holdRef.current);setHolding(false)}}><i/><span>Hold to reset timer</span></button>
   <small>Space start/pause · R reset · D do not disturb</small></section>
  {toast&&<div className="toast" role="status">{toast}</div>}
 </main>
}
