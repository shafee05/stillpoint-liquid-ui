export default function Streak({days,onTap}:{days:number;onTap:()=>void}){
 return <button className="side-card streak melt" onClick={onTap} aria-label="Day streak"><span className="streak-ring"><strong>{days}</strong></span><span>day streak</span></button>}
