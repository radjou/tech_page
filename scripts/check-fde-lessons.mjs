import {readFile,readdir,stat} from 'node:fs/promises'
const file='src/fde-lessons.json'
const lessons=JSON.parse(await readFile(file,'utf8'))
const errors=[]
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
const slugs=new Set()
for(const [i,l] of lessons.entries()){
 const name='lesson '+(i+1)
 for(const key of ['slug','title','summary','topic']) if(typeof l[key]!=='string'||!l[key].trim()) errors.push(name+': '+key+' must be non-empty text')
 if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(l.slug)) errors.push(name+': slug may use only lowercase letters, numbers and hyphens')
 if(slugs.has(l.slug)) errors.push(name+': slug '+l.slug+' is used twice')
 slugs.add(l.slug)
 if(!Number.isInteger(l.minutes)||l.minutes<1) errors.push(name+': minutes must be a whole number')
 const time=Date.parse(l.date+'T00:00:00Z')
 if(!/^\d{4}-\d{2}-\d{2}$/.test(l.date)||Number.isNaN(time)||new Date(time).toISOString().slice(0,10)!==l.date) errors.push(name+': date must be a real date written as YYYY-MM-DD')
 else if(l.date>today) errors.push(name+': date '+l.date+' is after today in IST ('+today+')')
}
const files=new Set((await readdir('src/fde')).map(f=>f.replace(/\.mdx$/,'')))
for(const slug of slugs) if(!files.has(slug)) errors.push('src/fde/'+slug+'.mdx is missing')
for(const f of files) if(!slugs.has(f)) errors.push('src/fde/'+f+' is not listed in '+file+'. Keep unpublished lessons out of this public repository.')
for(const slug of slugs) if(files.has(slug)){
 const [,sources='']=(await readFile('src/fde/'+slug+'.mdx','utf8')).split('\n## Sources\n')
 if(!sources.includes('](https://')) errors.push(slug+' needs a Sources section with at least one https:// link')
}
const covers=await readFile('src/pictures/Cover.tsx','utf8')
for(const slug of slugs) if(!covers.includes("'"+slug+"':[")) errors.push(slug+' needs a card picture in src/pictures/Cover.tsx')
const media=new Set(await readdir('public/lessons').catch(()=>[])),wanted=new Set()
for(const l of lessons) if(l.video){
 if(!Number.isInteger(l.video.seconds)||l.video.seconds<1) errors.push(l.slug+': video seconds must be a whole number')
 if('voice' in l.video&&typeof l.video.voice!=='boolean') errors.push(l.slug+': video voice must be true or false')
 if(!Array.isArray(l.video.text)||!l.video.text.length||l.video.text.some(p=>typeof p!=='string'||!p.trim())) errors.push(l.slug+': video text must describe the video in words')
 for(const f of [l.slug+'.mp4',l.slug+'.jpg']){
  wanted.add(f)
  if(!media.has(f)) errors.push('public/lessons/'+f+' is missing')
  else if((await stat('public/lessons/'+f)).size>3*1024*1024) errors.push('public/lessons/'+f+' is larger than 3 MB')
 }
}
for(const f of media) if(!wanted.has(f)) errors.push('public/lessons/'+f+' does not belong to a published lesson. Keep unpublished videos out of this public repository.')
// The question panel beside the text on wide screens. A lesson without questions simply has no quiz.
const quizzes=JSON.parse(await readFile('src/quizzes.json','utf8'))
const articles=await readFile('src/data.ts','utf8')
for(const [slug,questions] of Object.entries(quizzes)){
 if(!slugs.has(slug)&&!articles.includes("slug:'"+slug+"'")) errors.push('src/quizzes.json: '+slug+' is not a published lesson or article')
 for(const [i,q] of questions.entries()){
  const name='src/quizzes.json: '+slug+' question '+(i+1)
  if([q.question,q.why].some(t=>typeof t!=='string'||!t.trim())) errors.push(name+' needs a question and a why')
  if(!Array.isArray(q.options)||q.options.length!==3||new Set(q.options).size!==3) errors.push(name+' needs three different options')
  if(![0,1,2].includes(q.answer)) errors.push(name+': answer must be 0, 1 or 2')
 }
}
if(errors.length){console.error('The lessons are not ready to publish:\n- '+errors.join('\n- '));process.exit(1)}
console.log(lessons.length+' published lessons are valid.')
