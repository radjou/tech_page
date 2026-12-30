import {ArrowLeft,ArrowRight,Check} from 'lucide-react'
import {paths} from './data'
import {lessonNotes} from './lessons'
import {Concept} from './pictures/Concept'
import {toggleLesson,useProgress} from './progress'
import {Quiz} from './SidePanel'
export function CourseLesson(){
 const parts=location.pathname.split('/'),p=paths.find(x=>x.slug===parts[2]),i=Number(parts[3]?.replace('lesson-',''))-1
 const {done}=useProgress()
 if(!p||!Number.isInteger(i)||i<0||i>=p.topics.length)return <section className="section shell"><h1>Lesson not found</h1><a href="/learn/">Learning paths</a></section>
 const id=p.slug+':'+i,complete=done.includes(id)
 const curriculum=<aside className="side-panel toc"><div className="meta">CURRICULUM</div>{p.topics.map((t,n)=><a key={t} aria-current={n===i?'page':undefined} href={'/learn/'+p.slug+'/lesson-'+(n+1)+'/'}>{n+1}. {t}</a>)}</aside>
 return <section className="section shell inner lesson-page"><div className="reading-layout split-layout"><article className="prose split"><header className="lesson-head"><a className="back" href={'/learn/'+p.slug+'/'}><ArrowLeft size={16}/> {p.title}</a><div className="eyebrow"><span className="status-dot"/> LESSON {i+1} OF {p.topics.length}</div><h1 className="page-title">{p.topics[i]}</h1></header><p>{lessonNotes[p.slug]?.[i]}</p><h2 className="narrow-only">Explore the concept</h2><div className="lesson-visual"><Concept id={p.slug+'-'+(i+1)}/><div className="wide-only">{curriculum}</div></div><h2>Practice</h2><p>Explain {p.topics[i].toLowerCase()} in your own words. Work through a small example, then describe one limitation or failure case.</p><Quiz/><button className="button primary" onClick={()=>toggleLesson(id)}><Check size={16}/> {complete?'Completed · undo':'Mark lesson complete'}</button><div className="article-end">{i>0&&<a className="text-link" href={'/learn/'+p.slug+'/lesson-'+i+'/'}><ArrowLeft size={16}/> Previous</a>}{i<p.topics.length-1&&<a className="text-link" href={'/learn/'+p.slug+'/lesson-'+(i+2)+'/'}>Next lesson <ArrowRight size={16}/></a>}</div></article><div className="narrow-only">{curriculum}</div></div></section>
}
