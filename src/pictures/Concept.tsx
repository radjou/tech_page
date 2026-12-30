import {part} from '../parts'
import ids from './concept-ids.json'
const Drawing=part('concepts',()=>import('./Concepts'),<div className="picture concept-picture picture-waiting"/>)
export const hasPicture=(id:string)=>ids.includes(id)
/** The one picture for a concept, for its own page. Shows nothing when the concept has no drawing yet. */
export function Concept({id}:{id:string}){
 return hasPicture(id)?<Drawing id={id}/>:null
}
