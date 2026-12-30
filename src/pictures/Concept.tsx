import {lazy,Suspense} from 'react'
import ids from './concept-ids.json'
const Drawing=lazy(()=>import('./Concepts'))
export const hasPicture=(id:string)=>ids.includes(id)
/** The one picture for a concept, for its own page. Shows nothing when the concept has no drawing yet. */
export function Concept({id}:{id:string}){
 return hasPicture(id)?<Suspense fallback={<div className="picture concept-picture picture-waiting"/>}><Drawing id={id}/></Suspense>:null
}
