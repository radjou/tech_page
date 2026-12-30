import {lazy,Suspense,type ComponentType,type ReactNode} from 'react'
type Load<P>=()=>Promise<{default:ComponentType<P>}>
const loaders=new Map<string,()=>Promise<unknown>>()
/** The names of the parts this page has drawn. The build writes them into the page. */
export const drawn=new Set<string>()
/** Like React's lazy() inside a Suspense, for text and pictures that the build writes into the page. The browser fetches them before it takes over, so they never disappear and come back. */
export function part<P extends object>(name:string,load:Load<P>,fallback:ReactNode):ComponentType<P>{
 let Ready:ComponentType<P>|undefined
 const fetch:Load<P>=()=>load().then(m=>{Ready=m.default;return m})
 const Waiting=lazy(fetch) as unknown as ComponentType<P>
 loaders.set(name,fetch)
 return function Part(props:P){
  if(import.meta.env.SSR)drawn.add(name)
  return Ready?<Ready {...props}/>:<Suspense fallback={fallback}><Waiting {...props}/></Suspense>
 }
}
export const fetchParts=(names:Iterable<string>)=>Promise.all([...names].map(n=>loaders.get(n)?.()))
