import {useEffect,useRef,useState,type ReactNode} from 'react'
import {ArrowRight,Check,RotateCcw,X} from 'lucide-react'
import fdeLessons from './fde-lessons.json'
import quizzes from './quizzes.json'
import {Mascot} from './Mascot'
import './side-panel.css'
// The space beside the text on wide screens. Phones and tablets don't show it (see side-panel.css).
type Question={question:string;options:string[];answer:number;why:string;from?:{title:string;url:string}}
const bank:Record<string,Question[]>=quizzes
const day=24*60*60*1000

/** Three questions from the published lessons. They change at midnight IST and open the lesson they come from. */
function questionsOfTheDay():Question[]{
 const lessons=fdeLessons.filter(l=>bank[l.slug]),today=Math.floor((Date.now()+5.5*60*60*1000)/day)
 return [0,1,2].slice(0,lessons.length).map(n=>{
  const turn=today*3+n,lesson=lessons[turn%lessons.length],questions=bank[lesson.slug]
  return {...questions[Math.floor(turn/lessons.length)%questions.length],from:{title:lesson.title,url:'/learn/fde/'+lesson.slug+'/'}}
 })
}
export function SidePanel({children,className=''}:{children:ReactNode;className?:string}){
 // Lenis would scroll the page instead of a panel that is taller than the screen.
 return <aside className={'reading-aside '+className} data-lenis-prevent>{children}</aside>
}
export function Quiz({slug,next}:{slug?:string;next?:{title:string;url:string}}){
 const [questions,setQuestions]=useState(()=>slug?bank[slug]??[]:[])
 // Today's questions depend on the visitor's date, not on the day the page was built.
 useEffect(()=>{if(!slug)setQuestions(questionsOfTheDay())},[slug])
 const [at,setAt]=useState(0),[picked,setPicked]=useState<number|null>(null),[score,setScore]=useState(0)
 const heading=useRef<HTMLHeadingElement>(null),moved=useRef(false)
 // The button that was pressed is gone, so keep keyboard and screen reader users in the quiz.
 useEffect(()=>{if(moved.current)heading.current?.focus({preventScroll:true})},[at,picked])
 if(!questions.length)return null
 const finished=at===questions.length,q=questions[at],right=picked===q?.answer
 const label=slug?'QUICK CHECK':"TODAY'S QUESTIONS"
 const go=(n:number)=>{moved.current=true;setPicked(null);setAt(n);if(!n)setScore(0)}
 const pick=(n:number)=>{moved.current=true;setPicked(n);if(n===q.answer)setScore(s=>s+1)}
 return <section className="quiz" aria-label={slug?'Quick check':"Today's questions"}>
  <div className="quiz-head"><Mascot emotion={finished?'celebrating':picked===null?'curious':right?'joyful':'puzzled'}/><div><div className="meta">{label}{!finished&&<> · {at+1} OF {questions.length}</>}</div>
   <h3 ref={heading} tabIndex={-1}>{finished?score===questions.length?'All correct!':'You got '+score+' of '+questions.length+'.':q.question}</h3></div></div>
  {finished?<div className="quiz-end">{next&&<a className="button primary" href={next.url}><span>Next: {next.title}</span> <ArrowRight size={16}/></a>}<button className="chip" onClick={()=>go(0)}><RotateCcw size={14}/> Try again</button></div>
  :<><div className="quiz-options">{q.options.map((o,n)=>picked===null?<button key={o} onClick={()=>pick(n)}><span>{'ABC'[n]}</span>{o}</button>
    :(n===q.answer||n===picked)&&<div className={'quiz-answer '+(n===q.answer?'right':'wrong')} key={o}><span>{n===q.answer?<Check size={15}/>:<X size={15}/>}</span><p><b className="quiz-hidden">{n===q.answer?'Right answer: ':'Your answer: '}</b>{o}</p></div>)}</div>
   {picked!==null&&<div className="quiz-why"><p role="status"><strong>{right?'Yes.':'Not quite.'}</strong> {q.why}</p>{q.from&&<a className="text-link" href={q.from.url}>{q.from.title}</a>}<button className="chip chosen" onClick={()=>go(at+1)}>{at+1===questions.length?'See your score':'Next question'} <ArrowRight size={14}/></button></div>}</>}
 </section>
}
/** Links to each heading that matches `target`, following the reader down the page. */
export function Contents({target,label}:{target:string;label:string}){
 const [items,setItems]=useState<{id:string;text:string}[]>([]),[active,setActive]=useState(-1)
 useEffect(()=>{
  const main=document.getElementById('main')!
  let headings:HTMLElement[]=[],frame=0
  const follow=()=>{
   const end=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4
   setActive(end?headings.length-1:headings.filter(h=>h.getBoundingClientRect().top<150).length-1)
  }
  const read=()=>{
   const found=[...main.querySelectorAll<HTMLElement>(target)]
   if(found.length===headings.length&&found.every((h,i)=>h===headings[i]))return
   headings=found
   setItems(found.map(h=>({id:h.id||h.closest('[id]')!.id,text:(h.dataset.short||h.textContent)??''})));follow()
  }
  const onScroll=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(follow)}
  read()
  // Lesson text loads after the page does.
  const observer=new MutationObserver(read);observer.observe(main,{childList:true,subtree:true})
  window.addEventListener('scroll',onScroll,{passive:true})
  return()=>{observer.disconnect();window.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame)}
 },[target])
 if(!items.length)return null
 return <nav className="page-contents" aria-label={label}><div className="meta">{label}</div><ol>{items.map((h,i)=><li key={h.id} className={i<active?'read':''}><a href={'#'+h.id} aria-current={i===active?'true':undefined}>{h.text}</a></li>)}</ol></nav>
}
