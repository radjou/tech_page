import {readFile} from 'node:fs/promises'
const file='src/daily-note.json'
const note=JSON.parse(await readFile(file,'utf8'))
const errors=[]
const text=v=>typeof v==='string'&&v.trim()!==''
for(const key of ['topic','title','summary','body']) if(!text(note[key])) errors.push(key+' must be non-empty text')
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
const time=Date.parse(note.date+'T00:00:00Z')
if(!/^\d{4}-\d{2}-\d{2}$/.test(note.date)||Number.isNaN(time)||new Date(time).toISOString().slice(0,10)!==note.date) errors.push('date must be a real date written as YYYY-MM-DD')
else if(note.date>today) errors.push('date '+note.date+' is after today in IST ('+today+')')
if(!Array.isArray(note.sources)||note.sources.length===0) errors.push('sources must list at least one source')
else for(const [i,s] of note.sources.entries()) if(!text(s?.title)||!text(s?.url)||!s.url.startsWith('https://')||!URL.canParse(s.url)) errors.push('source '+(i+1)+' needs a title and an https:// address')
if(errors.length){console.error(file+' is not ready to publish:\n- '+errors.join('\n- '));process.exit(1)}
console.log('Daily note for '+note.date+' is valid.')
