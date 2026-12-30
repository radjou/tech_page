import {avatar} from './avatar'
import {useCallback,useEffect,useState} from 'react'

/* One picture for each line of the home page headline. */
const poses=[
 {pose:'reader',label:'One idea at a time',colour:'#FFC83D'},
 {pose:'artist',label:'Drawn, not just told',colour:'#FF9478'},
 {pose:'joyful',label:'Now it clicks!',colour:'#7BE3B4'}
] as const
const last=poses.length-1

/** Plays the poses once, after the opening animation, and stops on the last one. */
export function usePoses(reduced:boolean){
 const [pose,setPose]=useState(reduced?last:0)
 const [playing,setPlaying]=useState(!reduced)
 useEffect(()=>{
  if(!playing)return
  if(pose===last){setPlaying(false);return}
  let timer=0
  const wait=()=>{timer=window.setTimeout(()=>document.querySelector('.intro')?wait():setPose(pose+1),1500)}
  wait()
  return()=>clearTimeout(timer)
 },[pose,playing])
 const play=useCallback(()=>{if(reduced)setPose(p=>(p+1)%poses.length);else{setPose(0);setPlaying(true)}},[reduced])
 return {pose,play}
}
/** The first screen on phones. Wider screens show MascotHero instead. */
export function PhoneStage({pose,play}:{pose:number;play:()=>void}){
 return <button type="button" className="phone-stage" onClick={play} aria-label="Play the character animation again">
  <span className="phone-disc" style={{background:poses[pose].colour}}/>
  {poses.map((p,i)=><img key={p.pose} {...avatar(p.pose,'max(90vh,440px)')} alt="" loading="lazy" className={i===pose?'on':''}/>)}
  <span className="phone-label" key={pose}>{poses[pose].label}</span>
 </button>
}
