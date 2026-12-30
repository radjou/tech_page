import {useEffect} from 'react'
import {ArrowRight,ArrowUpRight} from 'lucide-react'
import {Concept,hasPicture} from './pictures/Concept'
import {Contents,Quiz,SidePanel} from './SidePanel'
type Note={date:string;topic:string;title:string;summary:string;body:string;sources:{title:string;url:string}[]}
const notes=Object.values(import.meta.glob<Note>('./daily-notes/*.json',{eager:true,import:'default'})).sort((a,b)=>b.date.localeCompare(a.date))
const day=24*60*60*1000
const recent=notes.filter(n=>Date.parse(notes[0].date)-Date.parse(n.date)<30*day)
function NoteCard({note,heading:Heading,picture}:{note:Note;heading:'h2'|'h3';picture?:'open'|'closed'}){
 const id='note-'+note.date
 return <div className="daily-card" id={note.date}><div className="meta">{note.topic} · <time dateTime={note.date}>{note.date}</time></div><Heading>{note.title}</Heading><p>{note.summary}</p>{picture==='open'&&<Concept id={id}/>}{picture==='closed'&&hasPicture(id)&&<details className="note-picture"><summary>See the picture</summary><Concept id={id}/></details>}<div className="daily-body">{note.body.split('\n\n').map(p=><p key={p}>{p}</p>)}</div><a className="text-link daily-more" href={'/daily/#'+note.date}>Read the full note <ArrowRight size={16}/></a><div className="daily-sources">{note.sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.title} <ArrowUpRight size={14}/></a>)}</div></div>
}
export function Daily(){return <NoteCard note={notes[0]} heading="h3"/>}
export function DailyNotes(){
 useEffect(()=>{document.getElementById(location.hash.slice(1))?.scrollIntoView()},[])
 return <section className="section shell inner"><div className="section-head"><div><div className="eyebrow"><span className="status-dot"/>DAILY FIELDNOTES</div><h1 className="page-title">The last 30 days.</h1><p>One idea a day, explained simply, with its source.</p></div></div><div className="wide-layout"><div className="daily-list">{recent.map((n,i)=><NoteCard key={n.date} note={n} heading="h2" picture={i?'closed':'open'}/>)}</div><SidePanel className="one-column"><Contents target=".daily-card h2" label="DAILY NOTES"/><Quiz/></SidePanel></div></section>
}
