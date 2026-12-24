import {Play,Video} from 'lucide-react'
const videos:{title:string;url:string}[]=[]
export function VideoShelf(){return <div className="video-shelf"><div className="video-icon"><Play size={26}/></div><div><div className="meta">VIDEO LIBRARY</div><h3>Watch the fieldnotes.</h3>{videos.length?videos.map(v=><a key={v.url} className="text-link" href={v.url} target="_blank" rel="noreferrer"><Video size={16}/> {v.title}</a>):<p>Companion videos will appear here when the channel or playlist is added.</p>}</div></div>}
