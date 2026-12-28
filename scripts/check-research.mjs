import {readFile} from 'node:fs/promises'
const file='src/research.json'
const findings=JSON.parse(await readFile(file,'utf8'))
const errors=[]
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
const isText=v=>typeof v==='string'&&v.trim()!==''
const isTextList=v=>Array.isArray(v)&&v.length>0&&v.every(isText)
const slugs=new Set()
if(!Array.isArray(findings)||!findings.length) errors.push('there must be at least one finding')
else for(const [i,f] of findings.entries()){
 const name='finding '+(i+1)
 for(const key of ['slug','topic','title','summary','matters','caution']) if(!isText(f[key])) errors.push(name+': '+key+' must be non-empty text')
 for(const key of ['tested','found']) if(!isTextList(f[key])) errors.push(name+': '+key+' must be a list of paragraphs')
 if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(f.slug)) errors.push(name+': slug may use only lowercase letters, numbers and hyphens')
 if(slugs.has(f.slug)) errors.push(name+': slug '+f.slug+' is used twice')
 slugs.add(f.slug)
 if(!Array.isArray(f.results)||!f.results.length) errors.push(name+': results must list at least one number from the paper')
 else for(const r of f.results) if(!isText(r.label)||!isText(r.text)||!Number.isFinite(r.value)||!Number.isFinite(r.max)||r.max<=0||r.value<0||r.value>r.max) errors.push(name+': each result needs a label, a text and a value between 0 and max')
 const s=f.source??{}
 for(const key of ['title','authors']) if(!isText(s[key])) errors.push(name+': source '+key+' must be non-empty text')
 if(!/^https:\/\//.test(s.url)) errors.push(name+': source url must start with https://')
 const time=Date.parse(s.date+'T00:00:00Z')
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s.date)||Number.isNaN(time)||new Date(time).toISOString().slice(0,10)!==s.date) errors.push(name+': source date must be a real date written as YYYY-MM-DD')
 else if(s.date>today) errors.push(name+': source date '+s.date+' is after today in IST ('+today+')')
}
if(errors.length){console.error('The research findings are not ready to publish:\n- '+errors.join('\n- '));process.exit(1)}
console.log(findings.length+' research findings are valid.')
