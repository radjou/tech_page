import {useEffect,useRef,type CSSProperties,type ReactNode} from 'react'
import {ArrowDown,ArrowRight} from 'lucide-react'
import {paths,articles} from './data'
import fdeLessons from './fde-lessons.json'
import {Cover} from './pictures/Cover'
import {yearsInData,current,linkedInFollowers,sessions,topmate,experience,education,tools,linkedIn,type Entry} from './aboutDetails'
import {animateAbout} from './aboutMotion'
import {contactConfigured} from './contact'
import {ConnectForm} from './ConnectForm'
import './about.css'

const offers=[
 {title:'Lessons',colour:'#93A4FF',pose:'reader',text:'One concept per lesson, with one example followed to the end.',points:['What happens when you call an LLM','How a transformer works','Embeddings and vector search']},
 {title:'Pictures and videos',colour:'#FF9478',pose:'artist',text:'Every idea gets drawn. Some get a short animated video.',points:['Hand-built diagrams','Step-by-step flows','Videos of about a minute']},
 {title:'Research, explained',colour:'#7BE3B4',pose:'scientist',text:'New findings in plain words, with a link to the paper.',points:['What was tested','What was found','Why it matters']},
 {title:'Project blueprints',colour:'#FFC83D',pose:'helper',text:'Plans for AI systems, from the first question to delivery.',points:['Knowledge assistant','LLM evaluation','Document intelligence']}
]
const topics=['Large language models','Retrieval (RAG)','Embeddings','Vector search','Transformers','Agentic AI','AI system design','Machine learning','Deep learning','Python for AI']
const intro='I write AI Fieldnotes, a place to learn AI, machine learning and engineering. I take one idea at a time, draw it, and follow one example all the way through until it makes sense.'
const stats:[number,string][]=[[fdeLessons.length,'Lessons with worked examples'],[paths.length,'Learning paths'],[articles.length,'Fieldnotes articles'],[yearsInData,'Years in data analysis']]
const work=['transformer','vector-search','rag-pipeline'].flatMap(slug=>fdeLessons.filter(l=>l.slug===slug))
const nth=(i:number)=>({'--i':i}) as CSSProperties

