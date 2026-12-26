export default function ClockTimer({elapsed,duration,running,onToggle}:{elapsed:number;duration:number;running:boolean;onToggle:()=>void}){
 const p=Math.min(1,elapsed/(duration*60)),a=p*360-90,rad=a*Math.PI/180,x=100+82*Math.cos(rad),y=100+82*Math.sin(rad);
 const mm=String(Math.floor(elapsed/60)).padStart(2,'0'),ss=String(elapsed%60).padStart(2,'0');
 const large=2*Math.PI*82;
 return <button className="clock melt" onClick={onToggle} aria-label={running?'Pause timer':'Start timer'}>
  <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="82" className="ring"/><circle cx="100" cy="100" r="82" className="arc" strokeDasharray={`${large*p} ${large}`}/>
  {[0,90,180,270].map(d=><line key={d} x1="100" y1="8" x2="100" y2="20" transform={`rotate(${d} 100 100)`} className="tick"/>)}
  <line x1="100" y1="100" x2={100+58*Math.cos(rad)} y2={100+58*Math.sin(rad)} className="hand"/><circle cx={x} cy={y} r="5" className="dot"/><circle cx="100" cy="100" r="6" className="hub"/></svg>
  <span className="clock-time">{mm}:{ss}</span><span className="clock-sub">of {duration} min</span></button>
}
