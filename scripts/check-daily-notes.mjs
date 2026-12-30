import {readFile,readdir} from 'node:fs/promises'
const dir='src/daily-notes'
const files=(await readdir(dir)).sort()
const errors=[]
const text=v=>typeof v==='string'&&v.trim()!==''
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
if(!files.length) errors.push('there must be at least one note')
for(const file of files){
 const note=JSON.parse(await readFile(dir+'/'+file,'utf8'))
 const fail=message=>errors.push(file+': '+message)
 for(const key of ['topic','title','summary','body']) if(!text(note[key])) fail(key+' must be non-empty text')
 const time=Date.parse(note.date+'T00:00:00Z')
 if(!/^\d{4}-\d{2}-\d{2}$/.test(note.date)||Number.isNaN(time)||new Date(time).toISOString().slice(0,10)!==note.date) fail('date must be a real date written as YYYY-MM-DD')
 else if(note.date>today) fail('date '+note.date+' is after today in IST ('+today+')')
 if(file!==note.date+'.json') fail('the file must be named after its date, as YYYY-MM-DD.json')
 if(!Array.isArray(note.sources)||note.sources.length===0) fail('sources must list at least one source')
 else for(const [i,s] of note.sources.entries()) if(!text(s?.title)||!text(s?.url)||!s.url.startsWith('https://')||!URL.canParse(s.url)) fail('source '+(i+1)+' needs a title and an https:// address')
}
if(errors.length){console.error('The daily notes are not ready to publish:\n- '+errors.join('\n- '));process.exit(1)}
console.log(files.length+' daily notes are valid.')
