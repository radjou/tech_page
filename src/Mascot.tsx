import {useEffect,useRef,useState} from 'react'
import {Code2,Network,RotateCcw,Sigma} from 'lucide-react'
import './mascot.css'

export type Emotion='joyful'|'curious'|'puzzled'|'reader'|'scientist'|'artist'|'celebrating'|'helper'|'waving'

export function Mascot({emotion,className='',label,replay=false}:{emotion:Emotion;className?:string;label?:string;replay?:boolean}){
 const ref=useRef<HTMLDivElement>(null)
 const [run,setRun]=useState(0)
 const [playing,setPlaying]=useState(false)
 useEffect(()=>{
  const el=ref.current
  if(!el)return
  let introObserver:MutationObserver|undefined
  const start=()=>{
   if(!document.querySelector('.intro')){setPlaying(true);setRun(n=>n+1);return}
   introObserver=new MutationObserver(()=>{
    if(!document.querySelector('.intro')){
     introObserver?.disconnect();setPlaying(true);setRun(n=>n+1)
    }
   })
   introObserver.observe(document.body,{childList:true,subtree:true})
  }
  if(!('IntersectionObserver' in window)){start();return()=>introObserver?.disconnect()}
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){
    start();observer.disconnect()
   }
  },{threshold:0.2})
  observer.observe(el)
  return()=>{observer.disconnect();introObserver?.disconnect()}
 },[emotion])
 return <div className={'mascot-figure '+className} ref={ref}>
  <img key={run} className={'mascot-pose pose-'+emotion+(playing?' pose-playing':'')} src={'/mascots/'+emotion+'.webp'} alt={label||''} loading={className.includes('hero-mascot')?'eager':'lazy'} onAnimationEnd={()=>setPlaying(false)}/>
  {replay&&<button className="mascot-replay" aria-label="Replay mascot animation" title="Replay mascot animation" onClick={()=>{setPlaying(true);setRun(n=>n+1)}}><RotateCcw size={15}/></button>}
 </div>
}

export function MascotHero(){
 return <div className="mascot-stage">
  <div className="stage-grid" aria-hidden="true"/>
  <div className="stage-orbit orbit-one" aria-hidden="true"/><div className="stage-orbit orbit-two" aria-hidden="true"/>
  <div className="stage-note stage-code" aria-hidden="true"><Code2 size={19}/><span>def learn():</span><i/><i/></div>
  <div className="stage-note stage-math" aria-hidden="true"><Sigma size={22}/><span>f(x) = ∑ wᵢxᵢ</span></div>
  <div className="stage-note stage-network" aria-hidden="true"><Network size={23}/><span>AI systems</span></div>
  <Mascot emotion="joyful" className="hero-mascot" label="Radjou's illustrated mascot celebrating an insight" replay/>
 </div>
}
