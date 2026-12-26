export default function GooToggle({on,setOn,until}:{on:boolean;setOn:(b:boolean)=>void;until:string}){
 return <div className="side-card melt"><strong>Do not disturb</strong><span>{on?`until ${until}`:'off · pings can reach you'}</span>
 <button className={`toggle ${on?'on':''}`} role="switch" aria-checked={on} aria-label="Do not disturb" onClick={()=>setOn(!on)}><i/></button></div>}
