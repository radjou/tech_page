// Draws the 1200 by 630 picture that LinkedIn, WhatsApp and others show beside a link.
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {Resvg} from '@resvg/resvg-js'
import wawoff from 'wawoff2'
await mkdir('.vite/fonts',{recursive:true})
const font=async name=>{const to='.vite/fonts/'+name+'.ttf';await writeFile(to,Buffer.from(await wawoff.decompress(await readFile('node_modules/@fontsource/lexend/files/'+name+'.woff2'))));return to}
// The second pair holds more signs, such as the rupee sign.
const fontFiles=await Promise.all(['latin-500','latin-700','latin-ext-500','latin-ext-700'].map(f=>font('lexend-'+f+'-normal')))
const inline=async(file,type)=>'data:'+type+';base64,'+(await readFile(file)).toString('base64')
const mascot=await inline('artwork/share-mascot.png','image/png')
const ink='#14161f'
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;')
const draw=svg=>new Resvg(svg,{font:{fontFiles,loadSystemFonts:false,defaultFontFamily:'Lexend'}})
const text=(x,y,size,weight,fill,s)=>`<text x="${x}" y="${y}" font-family="Lexend" font-size="${size}" font-weight="${weight}" fill="${fill}">${escape(s)}</text>`
const widthOf=(s,size)=>draw(`<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="200">${text(0,120,size,700,ink,s)}</svg>`).getBBox()?.width??0
/** The largest size at which the title fits the box, with its line breaks. */
function fit(title,width,maxLines,sizes){
 if(/[^\u0020-\u00ff\u2013-\u2026\u20b9]/.test(title))throw new Error('The link preview font may lack a sign in "'+title+'". Add a plain version to plainTitles in scripts/generate-pages.mjs.')
 for(const size of sizes){
  const lines=['']
  for(const word of title.split(' ')){
   const longer=(lines.at(-1)+' '+word).trim()
   if(widthOf(longer,size)<=width)lines[lines.length-1]=longer
   else lines.push(word)
  }
  if(lines.length<=maxLines&&lines.every(l=>widthOf(l,size)<=width))return {size,lines}
 }
 throw new Error('The link preview title is too long: '+title)
}
const brand=(x,y,fill=ink)=>text(x,y,27,500,fill,'Radjou S · AI Fieldnotes')
const save=(body)=>draw(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${body}</svg>`).render().asPng()
/** `cover` is the HTML of a lesson's card picture. */
export function pictureCard(title,cover){
 const background=cover.match(/background:(#[0-9a-f]{3,8})/i)?.[1],art=cover.match(/<svg[^>]*>(.*)<\/svg>/s)?.[1]
 if(!background||!art)throw new Error('No card picture to use in the link preview of: '+title)
 const {size,lines}=fit(title,1080,2,[52,46,40,36])
 const top=lines.length===1?526:495
 return save(`<rect width="1200" height="630" fill="${background}"/><svg x="155" y="6" width="890" height="430" viewBox="0 0 800 400" font-family="Lexend">${art}</svg><rect y="440" width="1200" height="190" fill="#fffaf0"/><path d="M0 440H1200" stroke="${ink}" stroke-width="4"/>${lines.map((l,i)=>text(60,top+i*size*1.14,size,700,ink,l)).join('')}${brand(60,608,'#4c5148')}`)
}
export function titleCard(title,kicker){
 const {size,lines}=fit(title,690,4,[84,76,68,60,52,46])
 const start=315-(lines.length-1)*size*.57+size*.35
 return save(`<rect width="1200" height="630" fill="#ffc83d"/><circle cx="975" cy="350" r="200" fill="#fffaf0" stroke="${ink}" stroke-width="4"/><image href="${mascot}" x="823" y="52" width="305" height="560"/>${text(70,100,29,500,ink,kicker)}${lines.map((l,i)=>text(66,start+i*size*1.14,size,700,ink,l)).join('')}${brand(70,566)}`)
}
