import {useState} from 'react'
export function ConceptDiagram({kind}:{kind:string}){
 const [focus,setFocus]=useState(0)
 const modes:Record<string,{labels:string[];description:string}>={
  attention:{labels:['Token A','Token B','Token C'],description:'Select a token to inspect an illustrative attention distribution.'},
  vectors:{labels:['Query','Near match','Far match'],description:'Select a point in this illustrative two-dimensional embedding space.'},
  gradient:{labels:['Start','Update','Minimum'],description:'Select a stage of a simplified gradient descent path.'},
  network:{labels:['Input','Hidden','Output'],description:'Select a layer to inspect a simple feed-forward network.'}
 }
 const m=modes[kind]||modes.network
 const points=kind==='vectors'?[[82,78],[112,60],[233,112]]:kind==='gradient'?[[48,29],[132,103],[195,123]]:[[44,75],[155,75],[266,75]]
 return <div className="concept"><div className="meta">INTERACTIVE DIAGRAM</div><p>{m.description}</p><svg viewBox="0 0 310 150" role="img" aria-label={m.description}>
 {kind==='gradient'?<path d="M18 14 Q185 226 290 32" fill="none" stroke="#287A50" strokeWidth="2"/>:kind==='vectors'?<g stroke="#b4b8a5"><path d="M18 130H292M18 130V15"/>{[55,95,135,175,215,255].map(x=><path key={x} d={'M'+x+' 18 V130'} strokeDasharray="3 4"/>)}</g>:kind==='attention'?<g fill="none" stroke="#287A50">{[0,1,2].map(i=><path key={i} d={'M'+points[focus][0]+' 75 Q155 '+(12+i*13)+' '+points[i][0]+' 75'} strokeWidth={i===focus?3:1} opacity={i===focus?.9:.4}/>)}</g>:<g stroke="#287A50" opacity=".55">{[35,75,115].flatMap(y=>[25,58,92,125].map(z=><path key={y+':'+z} d={'M44 '+y+' L155 '+z}/>))}{[25,58,92,125].flatMap(y=>[50,100].map(z=><path key={y+':'+z} d={'M155 '+y+' L266 '+z}/>))}</g>}
 {points.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={focus===i?10:7} fill={focus===i?'#287A50':'#BBD7B5'} stroke="#287A50" strokeWidth="1.5"/><text x={x} y="146" textAnchor="middle" fontSize="10" fill="#19251E">{m.labels[i]}</text></g>)}</svg>
 <div className="filters">{m.labels.map((l,i)=><button key={l} className={'chip '+(focus===i?'chosen':'')} aria-pressed={focus===i} onClick={()=>setFocus(i)}>{l}</button>)}</div><p className="diagram-caption">Selected · {m.labels[focus]}</p></div>
}
