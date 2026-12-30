import {useState,type FormEvent} from 'react'
import {ArrowRight} from 'lucide-react'
import {contactConfigured,contactTopics,sendContactMessage,type ContactResult} from './contact'

const problems:Record<Exclude<ContactResult,'sent'>,string>={
 invalid:'Please check your name, email address and message, then send again.',
 busy:'Too many messages have arrived just now. Please try again later, or write on LinkedIn.',
 failed:'Your message was not sent. Please try again, or write on LinkedIn.'
}
export function ContactForm(){
 const [state,setState]=useState<'idle'|'sending'|ContactResult>('idle')
 if(!contactConfigured)return null
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault()
  const data=new FormData(e.currentTarget),get=(k:string)=>String(data.get(k)??'')
  setState('sending')
  setState(await sendContactMessage({name:get('name'),email:get('email'),topic:get('topic'),message:get('message'),website:get('website')}))
 }
 if(state==='sent')return <div className="side-panel contact-form" role="status"><h3>Thank you.</h3><p>Your message has reached Radjou.</p></div>
 return <form className="side-panel contact-form" onSubmit={submit}>
  <h3>Let’s connect</h3>
  <label>Name<input name="name" required maxLength={100} autoComplete="name"/></label>
  <label>Email<input name="email" type="email" required maxLength={254} autoComplete="email"/></label>
  <label>Topic<select name="topic">{contactTopics.map(t=><option key={t}>{t}</option>)}</select></label>
  <label>Message<textarea name="message" required maxLength={2000} rows={5}/></label>
  <label className="contact-decoy" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
  <button className="button primary" disabled={state==='sending'}>{state==='sending'?'Sending…':'Send message'} <ArrowRight size={16}/></button>
  {state!=='idle'&&state!=='sending'&&<p role="alert" className="auth-warning">{problems[state]}</p>}
  <p className="auth-small">Your details are only used to reply to you. <a href="/privacy/">Privacy details</a></p>
 </form>
}
