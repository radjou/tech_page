// Turns the built app into one finished HTML file per page: its text, title, description, link preview and search details.
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import ts from 'typescript'
import {pictureCard,titleCard} from './share-images.mjs'
const load=async file=>import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(await readFile(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020}}).outputText).toString('base64'))
const {paths,articles,projects}=await load('src/data.ts'),{lessonNotes}=await load('src/lessons.ts'),{linkedIn,topmate}=await load('src/aboutDetails.ts')
const fdeLessons=JSON.parse(await readFile('src/fde-lessons.json','utf8'))
const template=await readFile('dist/index.html','utf8')
const site='https://radjou.in'
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const person={'@type':'Person','@id':site+'/#radjou',name:'Radjou S',url:site+'/about/',sameAs:[linkedIn,topmate]}
const website={'@type':'WebSite','@id':site+'/#website',name:'AI Fieldnotes',alternateName:['AI Fieldnotes by Radjou S','radjou.in'],url:site+'/',publisher:{'@id':person['@id']}}
// Titles with signs that the link preview's font doesn't have.
const plainTitles={'attention-scaling':'Why attention scales down its scores'}
const newest=fdeLessons.map(l=>l.date).sort().at(-1)

// kind: page (default), article, or private (kept out of search and the sitemap)
const pages=[
 {route:'/',card:['Big ideas. Simple explanations.','Learn AI, one idea at a time'],updated:newest},
 {route:'/learn/',title:'AI learning paths and lessons',description:'Free AI lessons and learning paths: Python, machine learning, LLMs, RAG, agents and system design, explained in plain words.',updated:newest},
 {route:'/roadmap/',title:'AI learning roadmap',description:'An order to learn AI in, from Python and maths to language models and production systems.'},
 {route:'/projects/',title:'AI project ideas',description:'Proposed AI engineering projects with an architecture, a stack and the steps to build each one.'},
 {route:'/fieldnotes/',title:'AI fieldnotes library',description:'Short articles on RAG, attention and AI engineering, with diagrams and worked examples.'},
 {route:'/daily/',title:'Daily AI fieldnotes',description:'The last 30 days of daily fieldnotes: one AI idea a day, explained simply, with its source.'},
 {route:'/research/',title:'Recent AI research, in plain words',description:'New AI research in plain words: what was tested, what was found and why it matters.'},
 {route:'/about/',title:'Radjou S: about the writer',description:'Radjou S writes AI Fieldnotes, short lessons on AI, machine learning and engineering. Work experience, skills, sessions and contact.',card:['Hi, I’m Radjou.','About'],kind:'profile'},
 {route:'/playground/',title:'AI playground',description:'Step through guided demonstrations of RAG, vector databases, attention, agents and tool use.'},
 ...paths.map(p=>({route:'/learn/'+p.slug+'/',title:p.title+': learning path',description:p.description,card:[p.title,'Learning path'],up:[['Learn','/learn/']],...p.slug==='fde'&&{updated:newest}})),
 ...projects.map(p=>({route:'/projects/'+p.slug+'/',title:p.title+': AI project plan',description:p.description,card:[p.title,'Project plan'],up:[['Projects','/projects/']]})),
 ...articles.map(a=>({route:'/fieldnotes/'+a.slug+'/',title:a.title,description:a.description,cover:a.slug,kind:'article',date:a.date,up:[['Fieldnotes','/fieldnotes/']]})),
 ...paths.flatMap(p=>p.topics.map((t,i)=>({route:'/learn/'+p.slug+'/lesson-'+(i+1)+'/',title:t+' · '+p.title,description:lessonNotes[p.slug]?.[i]??p.description,card:[t,p.title],up:[['Learn','/learn/'],[p.title,'/learn/'+p.slug+'/']]}))),
 ...fdeLessons.map(l=>({route:'/learn/fde/'+l.slug+'/',title:l.title,description:l.summary,cover:l.slug,kind:'article',date:l.date,up:[['Learn','/learn/'],[paths.find(p=>p.slug==='fde').title,'/learn/fde/']]})),
 {route:'/privacy/',title:'Privacy',description:'How sign-in, messages and optional analytics use your data.'},
 {route:'/welcome/',title:'Sign in',description:'Sign in to AI Fieldnotes.',kind:'private'},
 {route:'/auth/callback/',title:'Completing sign-in',description:'Complete your sign-in.',kind:'private'},
 {route:'/account/',title:'Account settings',description:'Manage your account preferences.',kind:'private'},
 {route:'/insights/',title:'Site insights',description:'For the site owner.',kind:'private'}
]

