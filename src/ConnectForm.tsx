import {useRef,useState,type FormEvent} from 'react'
import {ArrowRight} from 'lucide-react'
import {contactConfigured,contactTopics,sendContactMessage,type ContactResult} from './contact'
import {linkedIn} from './aboutDetails'

type Field='name'|'email'|'message'
const check:Record<Field,(v:string)=>string>={
 name:v=>v?'':'Please add your name.',
 email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'':'Please check the email address.',
 message:v=>v?'':'Please write a message.'
}
/** The message form inside the About design. It stays hidden until messages can be stored. */
export function ConnectForm(){
 const [state,setState]=useState<'idle'|'sending'|ContactResult>('idle'),[errors,setErrors]=useState<Partial<Record<Field,string>>>({})
 const form=useRef<HTMLFormElement>(null)
 if(!contactConfigured)return null
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault()
  const data=new FormData(e.currentTarget),get=(k:string)=>String(data.get(k)??'').trim()
  const wrong=(Object.keys(check) as Field[]).filter(k=>check[k](get(k)))
  setErrors(Object.fromEntries(wrong.map(k=>[k,check[k](get(k))])))
  if(wrong.length){form.current?.querySelector<HTMLElement>(`[name=${wrong[0]}]`)?.focus();return}
  setState('sending')
  setState(await sendContactMessage({name:get('name'),email:get('email'),topic:get('topic'),message:get('message'),website:get('website')}))
 }
 if(state==='sent')return <div className="ab-form ab-sent" role="status"><h2>Thank you!</h2><p>Your message has reached me.</p><button className="button primary" onClick={()=>setState('idle')}>Send another message</button></div>
 const field=(k:Field)=>({name:k,'aria-invalid':Boolean(errors[k]),'aria-describedby':errors[k]?'ab-'+k+'-error':undefined})
 const error=(k:Field)=>errors[k]&&<span className="ab-error" id={'ab-'+k+'-error'}>{errors[k]}</span>
 return <form className="ab-form" ref={form} onSubmit={submit} noValidate>
  <label>Your name<input {...field('name')} maxLength={100} autoComplete="name"/>{error('name')}</label>
  <label>Email<input {...field('email')} type="email" maxLength={254} autoComplete="email"/>{error('email')}</label>
  <label className="ab-full">What is it about?<select name="topic">{contactTopics.map(t=><option key={t}>{t}</option>)}</select></label>
  <label className="ab-full">Message<textarea {...field('message')} rows={5} maxLength={2000}/>{error('message')}</label>
  <label className="ab-decoy" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
  <button className="button primary" disabled={state==='sending'}>{state==='sending'?'Sending…':'Send message'} <ArrowRight size={16}/></button>
  <p className="ab-result" role="alert">{state==='busy'?<>Too many messages have arrived just now. Try again later, or <a href={linkedIn} target="_blank" rel="noreferrer">write to me on LinkedIn</a>.</>:(state==='failed'||state==='invalid')&&<>That didn’t send. Your message is still here. Try again, or <a href={linkedIn} target="_blank" rel="noreferrer">write to me on LinkedIn</a>.</>}</p>
  <p className="ab-full ab-small">Your details are only used to reply to you. <a href="/privacy/">Privacy</a></p>
 </form>
}
