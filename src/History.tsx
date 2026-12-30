import {useEffect,useState} from 'react'
import {articles,paths} from './data'
import {useProgress} from './progress'
export function History(){
 const {done}=useProgress()
 const [history,setHistory]=useState<string[]>([])
 useEffect(()=>{try{setHistory(JSON.parse(localStorage.getItem('fn-history')||'[]'))}catch{}},[])
 const skills=paths.filter(p=>done.some(id=>id.startsWith(p.slug+':')))
 return <div className="history-panel"><div><div className="meta">READING HISTORY</div>{history.length?history.map(s=>articles.find(a=>a.slug===s)).filter(a=>!!a).map(a=><a key={a.slug} className="text-link" href={'/fieldnotes/'+a.slug+'/'}>{a.title}</a>):<p>Fieldnotes you open will appear here.</p>}</div><div><div className="meta">SKILLS IN PROGRESS</div>{skills.length?skills.map(p=><a key={p.slug} className="text-link" href={'/learn/'+p.slug+'/'}>{p.title}</a>):<p>Complete a lesson to start tracking a path.</p>}</div></div>
}
