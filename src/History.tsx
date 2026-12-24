import {articles,paths} from './data'
export function History(){
 let history:string[]=[],done:string[]=[]
 try{history=JSON.parse(localStorage.getItem('fn-history')||'[]');done=JSON.parse(localStorage.getItem('fn-lessons')||'[]')}catch{}
 const skills=paths.filter(p=>done.some(id=>id.startsWith(p.slug+':')))
 return <div className="history-panel"><div><div className="meta">READING HISTORY</div>{history.length?history.map(s=>articles.find(a=>a.slug===s)).filter(a=>!!a).map(a=><a key={a.slug} className="text-link" href={'/fieldnotes/'+a.slug+'/'}>{a.title}</a>):<p>Fieldnotes you open will appear here.</p>}</div><div><div className="meta">SKILLS IN PROGRESS</div>{skills.length?skills.map(p=><a key={p.slug} className="text-link" href={'/learn/'+p.slug+'/'}>{p.title}</a>):<p>Complete a lesson to start tracking a path.</p>}</div></div>
}
