import {useRef} from 'react'
export default function LiquidTube({level,setLevel}:{level:number;setLevel:(n:number)=>void}){
 const ref=useRef<HTMLDivElement>(null)
 const set=(e:React.PointerEvent)=>{const r=ref.current!.getBoundingClientRect();setLevel(Math.round(Math.max(0,Math.min(100,(1-(e.clientY-r.top)/r.height)*100))))}
 return <div className="tall-card melt"><div className="cloud">☁</div><strong>{level}%</strong><span>ambience</span>
 <div ref={ref} className="tube" role="slider" aria-label="Ambience level" aria-valuenow={level} tabIndex={0}
  onPointerDown={e=>{(e.target as Element).setPointerCapture(e.pointerId);set(e)}} onPointerMove={e=>e.buttons&&set(e)}
  onKeyDown={e=>{if(e.key==='ArrowUp')setLevel(Math.min(100,level+5));if(e.key==='ArrowDown')setLevel(Math.max(0,level-5))}}>
  <div className="liquid" style={{height:`${level}%`}}><svg viewBox="0 0 100 14" preserveAspectRatio="none"><path d="M0 8 Q12 2 25 8 T50 8 T75 8 T100 8 V14 H0Z"/></svg></div><i/></div></div>
}
