import {useState} from 'react'
import {ArrowLeft,ArrowRight,Check} from 'lucide-react'
import {paths} from './data'
import {lessonNotes} from './lessons'
import {Diagram} from './Diagram'
export function CourseLesson(){
 const parts=location.pathname.split('/'),p=paths.find(x=>x.slug===parts[2]),i=Number(parts[3]?.replace('lesson-',''))-1
 const [done,setDone]=useState(()=>{try{return JSON.parse(localStorage.getItem('fn-lessons')||'[]') as string[]}catch{return []}})
 if(!p||!Number.isInteger(i)||i<0||i>=p.topics.length)return <section className="section shell"><h1>Lesson not found</h1><a href="/learn/">Learning paths</a></section>
 const id=p.slug+':'+i,complete=done.includes(id)
 function toggle(){const next=complete?done.filter(x=>x!==id):[...done,id];setDone(next);try{localStorage.setItem('fn-lessons',JSON.stringify(next))}catch{}}
 return <section className="section shell inner"><a className="back" href={'/learn/'+p.slug+'/'}><ArrowLeft size={16}/> {p.title}</a><div className="eyebrow"><span className="status-dot"/> LESSON {i+1} OF {p.topics.length}</div><h1 className="page-title">{p.topics[i]}</h1><div className="reading-layout"><article className="prose"><p>{lessonNotes[p.slug]?.[i]}</p><h2>Explore the concept</h2><Diagram steps={['Understand the input',p.topics[i],'Check the result']}/><h2>Practice</h2><p>Explain {p.topics[i].toLowerCase()} in your own words. Work through a small example, then describe one limitation or failure case.</p><button className="button primary" onClick={toggle}><Check size={16}/> {complete?'Completed · undo':'Mark lesson complete'}</button><div className="article-end">{i>0&&<a className="text-link" href={'/learn/'+p.slug+'/lesson-'+i+'/'}><ArrowLeft size={16}/> Previous</a>}{i<p.topics.length-1&&<a className="text-link" href={'/learn/'+p.slug+'/lesson-'+(i+2)+'/'}>Next lesson <ArrowRight size={16}/></a>}</div></article><aside className="side-panel toc"><div className="meta">CURRICULUM</div>{p.topics.map((t,n)=><a key={t} aria-current={n===i?'page':undefined} href={'/learn/'+p.slug+'/lesson-'+(n+1)+'/'}>{n+1}. {t}</a>)}</aside></div></section>
}
