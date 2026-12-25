import {useEffect,useState} from 'react'
export function Code({code,label='PYTHON · EXAMPLE'}:{code:string;label?:string}){
 const [html,setHtml]=useState('')
 useEffect(()=>{let live=true; import('./highlight').then(({highlight})=>highlight(code)).then(h=>{if(live)setHtml(h)}).catch(()=>{});return ()=>{live=false}},[code])
 return <div className="code-block"><div className="code-label">{label}</div>{html?<div dangerouslySetInnerHTML={{__html:html}}/>:<pre>{code}</pre>}</div>
}