function Timeline({title,entries}:{title:string;entries:Entry[]}){
 return <div><h2>{title}</h2><div className="ab-line"><div className="ab-fill"/>{entries.map(e=><article className="ab-rise" key={e.dates+e.title}><small>{e.dates}</small><h3>{e.title}</h3><p>{e.place}</p>{e.note&&<p>{e.note}</p>}</article>)}</div></div>
}
function Columns({children}:{children:ReactNode[]}){
 const shown=children.filter(Boolean)
 return <div className={'ab-wrap '+(shown.length>1?'ab-two':'')}>{shown}</div>
}
/** Used at the end of the About page and at the bottom of the home page. */
export function Connect(){
 return <section className={'ab-connect ab-wrap'+(contactConfigured?' with-form':'')} id="connect"><div className="ab-hello"><h2>Let’s connect</h2><p>Have a question, an idea or some work in mind? Send a note.</p><a className="button ab-linkedin" href={linkedIn} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowRight size={16}/></a></div><ConnectForm/><div className="ab-crop"><img src="/mascots/hd/joyful.webp" alt="" loading="lazy"/></div></section>
}
/** The animated About page. */
export function About(){
 const root=useRef<HTMLDivElement>(null)
 useEffect(()=>root.current?animateAbout(root.current):undefined,[])
 return <div className="ab ab-page" ref={root}>
  <section className="ab-hero"><div className="ab-pin"><div className="ab-disc"/><div className="ab-specks" aria-hidden="true">{Array.from({length:26},(_,i)=>{const s=5+i*7%13;return <b key={i} style={{left:i*37%100+'%',top:i*53%96+'%',width:s,height:s}}/>})}</div>
   <h1 className="ab-title"><span className="ab-l1">Complex tech, </span><span className="ab-l2">made <u/>simple.</span></h1>
   <div className="ab-me"><img src="/mascots/hd/waving-1200.webp" srcSet="/mascots/hd/waving-600.webp 600w, /mascots/hd/waving-1200.webp 1200w, /mascots/hd/waving-2090.webp 2090w" sizes="(max-width:760px) 63vh, 73vh" alt="Radjou’s illustrated character, waving"/></div>
   <p className="ab-hint">Radjou S writes AI Fieldnotes: short lessons on AI, machine learning and engineering.</p><a className="button primary ab-go" href="#about-me">About me <ArrowDown size={16}/></a>
  </div></section>
  <section className="ab-intro ab-wrap" id="about-me"><h2>Hi, I’m Radjou.</h2><p className="ab-big">{intro.split(' ').map((w,i)=><span key={i}>{w} </span>)}</p>
   <a className="ab-now ab-rise" href={linkedIn} target="_blank" rel="noreferrer"><span><small>{current.label}</small><strong>{current.title}</strong>{current.place}</span><span><b>{linkedInFollowers}</b>followers on LinkedIn <ArrowRight size={16}/></span></a>
   <dl>{stats.map(([n,label],i)=><div className="ab-rise" style={nth(i)} key={label}><dt>{label}</dt><dd><span data-n={n}>{n}</span>{label.startsWith('Years')&&'+'}</dd></div>)}</dl></section>
  <div className="ab-run" aria-hidden="true"><div>Learn. Engineer. Build. Learn. Engineer. Build.</div></div>
  <section className="ab-offer ab-wrap"><div className="ab-side"><h2>What I make</h2><div className="ab-stage" aria-hidden="true">{offers.map((o,i)=><img key={o.pose} src={'/mascots/hd/'+o.pose+'.webp'} alt="" loading="lazy" className={i?'':'on'}/>)}</div></div>
   <div className="ab-stack">{offers.map((o,i)=><article key={o.title} style={{background:o.colour,top:110+i*16}}><h3>{o.title}</h3><p>{o.text}</p><ul>{o.points.map(p=><li key={p}>{p}</li>)}</ul></article>)}</div></section>
  <section className="ab-work ab-wrap"><h2>Recent work</h2><div className="ab-cards">{work.map((l,i)=><a className="ab-rise" style={nth(i)} href={'/learn/fde/'+l.slug+'/'} key={l.slug}><Cover id={l.slug}/><div className="ab-card-text"><h3>{l.title}</h3><p>{l.summary}</p></div></a>)}</div></section>
  {(experience.length>0||education.length>0)&&<section className="ab-band"><Columns>{[experience.length>0&&<Timeline key="work" title="Work experience" entries={experience}/>,education.length>0&&<Timeline key="study" title="Education" entries={education}/>]}</Columns></section>}
  <section className="ab-skills"><Columns>{[<div key="topics"><h2>Topics I write about</h2><ul className="ab-chips ab-topics">{topics.map((t,i)=><li className="ab-rise" style={nth(i)} key={t} aria-label={t}>{t}</li>)}</ul></div>,tools.length>0&&<div key="tools"><h2>Tech skills</h2><ul className="ab-chips ab-tools">{tools.map((t,i)=><li className="ab-rise" style={nth(i)} key={t} aria-label={t}>{t}</li>)}</ul></div>]}</Columns></section>
  {sessions.length>0&&<section className="ab-book ab-wrap" id="book"><h2>Book a session</h2><p>Pick what you need. Booking and payment happen on Topmate, which shows the current price.</p><div className="ab-sessions">{sessions.map((s,i)=><a className="ab-rise" style={nth(i%4)} href={s.url} target="_blank" rel="noreferrer" key={s.title}><small>{s.kind}</small><h3>{s.title}</h3><p>{s.about}</p><div><b>{s.price}</b><span>Book <ArrowRight size={16}/></span></div></a>)}<a className="ab-rise ab-all" style={nth(3)} href={topmate} target="_blank" rel="noreferrer"><h3>See everything on Topmate</h3><div><span>Open Topmate <ArrowRight size={16}/></span></div></a></div></section>}
  <Connect/>
 </div>
}
