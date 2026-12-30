import {createContext,useContext,useEffect,useState,type ReactNode} from 'react'
import type {Session} from '@supabase/supabase-js'
import {ArrowRight,LogOut} from 'lucide-react'
import {supabase,safeNext,recordEvent,recordVisit} from './authClient'
import {releaseProgress,setProgressUser} from './progress'
import './auth.css'
import {Mascot} from './Mascot'

const AuthContext=createContext<{session:Session|null;ready:boolean}>({session:null,ready:false})
const uncounted=['/auth/callback/','/welcome/','/account/','/insights/']
const currentPath=window.location.pathname.replace(/\/+$/,'')+'/'

function Welcome(){
 const [consent,setConsent]=useState(false)
 const [busy,setBusy]=useState(false)
 const [error,setError]=useState('')
 async function signIn(){
  if(!supabase)return
  setBusy(true);setError('')
  try{
   const next=currentPath==='/welcome/'?safeNext(new URLSearchParams(location.search).get('next')):safeNext(location.pathname)
   sessionStorage.setItem('fn-auth-next',next)
   sessionStorage.setItem('fn-auth-consent',String(consent))
   const {error}=await supabase.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/auth/callback/'}})
   if(error)throw error
  }catch{setError('Google sign-in could not start. Please try again.');setBusy(false)}
 }
 return <main className="auth-screen"><div className="auth-card">
  <div className="auth-brand-row"><a className="logo" href="/" aria-label="AI Fieldnotes home"><img src="/brand/primary.svg" alt=""/><span><strong>Radjou S</strong><small>AI · FIELDNOTES</small></span></a><Mascot emotion="waving" className="auth-mascot"/></div>
  <div className="eyebrow"><span className="status-dot"/> LEARNING STUDIO</div>
  <h1>Welcome to Fieldnotes.</h1>
  <p>Create a free account with Google to keep your lesson progress on all your devices. Every lesson and note stays open to read without one.</p>
  <button className="button primary google-button" disabled={!supabase||busy} onClick={signIn}><span className="google-g" aria-hidden="true">G</span>{busy?'Connecting…':'Continue with Google'} <ArrowRight size={17}/></button>
  {!supabase&&<p className="auth-warning">Google sign-in is not configured in this environment.</p>}
  <label className="consent-label"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>Allow usage analytics to help improve this site. This records signed-in page visits and sessions.</span></label>
  <p className="auth-small">Google and Supabase process your sign-in information. Analytics is optional. <a href="/privacy/">Privacy details</a></p>
  {error&&<p role="alert" className="auth-warning">{error}</p>}
  <a className="text-link" href="/learn/">Keep reading without an account <ArrowRight size={16}/></a>
 </div></main>
}

function Callback(){
 const [error,setError]=useState('')
 useEffect(()=>{
  async function finish(){
   if(!supabase){setError('Sign-in is not configured.');return}
   const code=new URLSearchParams(location.search).get('code')
   if(!code){setError('Sign-in was cancelled or the callback is invalid.');return}
   const {error}=await supabase.auth.exchangeCodeForSession(code)
   if(error){setError('Sign-in could not be completed. Please try again.');return}
   let next='/',consent=false
   try{
    next=safeNext(sessionStorage.getItem('fn-auth-next'))
    consent=sessionStorage.getItem('fn-auth-consent')==='true'
    sessionStorage.removeItem('fn-auth-next');sessionStorage.removeItem('fn-auth-consent')
   }catch{}
   const {error:consentError}=await supabase.rpc('set_analytics_consent',{p_consent:consent})
   if(!consentError&&consent)await recordEvent('sign_in',next)
   history.replaceState(null,'','/auth/callback/')
   location.replace(next)
  }
  void finish().catch(()=>setError('Sign-in could not be completed. Please try again.'))
 },[])
 return <main className="auth-screen"><div className="auth-card"><h1>{error?'Sign-in needs attention':'Completing sign-in…'}</h1>{error?<><p role="alert">{error}</p><a className="button primary" href="/welcome/">Try again</a></>:<img className="intro-wave" src="/brand/loader-wave.svg" alt="Loading"/>}</div></main>
}

