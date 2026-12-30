import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises'
import ts from 'typescript'
const source=await readFile('src/data.ts','utf8')
const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020}}).outputText
const {paths,articles,projects}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'))
const fdeLessons=JSON.parse(await readFile('src/fde-lessons.json','utf8'))
const html=await readFile('dist/index.html','utf8')
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const routes=[['/learn/','Learning paths','Explore structured AI learning paths.'],['/roadmap/','AI learning roadmap','From fundamentals to production AI systems.'],['/projects/','Project laboratory','Explore proposed AI engineering projects.'],['/fieldnotes/','Fieldnotes library','Browse concise AI engineering articles.'],['/daily/','Daily fieldnotes','The last 30 days of daily fieldnotes: one AI idea a day, explained simply, with its source.'],['/research/','Recent AI research','New AI research in plain words: what was tested, what was found and why it matters.'],['/about/','About AI Fieldnotes','Learn about AI Fieldnotes by Radjou S.'],['/playground/','AI playground','Explore guided AI demonstrations.'],...paths.map(p=>['/learn/'+p.slug+'/',p.title,p.description]),...projects.map(p=>['/projects/'+p.slug+'/',p.title,p.description]),...articles.map(a=>['/fieldnotes/'+a.slug+'/',a.title,a.description])]
routes.push(['/welcome/','Sign in','Sign in to AI Fieldnotes.'],['/auth/callback/','Completing sign-in','Complete your sign-in.'],['/account/','Account settings','Manage your account preferences.'],['/privacy/','Privacy','Learn how sign-in and optional analytics use your data.'])
const hidden=[['/insights/','Site insights','For the site owner.']]
for(const p of paths) for(const [i,t] of p.topics.entries()) routes.push(['/learn/'+p.slug+'/lesson-'+(i+1)+'/',t,p.description])
for(const l of fdeLessons) routes.push(['/learn/fde/'+l.slug+'/',l.title,l.summary])
for(const [route,title,description] of [...routes,...hidden]){
 const url='https://radjou.in'+route
 const isArticle=route.startsWith('/fieldnotes/')&&route!='/fieldnotes/'
 const ld=isArticle?'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'TechArticle',headline:title,description,url,author:{'@type':'Person',name:'Radjou S'}}).replaceAll('<','\\u003c')+'</script>':''
 const page=html.replace(/<title>.*?<\/title>/s,'<title>'+escape(title)+' | AI Fieldnotes</title>').replace(/(<meta name="description" content=")[^"]*("\/>)/,'$1'+escape(description)+'$2').replace(/(<link rel="canonical" href=")[^"]*("\/>)/,'$1'+url+'$2').replace(/(<meta property="og:title" content=")[^"]*("\/>)/,'$1'+escape(title)+'$2').replace(/(<meta property="og:description" content=")[^"]*("\/>)/,'$1'+escape(description)+'$2').replace(/(<meta property="og:url" content=")[^"]*("\/>)/,'$1'+url+'$2').replace('</head>', '<meta property="og:image" content="https://radjou.in/mascot.png"/>'+(hidden.some(h=>h[0]===route)?'<meta name="robots" content="noindex"/>':'')+ld+'</head>')
 const dir='dist'+route;await mkdir(dir,{recursive:true});await writeFile(dir+'index.html',page)
}
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/',...routes.map(r=>r[0])].map(r=>'<url><loc>https://radjou.in'+r+'</loc></url>').join('')+'</urlset>')
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: https://radjou.in/sitemap.xml\n')
await writeFile('dist/.nojekyll','')
await writeFile('dist/rag-first-principles.html','<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/fieldnotes/rag-from-first-principles/"><a href="/fieldnotes/rag-from-first-principles/">Read RAG from first principles</a>')
for(const n of [1,2,3,4]){const dir='dist/learn/fde/lesson-'+n;await mkdir(dir,{recursive:true});await writeFile(dir+'/index.html','<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/learn/fde/"><a href="/learn/fde/">Forward Deployed Engineering lessons</a>')}
await writeFile('dist/profile.html','<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/about/"><a href="/about/">About Radjou S</a>')