function details(page,url,image){
 if(page.kind==='private')return ''
 const crumbs=page.up&&{'@type':'BreadcrumbList',itemListElement:[...page.up.map(([name,at])=>({name,item:site+at})),{name:page.card?.[0]??page.title,item:url}].map((c,i)=>({'@type':'ListItem',position:i+1,...c}))}
 const main=page.route==='/'?website
  :page.kind==='profile'?{'@type':'ProfilePage',url,mainEntity:{'@id':person['@id']}}
  :page.kind==='article'&&{'@type':'TechArticle',headline:page.title,description:page.description,url,image,inLanguage:'en',author:{'@id':person['@id']},isPartOf:{'@id':website['@id']},...page.date&&{datePublished:page.date}}
 const graph=[main,crumbs].filter(Boolean)
 if(!graph.length)return ''
 return '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':[...graph,...main?[person]:[],...page.kind==='article'?[website]:[]]}).replaceAll('<','\\u003c')+'</script>'
}
const set=(html,pattern,value)=>{if(!pattern.test(html))throw new Error('index.html has no '+pattern);return html.replace(pattern,(_all,before,after)=>before+value+(after??''))}
const server=pathToFileURL(resolve('.vite/ssr/server.js')).href
await mkdir('dist/share',{recursive:true})
for(const page of pages){
 const {route,kind}=page,url=site+route
 // Each page gets a fresh copy of the app, because it reads the address once, when it starts.
 globalThis.location=new URL(url)
 const app=await import(server+'?page='+encodeURIComponent(route))
 // Sign-in and the owner's page depend on the visitor, so they stay empty until the browser fills them.
 const body=kind==='private'?'':await app.renderPage()
 if(kind!=='private'&&(!/<h1[ >]/.test(body)||/Page not found|esson not found|Loading (chapter|lesson)…/.test(body)))throw new Error('The text of '+route+' is missing from its page.')
 let html=template
 if(route!=='/'){
  html=set(html,/(<title>).*?(<\/title>)/s,escape(page.title)+' | AI Fieldnotes')
  html=set(html,/(<meta name="description" content=")[^"]*("\/>)/,escape(page.description))
  html=set(html,/(<link rel="canonical" href=")[^"]*("\/>)/,url)
  html=set(html,/(<meta property="og:title" content=")[^"]*("\/>)/,escape(page.title))
  html=set(html,/(<meta property="og:description" content=")[^"]*("\/>)/,escape(page.description))
  html=set(html,/(<meta property="og:url" content=")[^"]*("\/>)/,url)
 }
 let head=''
 if(kind==='private')head='<meta name="robots" content="noindex"/>'
 else{
  const name=(route.replaceAll('/','-').slice(1,-1)||'home')+'.png',image=site+'/share/'+name
  const [cardTitle,kicker]=page.card??[page.title,'AI Fieldnotes']
  await writeFile('dist/share/'+name,page.cover?pictureCard(plainTitles[page.cover]??page.title,app.renderCover(page.cover)):titleCard(cardTitle,kicker))
  head=`<meta property="og:type" content="${kind==='article'?'article':kind==='profile'?'profile':'website'}"/><meta property="og:site_name" content="AI Fieldnotes"/><meta property="og:image" content="${image}"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta property="og:image:alt" content="${escape(cardTitle)}"/><meta name="twitter:card" content="summary_large_image"/><meta name="author" content="Radjou S"/>`+(page.date?`<meta property="article:published_time" content="${page.date}"/>`:'')+details(page,url,image)
 }
 html=set(html,/()(<\/head>)/,head)
 const parts=body&&app.pageParts()
 html=set(html,/<div id="root"()><\/div>/,`<div id="root"${parts?` data-parts="${escape(parts)}"`:''}>${body}</div>`)
 await mkdir('dist'+route,{recursive:true});await writeFile('dist'+route+'index.html',html)
}
const listed=pages.filter(p=>p.kind!=='private')
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+listed.map(p=>`<url><loc>${site+p.route}</loc>${p.date||p.updated?`<lastmod>${p.date??p.updated}</lastmod>`:''}</url>`).join('\n')+'\n</urlset>\n')
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: https://radjou.in/sitemap.xml\n')
await writeFile('dist/.nojekyll','')
const moved=(to,label)=>`<!doctype html><meta charset="utf-8"><link rel="canonical" href="${site+to}"><meta http-equiv="refresh" content="0;url=${to}"><a href="${to}">${label}</a>`
await writeFile('dist/rag-first-principles.html',moved('/fieldnotes/rag-from-first-principles/','Read RAG from first principles'))
for(const n of [1,2,3,4]){const dir='dist/learn/fde/lesson-'+n;await mkdir(dir,{recursive:true});await writeFile(dir+'/index.html',moved('/learn/fde/','Forward Deployed Engineering lessons'))}
await writeFile('dist/profile.html',moved('/about/','About Radjou S'))
console.log(`Wrote ${pages.length} pages with their text, ${listed.length} of them in the sitemap.`)
// The sign-in library keeps a timer running.
process.exit(0)
