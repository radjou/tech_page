import {useEffect,useState} from 'react'
import {ArrowUpRight} from 'lucide-react'
type Note={date:string;topic:string;title:string;summary:string;body:string;sources:{title:string;url:string}[]}
const fallback:Note={date:'2026-11-30',topic:'Transformers',title:'Why does attention divide by √dₖ?',summary:'Large dot-product scores can push softmax into regions with small gradients.',body:'When query and key components are independent with unit variance, their dot product has variance dₖ. Dividing by √dₖ brings its scale closer to one before softmax, helping avoid saturation as the key dimension grows.',sources:[{title:'Attention Is All You Need · Vaswani et al.',url:'https://arxiv.org/abs/1706.03762'}]}
export function Daily(){
 const [note,setNote]=useState(fallback),[loading,setLoading]=useState(false)
 useEffect(()=>{const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),3500);setLoading(true)
 fetch('/api/daily-note',{headers:{Accept:'application/json'},signal:ctrl.signal}).then(r=>{if(!r.ok||!r.headers.get('content-type')?.includes('application/json'))throw Error('Unavailable');return r.json()}).then((n:Note)=>{if(typeof n.title==='string'&&typeof n.body==='string'&&Array.isArray(n.sources))setNote(n)}).catch(()=>{}).finally(()=>{clearTimeout(timer);setLoading(false)})
 return()=>{ctrl.abort();clearTimeout(timer)}},[])
 return <div className="daily-card" aria-busy={loading}>{loading?<img className="daily-loader" src="/brand/loader-wave.svg" alt="Loading daily fieldnote"/>:<><div className="meta">{note.topic} · <time dateTime={note.date}>{note.date}</time></div><h3>{note.title}</h3><p>{note.summary}</p><p>{note.body}</p><div className="daily-sources">{note.sources.filter(s=>typeof s.title==='string'&&typeof s.url==='string'&&s.url.startsWith('https://')).map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.title} <ArrowUpRight size={14}/></a>)}</div></>}</div>
}
