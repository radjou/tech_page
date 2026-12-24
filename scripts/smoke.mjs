import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined})
const base=process.env.TEST_URL||'http://127.0.0.1:5173'
const errors=[]
try{
 const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(base);await page.getByRole('heading',{name:/Big ideas/}).waitFor()
 await page.screenshot({path:'demo-desktop.png'})
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 await page.goto(base+'/fieldnotes/');await page.getByRole('textbox',{name:'Search fieldnotes'}).fill('RAG')
 assert.equal(await page.locator('.article-card').count(),1)
 await page.locator('.article-card').first().click();await page.getByRole('heading',{name:'RAG from first principles'}).waitFor()
 await page.goto(base+'/learn/rag/');await page.getByRole('link',{name:'Documents and chunks'}).click()
 await page.getByRole('button',{name:'Mark lesson complete'}).click()
 await page.getByRole('button',{name:'Completed · undo'}).waitFor()
 await page.getByRole('link',{name:'Next lesson'}).click()
 await page.getByRole('heading',{name:'Vector retrieval'}).waitFor()
 await page.goto(base+'/playground/');await page.getByRole('button',{name:'How does attention work?'}).click()
 await page.getByRole('heading',{name:'How does attention work?'}).waitFor()
 await page.getByRole('button',{name:'Next step'}).click()
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1,reducedMotion:'reduce'})
 mobile.on('pageerror',e=>errors.push(e.message))
 await mobile.goto(base);await mobile.getByRole('heading',{name:/Big ideas/}).waitFor()
 await mobile.screenshot({path:'demo-mobile.png',fullPage:true})
 assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 await mobile.getByRole('button',{name:'Open menu'}).click();await mobile.getByRole('navigation').getByRole('link',{name:'Roadmaps'}).click()
 await mobile.getByRole('heading',{name:/From fundamentals/}).waitFor()
 assert.deepEqual(errors,[])
 console.log('Desktop and mobile navigation, search, article, lessons, progress and playground passed.')
}finally{await browser.close()}
