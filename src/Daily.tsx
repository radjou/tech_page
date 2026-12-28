import {ArrowUpRight} from 'lucide-react'
import note from './daily-note.json'
export function Daily(){
 return <div className="daily-card"><div className="meta">{note.topic} · <time dateTime={note.date}>{note.date}</time></div><h3>{note.title}</h3><p>{note.summary}</p>{note.body.split('\n\n').map(p=><p key={p}>{p}</p>)}<div className="daily-sources">{note.sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.title} <ArrowUpRight size={14}/></a>)}</div></div>
}
