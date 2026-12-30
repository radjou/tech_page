import React,{useEffect,useLayoutEffect,useState,lazy,Suspense} from 'react'
import {createRoot,hydrateRoot} from 'react-dom/client'
import {ArrowDown,ArrowLeft,ArrowRight,BookOpen,Check,Lightbulb,Menu,Search,Sparkles,X,Share2} from 'lucide-react'
import {motion,useReducedMotion} from 'motion/react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {paths,articles,projects,demos} from './data'
import {Diagram} from './Diagram'
import {Cover} from './pictures/Cover'
import {Concept} from './pictures/Concept'
import {Code} from './Code'
import {Daily,DailyNotes} from './Daily'
import {KnowledgeGallery} from './KnowledgeGallery'
import {CourseLesson} from './CourseLesson'
import {FdePath,FdeLesson} from './FdeSeries'
import fdeLessons from './fde-lessons.json'
import {LatestResearch,Research} from './Research'
import {About,Connect} from './About'
import {ConceptDiagram} from './ConceptDiagram'
import {VideoShelf} from './VideoShelf'
import {History} from './History'
import {toggleLesson,useProgress} from './progress'
import {ProgressNote} from './ProgressNote'
import {Contents,Quiz} from './SidePanel'
import {fetchParts,part} from './parts'
import {projectDetails} from './projectDetails'
import {AuthGate,AccountLink,AccountPanel,Privacy} from './AuthGate'
import {Mascot,MascotHero} from './Mascot'
import {PhoneStage,usePoses} from './PhoneStage'
import 'katex/dist/katex.min.css'
import './style.css'
import './phone.css'
gsap.registerPlugin(ScrollTrigger)
const Rag=part('rag',()=>import('./chapters/rag.mdx'),<p>Loading chapter…</p>)
const Attention=part('attention',()=>import('./chapters/attention.mdx'),<p>Loading chapter…</p>)
const Celebration=lazy(()=>import('./Celebration').then(m=>({default:m.Celebration})))
const Foundations=part('foundations',()=>import('./chapters/foundations.mdx'),<p>Loading chapter…</p>)
const Analytics=lazy(()=>import('./Analytics'))
const Insights=lazy(()=>import('./Insights'))
const nav=[['Learn','/learn/'],['Roadmaps','/roadmap/'],['Projects','/projects/'],['Fieldnotes','/fieldnotes/'],['Research','/research/'],['About','/about/']]
const path=decodeURIComponent(location.pathname).replace(/\/+$/,'')+'/'
/** True when the build already wrote this page's text into the HTML. */
const prewritten=!import.meta.env.SSR&&document.getElementById('root')!.hasChildNodes()
function readStore<T>(key:string,fallback:T):T {try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}}
function save(key:string,value:unknown){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
function Logo(){return <a className="logo" href="/" aria-label="AI Fieldnotes home"><img src="/brand/primary.svg" alt=""/><span><strong>Radjou S</strong><small>AI · FIELDNOTES</small></span></a>}
function Header(){
 const [open,setOpen]=useState(false)
 return <header className="header"><div className="header-inner"><Logo/><nav className={'nav '+(open?'open':'')} aria-label="Main navigation">{nav.map(([label,url])=><a key={url} className={path.startsWith(url)?'active':''} href={url}>{label}</a>)}</nav><div className="header-actions"><AccountLink className="account-link"/><a className="button primary header-cta" href="/learn/">Start Learning <ArrowRight size={16}/></a></div><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'} aria-expanded={open}>{open?<X/>:<Menu/>}</button></div></header>
}
const useBeforePaint=import.meta.env.SSR?useEffect:useLayoutEffect
function Intro(){
 const [show,setShow]=useState(false)
 // The page arrives already written, so the head script in index.html covers it until this takes over.
 useBeforePaint(()=>{try{setShow(path==='/'&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('fieldnotes-intro'))}catch{};document.documentElement.classList.remove('intro-waiting')},[])
 useEffect(()=>{if(!show)return; const timer=setTimeout(()=>{setShow(false);try{sessionStorage.setItem('fieldnotes-intro','1')}catch{}},matchMedia('(max-width:760px)').matches?1600:3000);return()=>clearTimeout(timer)},[show])
 return show?<div className="intro" aria-label="Loading AI Fieldnotes"><img className="intro-wave" src="/brand/loader-wave.svg" alt="Loading"/></div>:null
}
function MotionSystem(){
 const reduced=useReducedMotion()
 useEffect(()=>{
  if(reduced)return
  const desktop=matchMedia('(min-width: 900px) and (pointer: fine)').matches
  const lenis=desktop?new Lenis({autoRaf:false,duration:1.05}):null
  const tick=(time:number)=>lenis?.raf(time*1000)
  const update=()=>ScrollTrigger.update()
  lenis?.on('scroll',update);gsap.ticker.add(tick)
  const ctx=gsap.context(()=>{gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el=>{if(prewritten&&el.getBoundingClientRect().top<innerHeight*.94)return;gsap.from(el,{y:20,opacity:0,duration:.65,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}})})})
  return()=>{ctx.revert();gsap.ticker.remove(tick);lenis?.destroy()}
 },[reduced])
 return null
}
function Hero(){
 const reduced=useReducedMotion()
 const [offset,setOffset]=useState({x:0,y:0})
 const {pose,play}=usePoses(Boolean(reduced))
 return <section className="hero shell"><div className="hero-copy">
  <motion.div className="eyebrow" initial={reduced?false:{opacity:0,y:8}} animate={{opacity:1,y:0}}><span className="status-dot"/> AI FIELDNOTES <span className="eyebrow-line"/> LEARNING STUDIO</motion.div>
  <h1>{['Big ideas.','Simple explanations.','Real understanding.'].map((line,i)=><span className="headline-mask" key={line}><motion.span initial={reduced?false:{y:'100%'}} animate={{y:0}} transition={{duration:.65,delay:.12+i*.11,ease:[.22,1,.36,1]}} className={(i===2?'accent':'')+(i===pose?' marked':'')}>{line}</motion.span></span>)}</h1>
  <p className="hero-description">Explore AI, machine learning and engineering through short, crisp fieldnotes that make complex concepts click.</p>
  <div className="actions"><a className="button primary" href="/learn/">Start Learning <ArrowRight size={18}/></a><a className="button secondary" href="/fieldnotes/"><BookOpen size={17}/> Explore Fieldnotes</a></div>
  <div className="hero-index"><span>01 / 04</span><span className="index-rule"/><a href="#featured">Discover the library <ArrowDown size={14}/></a></div>
 </div>
 <PhoneStage pose={pose} play={play}/>
 <div className="hero-art" onPointerMove={e=>{if(reduced||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();setOffset({x:(e.clientX-r.left-r.width/2)/45,y:(e.clientY-r.top-r.height/2)/45})}} onPointerLeave={()=>setOffset({x:0,y:0})}>
   <motion.div className="art-frame" initial={reduced?false:{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.2}}><MascotHero/></motion.div>
   <span className="floating-tag" style={{transform:'translate('+offset.x+'px,'+offset.y+'px)'}}><Sparkles size={14}/> Short reads. Big insights.</span>
   <motion.div className="insight-card" initial={reduced?false:{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{type:'spring',delay:.55}}><span className="insight-icon"><Lightbulb size={23}/></span><span><strong>Finally, I get it!</strong><small>Complex AI, made simple.</small></span></motion.div>
 </div></section>
}
function SectionHead({kicker,title,description,link,label,main}:{kicker:string;title:string;description?:string;link?:string;label?:string;/** The page's own title. */main?:boolean}){
 const Heading=main?'h1':'h2'
 return <div className="section-head"><div><div className="eyebrow"><span className="status-dot"/>{kicker}</div><Heading>{title}</Heading>{description&&<p>{description}</p>}</div>{link&&<a className="text-link" href={link}>{label} <ArrowRight size={17}/></a>}</div>
}
function ArticleCard({article,picture}:{article:typeof articles[number];picture?:boolean}){
 return <a className="article-card" href={'/fieldnotes/'+article.slug+'/'}>{picture&&<Cover id={article.slug}/>}<div className="card-body"><div className="meta">{article.topic} <span>·</span> {'date' in article?article.date:article.time+' min read'} <span>·</span> {article.level}</div><h3>{article.title}</h3><p>{article.description}</p><span className="text-link">Read fieldnote <ArrowRight size={16}/></span></div></a>
}
function PathCard({item,index}:{item:typeof paths[number];index:number}){
 const lessons=item.slug==='fde'?fdeLessons.length:item.topics.length
 const minutes=item.slug==='fde'?fdeLessons.reduce((sum,l)=>sum+l.minutes,0):item.minutes
 return <a className="path-card" href={'/learn/'+item.slug+'/'}><div className="path-top"><span className="path-number">{String(index+1).padStart(2,'0')}</span><ArrowRight size={18}/></div><div className="meta">{item.category} · {item.level}</div><h3>{item.title}</h3><p>{item.description}</p><div className="path-foot"><BookOpen size={15}/> {lessons} {lessons===1?'lesson':'lessons'} <span>·</span> {minutes} min</div></a>
}
const latestLessons=[...fdeLessons].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3)
function LatestLessons(){
 return <div className="latest-lessons"><SectionHead kicker="NEW LESSONS" title="Start with the latest lessons." description="Short technical lessons on building AI systems for real clients." link="/learn/fde/" label="All new lessons"/><div className="path-grid">{latestLessons.map((l,i)=><a className="path-card with-cover" style={{'--i':i} as React.CSSProperties} href={'/learn/fde/'+l.slug+'/'} key={l.slug}><Cover id={l.slug}/><div className="path-top"><span className="meta">{l.topic}</span><ArrowRight size={18}/></div><h3>{l.title}</h3><p>{l.summary}</p><div className="path-foot"><BookOpen size={15}/> {l.minutes} min read{'video' in l&&<> <span>·</span> with video</>}</div></a>)}</div></div>
}
function Home(){return <><Hero/><section className="section shell home-lessons"><LatestLessons/></section><KnowledgeGallery/><section id="featured" className="section shell" data-reveal><SectionHead kicker="THE READING ROOM" title="Understand more. Read less." description="Clear explanations for curious minds and working engineers." link="/fieldnotes/" label="All fieldnotes"/><div className="article-grid swipe">{articles.map(a=><ArticleCard key={a.slug} article={a}/>)}</div></section>
 <section className="section tinted"><div className="shell" data-reveal><SectionHead kicker="LEARNING PATHS" title="Build your AI foundations." description="Follow a structured path, one concept at a time." link="/learn/" label="Explore all paths"/><div className="path-grid swipe">{[paths[1],paths[6],paths[7]].map((p,i)=><PathCard key={p.slug} item={p} index={i}/>)}</div></div></section>
 <section className="section shell" data-reveal><SectionHead kicker="RECENT RESEARCH" title="New findings, in plain words." description="What researchers tested, what they found and why it matters to you." link="/research/" label="Read the findings"/><LatestResearch/></section>
 <section className="section shell" data-reveal><SectionHead kicker="DAILY FIELDNOTE" title="One idea, made clearer." description="A concise, cited technical note." link="/daily/" label="The last 30 days"/><div className="daily-brief"><Daily/></div></section>
 <section className="section shell" data-reveal><SectionHead kicker="INTERACTIVE LAB" title="See the idea in action." description="Explore guided, preset demonstrations of core AI concepts."/><Playground/></section><section className="section shell video-section"><VideoShelf/></section><div className="ab ab-home"><Connect/></div></>}
function Library(){
 const [q,setQ]=useState(''),[topic,setTopic]=useState('All')
 return <section className="section shell inner"><SectionHead main kicker="FIELDNOTES LIBRARY" title="The reading room." description="Short technical notes, organized for discovery."/><div className="filters"><label className="search"><Search size={18}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search fieldnotes" aria-label="Search fieldnotes"/></label>{['All',...new Set(articles.map(a=>a.topic))].map(t=><button className={'chip '+(topic===t?'chosen':'')} onClick={()=>setTopic(t)} key={t}>{t}</button>)}</div><div className="article-grid">{articles.filter(a=>(topic==='All'||a.topic===topic)&&(a.title+' '+a.description+' '+a.topic).toLowerCase().includes(q.toLowerCase())).map(a=><ArticleCard key={a.slug} article={a} picture/>)}</div>{!articles.some(a=>(topic==='All'||a.topic===topic)&&(a.title+' '+a.description+' '+a.topic).toLowerCase().includes(q.toLowerCase()))&&<div className="mascot-aside"><Mascot emotion="puzzled" className="section-mascot"/><p>No matching fieldnotes. Try another search.</p></div>}</section>
}
function Learn(){
 const {done}=useProgress()
 // The chart needs a screen to measure, so it is drawn in the browser only.
 const [chart,setChart]=useState(false)
 useEffect(()=>setChart(true),[])
 return <section className="section shell inner"><SectionHead main kicker="LEARNING LIBRARY" title="Choose your learning path." description="Structured lessons from programming foundations to production AI."/><div className="mascot-aside"><Mascot emotion="artist" className="section-mascot"/><p>Build your own learning journey, one lesson at a time.</p></div><LatestLessons/><div className="progress-panel"><div><div className="meta">YOUR PROGRESS</div><h3>{done.length} lessons completed</h3><ProgressNote/></div>{chart&&<Suspense fallback={null}><Analytics completed={done.length} total={paths.reduce((sum,p)=>sum+p.topics.length,fdeLessons.length)}/></Suspense>}</div><History/><div className="path-grid">{paths.map((p,i)=><PathCard key={p.slug} item={p} index={i}/>)}</div></section>
}
function Roadmap(){return <section className="section shell inner"><SectionHead main kicker="LEARNING ROADMAP" title="From fundamentals to production AI systems." description="Follow the milestones in order, or open any path to explore its prerequisites."/><div className="mascot-aside"><Mascot emotion="curious" className="section-mascot"/><p>Wondering where to start? Begin with programming and build from there.</p></div><div className="roadmap">{[0,1,2,3,5,7,8].map((n,i)=><a href={'/learn/'+paths[n].slug+'/'} className="milestone" key={n}><span>{String(i+1).padStart(2,'0')}</span><div><div className="meta">MILESTONE {i+1}</div><h3>{paths[n].title}</h3><p>{paths[n].description}</p></div><ArrowRight/></a>)}</div></section>}
function PathDetail(){
 const p=paths.find(x=>x.slug===path.split('/')[2])
 const {done}=useProgress()
 if(!p)return <NotFound/>
 const count=p.topics.filter((_,i)=>done.includes(p.slug+':'+i)).length
 return <section className="section shell inner"><a className="back" href="/learn/"><ArrowLeft size={16}/> All learning paths</a><SectionHead main kicker={p.category+' · '+p.level} title={p.title} description={p.description}/><div className="reading-layout"><div><h3>Curriculum</h3><div className="lesson-list">{p.topics.map((t,i)=>{const id=p.slug+':'+i;return <div className="lesson" key={id}><span className="lesson-number">{String(i+1).padStart(2,'0')}</span><div><a className="lesson-link" href={'/learn/'+p.slug+'/lesson-'+(i+1)+'/'}><strong>{t}</strong></a><p>Practice · Explain {t.toLowerCase()} in your own words, then sketch a small example and one possible failure.</p></div><button className={'chip '+(done.includes(id)?'chosen':'')} onClick={()=>toggleLesson(id)}>{done.includes(id)?<><Check size={15}/> Done</>:'Mark done'}</button></div>})}</div></div><aside className="side-panel"><div className="meta">PATH PROGRESS</div><h3>{count} of {p.topics.length} lessons</h3><progress value={count} max={p.topics.length}/><ProgressNote/><a className="text-link" href="/projects/">Explore project lab <ArrowRight size={15}/></a></aside></div>{count===p.topics.length&&<Suspense fallback={null}><Celebration/></Suspense>}</section>
}
const articlePictures:Record<string,string>={rag:'Documents are searched, the matching passages go to a language model, and the model writes the answer.',attention:'Big scores push softmax to 0%, 0% and 100%. After scaling them down, the shares are 9%, 24% and 67%.',foundations:'Four layers stacked up: data at the bottom, then the model, evaluation and the application.'}
function Article(){
 const a=articles.find(x=>x.slug===path.split('/')[2])
 const [progress,setProgress]=useState(0)
 useEffect(()=>{const fn=()=>{const d=document.documentElement;setProgress(d.scrollHeight>d.clientHeight?Math.round(window.scrollY/(d.scrollHeight-d.clientHeight)*100):100)};window.addEventListener('scroll',fn,{passive:true});return()=>window.removeEventListener('scroll',fn)},[])
 useEffect(()=>{if(a){const h=readStore<string[]>('fn-history',[]);save('fn-history',[a.slug,...h.filter(x=>x!==a.slug)])}},[a])
 if(!a)return <NotFound/>
 const Content=a.chapter==='rag'?Rag:a.chapter==='attention'?Attention:Foundations
 return <section className="section shell inner lesson-page"><div className="reading-progress" style={{width:progress+'%'}}/><div className="reading-layout split-layout"><article className="prose split"><header className="lesson-head"><a className="back" href="/fieldnotes/"><ArrowLeft size={16}/> Reading room</a><div className="eyebrow"><span className="status-dot"/>{a.topic} · {a.time} MIN READ</div><h1 className="page-title">{a.title}</h1><p className="lead">{a.description}</p></header><div className="lesson-visual"><Cover id={a.slug} description={articlePictures[a.chapter]}/><div className="wide-only"><Contents target=".prose h2" label="IN THIS NOTE"/></div></div><Content/><Quiz slug={a.slug}/><div className="article-end"><button className="button secondary" onClick={()=>{if(navigator.share)navigator.share({title:a.title,url:location.href}).catch(()=>{});else navigator.clipboard?.writeText(location.href)}}><Share2 size={16}/> Share fieldnote</button><a className="text-link" href={'/fieldnotes/'+articles.find(x=>x.slug!==a.slug)?.slug+'/'}>Next fieldnote <ArrowRight size={16}/></a></div></article><aside className="side-panel toc narrow-only"><Mascot emotion="reader" className="section-mascot"/><div className="meta">IN THIS NOTE</div>{(a.chapter==='rag'?['The retrieval pipeline','Worked example','Where it can fail','Try it'] : a.chapter==='attention'?['The scale of a dot product','Scaled attention','Try it']:['From data to model','A simple loss','Try it']).map(t=><a key={t} href={'#'+t.toLowerCase().replace(/ /g,'-')}>{t}</a>)}<button className="chip" onClick={()=>window.scrollTo({top:0,behavior:'auto'})}>Back to top</button></aside></div></section>
}
function Playground(){
 const [selected,setSelected]=useState(0),[step,setStep]=useState(0)
 const d=demos[selected]
 return <div className="playground"><div className="demo-picker"><div className="meta"><Sparkles size={15}/> PRESET DEMONSTRATIONS</div>{demos.map((x,i)=><button key={x.title} className={selected===i?'picked':''} onClick={()=>{setSelected(i);setStep(0)}}>{x.title}<ArrowRight size={15}/></button>)}</div><div className="demo-content"><Mascot emotion="helper" className="section-mascot"/><div className="meta">GUIDED EXPLANATION · NO LIVE AI CONNECTION</div><h3>{d.title}</h3><p>{d.answer}</p>{selected===1?<ConceptDiagram key="vectors" kind="vectors"/>:selected===2?<ConceptDiagram key="attention" kind="attention"/>:<Diagram key={selected} steps={d.steps}/>}<button className="chip chosen" onClick={()=>setStep((step+1)%d.steps.length)}>Next step <ArrowRight size={14}/></button><p className="step-note">Step {step+1} · {d.steps[step]}</p><Code code={d.code}/></div></div>
}
function Projects(){
 const slug=path.split('/')[2],p=projects.find(x=>x.slug===slug)
 if(slug&&!p)return <NotFound/>
 return <section className="section shell inner"><SectionHead main kicker="PROJECT LAB" title={p?p.title:'From concepts to systems.'} description={p?p.description:'Proposed project briefs for hands-on exploration. Implementation links will be added when available.'}/>{p?<><div className="mascot-aside"><Mascot emotion="scientist" className="section-mascot"/><p>Explore the proposed architecture and implementation steps.</p></div><div className="split"><div className="lesson-visual"><div className="meta">PROPOSED ARCHITECTURE</div><Concept id={p.slug}/></div><p>{p.steps.join(' · ')}</p><h3>Implementation walkthrough</h3><p className="meta">{projectDetails[p.slug].stack}</p><ol>{projectDetails[p.slug].walkthrough.map(s=><li key={s}>{s}</li>)}</ol><div className="side-panel"><div className="meta">LEARNING OUTCOME</div><p>{projectDetails[p.slug].outcome}</p></div><Quiz/><a className="back" href="/projects/"><ArrowLeft size={16}/> All projects</a></div></>:<div className="path-grid">{projects.map((x,i)=><a className="path-card" href={'/projects/'+x.slug+'/'} key={x.slug}><div className="path-top"><span className="path-number">0{i+1}</span><ArrowRight size={18}/></div><div className="meta">PROPOSED PROJECT</div><h3>{x.title}</h3><p>{x.description}</p></a>)}</div>}</section>
}
function NotFound(){return <section className="section shell inner"><h1 className="page-title">Page not found.</h1><a className="button primary" href="/">Return home</a></section>}
export function App(){
 let page:React.ReactNode
 if(path==='/account/')page=<AccountPanel/>
 else if(path==='/insights/')page=<Suspense fallback={null}><Insights/></Suspense>
 else if(path==='/privacy/')page=<Privacy/>
 else if(path==='/')page=<Home/>
 else if(path==='/learn/')page=<Learn/>
 else if(path==='/learn/fde/')page=<FdePath/>
 else if(path.startsWith('/learn/fde/'))page=<FdeLesson/>
 else if(path.startsWith('/learn/')&&path.split('/')[3]?.startsWith('lesson-'))page=<CourseLesson/>
 else if(path.startsWith('/learn/'))page=<PathDetail/>
 else if(path==='/roadmap/')page=<Roadmap/>
 else if(path==='/fieldnotes/')page=<Library/>
 else if(path.startsWith('/fieldnotes/'))page=<Article/>
 else if(path.startsWith('/projects/'))page=<Projects/>
 else if(path==='/daily/')page=<DailyNotes/>
 else if(path==='/research/')page=<Research/>
 else if(path==='/about/')page=<About/>
 else if(path==='/playground/')page=<section className="section shell inner"><SectionHead main kicker="INTERACTIVE LAB" title="AI playground."/><Playground/></section>
 else page=<NotFound/>
 return <><a href="#main" className="skip">Skip to content</a><Intro/><Header/><main id="main">{page}</main><footer><div className="shell footer-inner"><Logo/><span>Learn. Engineer. Build.</span><div><a href="/playground/">Playground</a><a href="/about/">About</a><a href="/privacy/">Privacy</a><AccountLink/></div></div></footer><MotionSystem/></>
}
if(!import.meta.env.SSR){
 const root=document.getElementById('root')!,app=<AuthGate><App/></AuthGate>
 // With reduced motion the home page starts from a different state, so it is drawn afresh.
 if(prewritten&&!(path==='/'&&matchMedia('(prefers-reduced-motion: reduce)').matches))fetchParts(root.dataset.parts?.split(' ')??[]).catch(()=>{}).then(()=>hydrateRoot(root,app))
 else{root.replaceChildren();createRoot(root).render(app)}
}
