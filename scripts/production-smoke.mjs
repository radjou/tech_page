import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined})
const base=process.env.TEST_URL||'http://127.0.0.1:4173'
try{
 const p=await b.newPage({viewport:{width:1024,height:768}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(base);await p.locator('.intro').waitFor();await p.locator('.intro').waitFor({state:'detached',timeout:10000})
 await p.reload();assert.equal(await p.locator('.intro').count(),0)
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 await p.goto(base+'/fieldnotes/rag-from-first-principles/');await p.locator('.shiki').first().waitFor({timeout:20000})
 await p.goto(base+'/fieldnotes/attention-scaling/');await p.locator('.katex').first().waitFor()
 await p.evaluate(()=>localStorage.setItem('fn-lessons',JSON.stringify(['rag:0','rag:1','rag:2'])))
 await p.goto(base+'/learn/rag/');await p.getByRole('button',{name:'Mark done'}).last().click()
 await p.getByText('Path complete. Great work!').waitFor()
 assert.deepEqual(errors,[])
 console.log('Production intro, session persistence, 1024px layout, Shiki, KaTeX and completion celebration passed.')
}finally{await b.close()}