export function AuthGate({children}:{children:ReactNode}){
 const [session,setSession]=useState<Session|null>(null)
 const [ready,setReady]=useState(!supabase)
 useEffect(()=>{if(!uncounted.includes(currentPath))void recordVisit(currentPath).catch(()=>{})},[])
 useEffect(()=>{
  if(!supabase)return
  let live=true
  supabase.auth.getSession().then(({data})=>{if(live){setSession(data.session);setReady(true)}}).catch(()=>{if(live)setReady(true)})
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>{if(live){setSession(s);setReady(true)}})
  return()=>{live=false;subscription.unsubscribe()}
 },[])
 useEffect(()=>{if(ready)setProgressUser(session?.user.id??null)},[ready,session?.user.id])
 useEffect(()=>{
  if(ready&&session&&supabase&&currentPath!=='/auth/callback/'&&currentPath!=='/welcome/'){
   void (async()=>{
    try{
     const {data,error}=await supabase!.rpc('get_analytics_consent')
     if(!error&&data===true)await recordEvent('page_view',location.pathname)
    }catch{}
   })()
  }
 },[ready,session?.user.id])
 if(currentPath==='/auth/callback/')return <Callback/>
 if(currentPath==='/welcome/')return session?<main className="auth-screen"><a className="button primary" href={safeNext(new URLSearchParams(location.search).get('next'))}>Continue to Fieldnotes <ArrowRight size={16}/></a></main>:<Welcome/>
 return <AuthContext.Provider value={{session,ready}}>{children}</AuthContext.Provider>
}

export const useAuth=()=>useContext(AuthContext)
/** Header and footer link. Shows nothing until sign-in is configured and the session is known. */
export function AccountLink({className}:{className?:string}){
 const {session,ready}=useAuth()
 if(!supabase||!ready)return null
 return session?<a className={className} href="/account/">Account</a>:<a className={className} href={'/welcome/?next='+encodeURIComponent(currentPath)}>Sign in</a>
}

export function AccountPanel(){
 const {session}=useContext(AuthContext)
 const [consent,setConsent]=useState<boolean|null>(null)
 const [message,setMessage]=useState('')
 const [busy,setBusy]=useState(false)
 useEffect(()=>{
  if(!supabase||!session)return
  supabase.rpc('get_analytics_consent').then(({data,error})=>{if(error)setMessage('Could not load your preference.');else setConsent(Boolean(data))})
 },[session?.user.id])
 async function change(value:boolean){
  if(!supabase)return
  setBusy(true)
  const {error}=await supabase.rpc('set_analytics_consent',{p_consent:value,p_delete_events:!value})
  if(error)setMessage('Could not save your preference.')
  else{setConsent(value);setMessage(value?'Analytics enabled.':'Analytics disabled and your recorded events deleted.')}
  setBusy(false)
 }
 async function signOut(){
  if(!supabase)return
  await releaseProgress()
  const {error}=await supabase.auth.signOut({scope:'local'})
  if(error){setMessage('Could not sign out. Please try again.');return}
  try{sessionStorage.removeItem('fn-analytics-session')}catch{}
  location.replace('/')
 }
 return <section className="section shell inner"><div className="eyebrow"><span className="status-dot"/> YOUR ACCOUNT</div><h1 className="page-title">Account settings.</h1>
  <div className="side-panel"><p>{session?.user.email||'Sign in to manage your account.'}</p>{!session&&supabase&&<a className="button primary" href="/welcome/?next=/account/">Sign in <ArrowRight size={16}/></a>}
  {session&&<><label className="consent-label"><input type="checkbox" checked={consent===true} disabled={busy||consent===null} onChange={e=>void change(e.target.checked)}/><span>Allow usage analytics</span></label>
  <p>Turning analytics off deletes your recorded events.</p><p>Finished lessons are saved to your account. Signing out clears them from this browser only.</p><button className="button secondary" onClick={()=>void signOut()}><LogOut size={16}/> Sign out</button></>}
  {message&&<p role="status">{message}</p>}<a className="text-link" href="/privacy/">Privacy details</a></div></section>
}

export function Privacy(){
 return <section className="section shell inner"><div className="eyebrow"><span className="status-dot"/> PRIVACY</div><h1 className="page-title">Your data.</h1>
 <article className="prose"><h2>Visit counts</h2><p>The site counts how many times each page is opened each day. These are totals only: no cookie, account, IP address or browser details are kept with them.</p>
 <h2>Messages</h2><p>When you use the Let’s Connect form, your name, email address, topic and message are stored with Supabase and emailed to Radjou through Resend. They are used only to reply to you.</p>
 <h2>Sign-in</h2><p>You can read everything without signing in. If you do sign in, Google and Supabase process your account information to authenticate you. Supabase stores your user identity and sign-in information.</p>
 <h2>Lesson progress</h2><p>Without an account, the lessons you mark as finished are kept only in your browser. When you sign in, they are saved to your account with the time of each change, so they appear on your other devices. They are used only to show your progress.</p>
 <h2>Optional usage analytics</h2><p>If you sign in and consent, this site records your account identifier, page paths, session identifier, event type and time. URL query strings and fragments are excluded. These records help the site owner understand signed-in traffic.</p>
 <h2>Your choices</h2><p>Analytics is optional. In Account settings you can turn it off and delete your recorded events. Contact the site owner through the LinkedIn link on the About page to have your account or your messages deleted.</p>
 <a className="text-link" href="/account/">Account settings <ArrowRight size={16}/></a></article></section>
}
