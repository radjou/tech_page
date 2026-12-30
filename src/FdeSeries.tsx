import {useState,type ComponentType,type ReactNode} from 'react'
import {ArrowLeft,ArrowRight,Check,Image,Play} from 'lucide-react'
import lessons from './fde-lessons.json'
import {paths} from './data'
import {part} from './parts'
import {toggleLesson,useProgress} from './progress'
import {PictureFrame} from './pictures/kit'
import {Quiz} from './SidePanel'
const chapters=Object.fromEntries(Object.entries(import.meta.glob<{default:ComponentType}>('./fde/*.mdx')).map(([file,load])=>[file.slice('./fde/'.length,-'.mdx'.length),part('fde-'+file.slice('./fde/'.length,-'.mdx'.length),load,<p>Loading lesson…</p>)]))
type Lesson={slug:string;title:string;summary:string;topic:string;minutes:number;date:string;video?:{seconds:number;voice?:boolean;text:string[]}}
const all:Lesson[]=lessons
const base='/learn/fde/'
const idOf=(slug:string)=>'fde:'+slug
const formatDate=(date:string)=>new Date(date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
export function FdePath(){
 const {done}=useProgress()
 const path=paths.find(p=>p.slug==='fde')!
 const topics=[...new Set(lessons.map(l=>l.topic))]
 return <section className="section shell inner"><a className="back" href="/learn/"><ArrowLeft size={16}/> All learning paths</a><div className="section-head"><div><div className="eyebrow"><span className="status-dot"/>{path.category}</div><h1 className="page-title">{path.title}</h1><p>{path.description}</p></div></div>
 {topics.map(topic=><div className="series-topic" key={topic}><h2>{topic}</h2><div className="lesson-list">{lessons.map((l,i)=>l.topic===topic&&<div className="lesson" key={l.slug}><span className="lesson-number">{String(i+1).padStart(2,'0')}</span><div><a className="lesson-link" href={base+l.slug+'/'}><strong>{l.title}</strong></a><p>{l.summary}</p><div className="meta">{formatDate(l.date)} · {l.minutes} min read</div></div>{done.includes(idOf(l.slug))&&<span className="chip chosen"><Check size={15}/> Done</span>}</div>)}</div></div>)}</section>
}
const clock=(seconds:number)=>Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
function LessonVideo({slug,title,video}:{slug:string;title:string;video:{seconds:number;voice?:boolean;text:string[]}}){
 return <figure className="lesson-video"><video controls autoPlay playsInline width={1080} height={1080} poster={'/lessons/'+slug+'.jpg'} src={'/lessons/'+slug+'.mp4'} aria-label={'Animated video: '+title}/><figcaption>{clock(video.seconds)} · {video.voice?'with voice-over':'no sound needed'}</figcaption><details><summary>Read the video as text</summary>{video.text.map(p=><p key={p}>{p}</p>)}</details></figure>
}
/** The lesson's picture, sharing one place with its video when there is one. */
function LessonVisual({lesson,picture}:{lesson:Lesson;picture:ReactNode}){
 const [watching,setWatching]=useState(false)
 return <div className="lesson-visual" data-lenis-prevent={watching||undefined}>{lesson.video&&<div className="visual-switch" role="group" aria-label="Picture or video"><button aria-pressed={!watching} onClick={()=>setWatching(false)}><Image size={15}/> Picture</button><button aria-pressed={watching} onClick={()=>setWatching(true)}><Play size={15}/> Video · {clock(lesson.video.seconds)}</button></div>}
  {watching&&lesson.video?<LessonVideo slug={lesson.slug} title={lesson.title} video={lesson.video}/>:picture}</div>
}
export function FdeLesson(){
 const {done}=useProgress()
 const slug=location.pathname.split('/')[3],i=lessons.findIndex(l=>l.slug===slug),lesson=all[i],Chapter=chapters[slug]
 if(!lesson||!Chapter)return <section className="section shell inner"><h1 className="page-title">Lesson not found.</h1><a className="button primary" href={base}>All lessons</a></section>
 const id=idOf(slug),complete=done.includes(id),previous=lessons[i-1],next=lessons[i+1]
 return <section className="section shell inner lesson-page"><article className="prose series-lesson split"><header className="lesson-head"><a className="back" href={base}><ArrowLeft size={16}/> Forward Deployed Engineering</a><div className="eyebrow"><span className="status-dot"/> {lesson.topic} · {lesson.minutes} MIN READ</div><h1 className="page-title">{lesson.title}</h1><p className="lead">{lesson.summary}</p><p className="meta">{formatDate(lesson.date)}</p></header><PictureFrame.Provider value={picture=><LessonVisual lesson={lesson} picture={picture}/>}><Chapter/></PictureFrame.Provider><Quiz slug={slug} next={next&&{title:next.title,url:base+next.slug+'/'}}/><button className="button primary" onClick={()=>toggleLesson(id)}><Check size={16}/> {complete?'Completed · undo':'Mark lesson complete'}</button><div className="article-end">{previous&&<a className="text-link" href={base+previous.slug+'/'}><ArrowLeft size={16}/> {previous.title}</a>}{next&&<a className="text-link" href={base+next.slug+'/'}>{next.title} <ArrowRight size={16}/></a>}</div></article></section>
}
