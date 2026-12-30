import {createClient} from '@supabase/supabase-js'

const url=import.meta.env.VITE_SUPABASE_URL?.trim()
const key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
export const supabase=url&&key?createClient(url,key,{
  auth:{flowType:'pkce',detectSessionInUrl:false,persistSession:true,autoRefreshToken:true}
}):null

export function safeNext(value:string|null){
  if(!value||!value.startsWith('/')||value.startsWith('//')||value.includes('\\'))return '/'
  try{
    const target=new URL(value,window.location.origin)
    if(target.origin!==window.location.origin||target.pathname.startsWith('/auth/')||target.pathname==='/welcome/')return '/'
    return target.pathname
  }catch{return '/'}
}
export function sessionId(){
  try{
    let id=sessionStorage.getItem('fn-analytics-session')
    if(!id){id=crypto.randomUUID();sessionStorage.setItem('fn-analytics-session',id)}
    return id
  }catch{return null}
}
export async function recordEvent(kind:'sign_in'|'page_view',path:string){
  const id=sessionId()
  if(!supabase||!id)return
  const clean=path.split(/[?#]/)[0].slice(0,240)
  const {error}=await supabase.rpc('record_site_event',{p_kind:kind,p_path:clean,p_session:id})
  if(error)console.warn('Analytics event could not be recorded.')
}
/** Adds one to today's anonymous totals. Nothing that identifies the visitor is sent or stored. */
export async function recordVisit(path:string){
  if(!supabase||navigator.webdriver||/bot|crawl|spider/i.test(navigator.userAgent))return
  let first=false
  try{
    first=!sessionStorage.getItem('fn-visited')
    if(first)sessionStorage.setItem('fn-visited','1')
  }catch{}
  const {error}=await supabase.rpc('record_visit',{p_path:path.slice(0,240),p_new_visit:first})
  if(error)console.warn('Visit could not be counted.')
}
