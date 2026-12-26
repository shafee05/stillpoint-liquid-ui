import {useEffect,useState} from 'react'
const phases=[['inhale',4,1.55],['hold',7,1.55],['exhale',8,.72]] as const
export default function BreatheOrb(){const [p,setP]=useState(0),[cycle,setCycle]=useState(3),[paused,setPaused]=useState(false)
 useEffect(()=>{if(paused)return;const id=setTimeout(()=>{if(p===2){setCycle(c=>c%6+1)}setP((p+1)%3)},phases[p][1]*1000);return()=>clearTimeout(id)},[p,paused])
 return <button className="tall-card breathe melt" onClick={()=>setPaused(!paused)} aria-label={paused?'Resume breathing':'Pause breathing'}><strong>Breathe</strong><span>4 · 7 · 8 rhythm</span>
 <span className="well"><span className="orb" style={{transform:`scale(${paused?.9:phases[p][2]})`,transitionDuration:`${phases[p][1]}s`}}><i/></span></span>
 <strong className="phase">{paused?'paused':phases[p][0]}</strong><span>cycle {cycle} of 6</span></button>}
