import {useState} from 'react'
import {ArrowRight, Check} from 'lucide-react'
export function Diagram({steps}:{steps:string[]}) {
 const [active,setActive]=useState(0)
 return <div className="diagram"><div className="diagram-nodes">{steps.map((s,i)=><div className="node-wrap" key={s}><button className={'diagram-node '+(active===i?'selected':'')} onClick={()=>setActive(i)} aria-pressed={active===i}><span>{active===i?<Check size={14}/>:String(i+1).padStart(2,'0')}</span>{s}</button>{i<steps.length-1&&<ArrowRight className="node-arrow" size={18}/>}</div>)}</div><p className="diagram-caption">Step {active+1} of {steps.length} · {steps[active]}</p></div>
}
