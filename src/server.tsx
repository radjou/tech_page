import {Writable} from 'node:stream'
import {renderToPipeableStream,renderToStaticMarkup} from 'react-dom/server'
import {App} from './main'
import {AuthGate} from './AuthGate'
import {drawn,fetchParts} from './parts'
import {Cover} from './pictures/Cover'
/** The current page as HTML, complete with its lesson text. scripts/generate-pages.mjs sets `location` first. */
export async function renderPage(){
 // The first pass finds the parts this page needs. The second has them ready.
 await render()
 await fetchParts(drawn)
 return render()
}
function render(){
 return new Promise<string>((resolve,reject)=>{
  let html=''
  const out=new Writable({write(chunk,_encoding,done){html+=chunk;done()},final(done){resolve(html);done()}})
  const stream=renderToPipeableStream(<AuthGate><App/></AuthGate>,{onAllReady(){stream.pipe(out)},onError:reject,onShellError:reject})
 })
}
/** Text and pictures the browser should fetch before it takes this page over. */
export const pageParts=()=>[...drawn].join(' ')
/** A lesson or article picture on its own, for the link preview image. */
export const renderCover=(id:string)=>renderToStaticMarkup(<Cover id={id}/>)
