import {useSyncExternalStore} from 'react'
import {supabase} from './authClient'

// Finished lessons live in this browser first, so marking one always works.
// For a signed-in visitor, changes are also sent to their account and the account's list comes back.
const LIST='fn-lessons'          // finished lesson ids
const PENDING='fn-lessons-pending' // changes the account has not confirmed yet: {id: finished}
const OWNER='fn-lessons-user'    // whose account the list belongs to; absent until the first sync
type Changes=Record<string,boolean>
type Snapshot={done:string[];status:'browser'|'account'|'waiting'}

const valid=(id:unknown):id is string=>typeof id==='string'&&/^[a-z0-9-]{1,80}:[a-z0-9-]{1,80}$/.test(id)
function read(key:string):unknown{try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}}
function write(key:string,value:unknown){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
function remove(...keys:string[]){try{keys.forEach(k=>localStorage.removeItem(k))}catch{}}
function readList(){const v=read(LIST);return Array.isArray(v)?[...new Set(v.filter(valid))]:[]}
function readPending():Changes{const v=read(PENDING);return v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([id,on])=>valid(id)&&typeof on==='boolean')):{}}
const apply=(list:string[],changes:Changes)=>[...list.filter(id=>changes[id]===undefined),...Object.keys(changes).filter(id=>changes[id])]

/** What the prewritten pages show, before this browser's list is read. */
const nothingYet:Snapshot={done:[],status:'browser'}
let snapshot:Snapshot={done:readList(),status:'browser'}
const listeners=new Set<()=>void>()
function publish(next:Partial<Snapshot>){snapshot={...snapshot,...next};listeners.forEach(l=>l())}
if(typeof window!=='undefined')window.addEventListener('storage',e=>{if(e.key===LIST)publish({done:readList()})})

let user:string|null=null
let running:Promise<boolean>|null=null

async function syncOnce(id:string):Promise<boolean>{
  if(!supabase)return false
  const owner=read(OWNER)
  // Someone else's list was left in this browser: never add it to this account.
  if(owner&&owner!==id){remove(LIST,PENDING,OWNER);publish({done:[]})}
  // First sign-in here: lessons finished before signing in join the account.
  const sent:Changes=read(OWNER)===id?readPending():{...Object.fromEntries(readList().map(l=>[l,true])),...readPending()}
  const {data,error}=await supabase.rpc('sync_lesson_progress',{p_changes:sent})
  if(user!==id)return false
  if(error||!Array.isArray(data)){publish({status:'waiting'});return false}
  // Keep anything changed while the request was on its way.
  const left=Object.fromEntries(Object.entries(readPending()).filter(([l,on])=>sent[l]!==on))
  const done=apply(data.filter(valid),left)
  write(LIST,done);write(PENDING,left);write(OWNER,id)
  publish({done,status:'account'})
  return Object.keys(left).length?syncOnce(id):true
}
function sync():Promise<boolean>{
  const id=user
  if(!id)return Promise.resolve(false)
  const next:Promise<boolean>=(running??Promise.resolve(true)).then(()=>user===id?syncOnce(id):false).catch(()=>{publish({status:'waiting'});return false})
  running=next
  void next.finally(()=>{if(running===next)running=null})
  return next
}

/** Called whenever the signed-in account changes. */
export function setProgressUser(id:string|null){
  if(id===user)return
  user=id
  if(id)void sync()
  else publish({status:'browser'})
}
/** Before signing out: once the account has everything, clear this browser for the next person. */
export async function releaseProgress(){
  if(!await sync())return
  remove(LIST,PENDING,OWNER)
  publish({done:[],status:'browser'})
}
export function toggleLesson(id:string){
  const list=readList(),on=!list.includes(id)
  const done=on?[...list,id]:list.filter(x=>x!==id)
  write(LIST,done);write(PENDING,{...readPending(),[id]:on})
  publish({done})
  if(user)void sync()
}
export function useProgress(){
  return useSyncExternalStore(l=>{listeners.add(l);return()=>{listeners.delete(l)}},()=>snapshot,()=>nothingYet)
}
