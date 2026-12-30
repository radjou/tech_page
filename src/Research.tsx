import {useEffect} from 'react'
import {ArrowRight,ArrowUpRight} from 'lucide-react'
import research from './research.json'
import {Contents,Quiz,SidePanel} from './SidePanel'
type Finding=typeof research[number]
const formatDate=(date:string)=>new Date(date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
export function LatestResearch(){
 return <div className="path-grid research-cards swipe">{research.slice(0,3).map(f=><a className="path-card" href={'/research/#'+f.slug} key={f.slug}><div className="path-top"><span className="meta">{f.topic}</span><ArrowRight size={18}/></div><h3>{f.title}</h3><p>{f.summary}</p><div className="path-foot">Paper from {formatDate(f.source.date)}</div></a>)}</div>
}
function Results({results}:{results:Finding['results']}){
 return <dl className="research-results">{results.map(r=><div key={r.label}><dt>{r.label}</dt><dd><span className="research-bar" aria-hidden="true"><span style={{width:r.value/r.max*100+'%'}}/></span><strong>{r.text}</strong></dd></div>)}</dl>
}
export function Research(){
 useEffect(()=>{document.getElementById(location.hash.slice(1))?.scrollIntoView()},[])
 return <section className="section shell inner"><div className="section-head"><div><div className="eyebrow"><span className="status-dot"/>RECENT RESEARCH</div><h1 className="page-title">New AI research, in plain words.</h1><p>What the researchers tested, what they found and why it matters to you.</p></div></div>
 <p className="research-note">These papers are preprints: the authors have shared them, but other experts may not have reviewed them yet.</p>
 <div className="wide-layout"><div>{research.map(f=><article className="finding prose" id={f.slug} key={f.slug}><div className="meta">{f.topic}</div><h2>{f.title}</h2><p className="finding-summary">{f.summary}</p>
  <h3>What did they test?</h3>{f.tested.map(p=><p key={p}>{p}</p>)}
  <h3>What did they find?</h3><p>{f.found[0]}</p><Results results={f.results}/>{f.found.slice(1).map(p=><p key={p}>{p}</p>)}
  <h3>Why does it matter?</h3><p>{f.matters}</p>
  <h3>What should you keep in mind?</h3><p>{f.caution}</p>
  <p className="finding-source"><a href={f.source.url} target="_blank" rel="noreferrer">Read the paper: {f.source.title} <ArrowUpRight size={14}/></a><span>{f.source.authors} · {formatDate(f.source.date)}</span></p></article>)}</div><SidePanel className="one-column"><Contents target=".finding h2" label="FINDINGS"/><Quiz/></SidePanel></div></section>
}
