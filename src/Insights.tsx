import {useEffect,useState} from 'react'
import {ResponsiveContainer,BarChart,Bar,XAxis,YAxis,Tooltip} from 'recharts'
import {supabase} from './authClient'
import {AccountLink,useAuth} from './AuthGate'

type Report={
 accounts:number;new_accounts_30d:number;active_accounts_30d:number;visits_30d:number;views_30d:number
 days:{day:string;visits:number;views:number}[]
 pages:{path:string;views:number}[]
 messages:{id:string;name:string;email:string;topic:string;message:string;suspected_spam:boolean;created_at:string}[]
}
const when=(iso:string)=>new Date(iso).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'})
const shortDay=(day:string)=>new Date(day+'T00:00:00Z').toLocaleDateString('en-IN',{timeZone:'UTC',day:'numeric',month:'short'})

export default function Insights(){
 const {session,ready}=useAuth()
 const [report,setReport]=useState<Report|null>(null)
 const [error,setError]=useState('')
 useEffect(()=>{
  if(!supabase||!session)return
  supabase.rpc('owner_report').then(({data,error})=>{
   if(error)setError(error.code==='42501'?'This page is only for the site owner.':'The report could not be loaded. Please try again.')
   else setReport(data as Report)
  })
 },[session?.user.id])
 return <section className="section shell inner"><div className="eyebrow"><span className="status-dot"/> SITE INSIGHTS</div><h1 className="page-title">Your visitors.</h1>
  {ready&&!session&&<div className="side-panel"><p>Sign in with the owner’s account to see this page.</p><AccountLink className="button primary"/></div>}
  {error&&<p role="alert">{error}</p>}
  {report&&<>
   <dl className="insight-tiles">{([['People with an account',report.accounts],['New accounts, 30 days',report.new_accounts_30d],['Signed-in readers, 30 days*',report.active_accounts_30d],['Visits, 30 days',report.visits_30d],['Pages opened, 30 days',report.views_30d]] as const).map(([label,n])=><div className="side-panel" key={label}><dt>{label}</dt><dd>{Number(n).toLocaleString('en-IN')}</dd></div>)}</dl>
   <p className="auth-small">*Only people who allowed usage analytics. Visits and pages count everyone, signed in or not. One person can make several visits.</p>
   <div className="insight-block"><h2>Visits each day</h2>
   <div className="chart" role="img" aria-label="Visits each day over the last 30 days"><ResponsiveContainer width="100%" height={220}><BarChart data={report.days}><XAxis dataKey="day" tickFormatter={shortDay} minTickGap={24}/><YAxis allowDecimals={false} width={36}/><Tooltip labelFormatter={d=>shortDay(String(d))}/><Bar dataKey="visits" name="Visits" fill="#287A50" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div></div>
   <div className="insight-block"><h2>Most opened pages</h2>
   {report.pages.length?<ol className="insight-pages">{report.pages.map(p=><li key={p.path}><a href={p.path}>{p.path}</a><span>{p.views}</span></li>)}</ol>:<p>No visits counted yet.</p>}</div>
   <div className="insight-block"><h2>Messages</h2>
   {report.messages.length?report.messages.map(m=><article className="side-panel insight-message" key={m.id}><div className="meta">{when(m.created_at)} · {m.topic}{m.suspected_spam&&' · Possible spam, not emailed'}</div><h3>{m.name}</h3><p>{m.message}</p><a className="text-link" href={'mailto:'+encodeURIComponent(m.email)}>{m.email}</a></article>):<p>No messages yet.</p>}</div>
  </>}
 </section>
}
