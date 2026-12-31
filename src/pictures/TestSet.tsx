import type {ReactNode} from 'react'
import {Box,colour,ink,Lines,Page,Picture,Tab,Text} from './kit'
/** One test: the question, the right answer and the page that holds it. */
export function OneTest({y}:{y:number}){
 return <g><Box x={48} y={y} w={448} h={88} r={44} fill={colour.pink}/><Text x={272} y={y+54} size={29} bold>Can I take a taxi at night?</Text>
  <Box x={48} y={y+112} w={448} h={88} fill={colour.mint}/><Text x={272} y={y+166} size={30} bold>Yes, 10 pm to 6 am</Text>
  <Page x={566} y={y} w={156} h={200} fill={colour.yellow}><Lines x={590} y={y+46} widths={[70,108,108]} gap={20}/><Text x={644} y={y+142} size={30} bold>Page</Text><Text x={644} y={y+180} size={34} bold>18</Text></Page></g>
}
function Kind({x,y,fill,name,ask,children}:{x:number;y:number;fill:string;name:string;ask:string;children:ReactNode}){
 return <g><Box x={x} y={y} w={360} h={266} r={24} fill={fill}/><Text x={x+180} y={y+46} size={30} bold>{name}</Text>{children}<Box x={x+22} y={y+186} w={316} h={60} r={30} fill={colour.pink}/><Text x={x+180} y={y+226} size={27} bold>{ask}</Text></g>
}
const sheet=(x:number,y:number,fill:string,n?:string)=><Page x={x} y={y} w={76} h={96} fill={fill}>{n?<Text x={x+38} y={y+68} size={32} bold>{n}</Text>:<Lines x={x+16} y={y+42} widths={[44,44,28]} gap={14}/>}</Page>
export function TestSetPicture(){
 return <Picture title="What goes in a RAG test set" background="#c6e84f" height={1090} description="One test has three parts: the question “Can I take a taxi at night?”, the right answer “Yes, 10 pm to 6 am” and the right page, 18. A good set mixes four kinds of question: everyday ones, ones that need two pages, ones with awkward wording, and ones that the documents don't answer.">
  <Text x={400} y={88} size={62} bold>RAG Test Set</Text>
  <rect x="28" y="152" width="744" height="282" rx="24" fill="#a5c92c" stroke={ink} strokeWidth="3"/><Tab x={400} y={128} w={210}>One test</Tab>
  <OneTest y={204}/>
  <Tab x={400} y={456} w={330}>Four kinds to mix</Tab>
  <Kind x={28} y={522} fill={colour.paper} name="Everyday" ask="Taxi at night?">{sheet(170,588,colour.yellow,'18')}</Kind>
  <Kind x={412} y={522} fill={colour.sky} name="Needs two pages" ask="Pune or Delhi?">{sheet(484,588,colour.yellow,'7')}<Text x={592} y={650} size={46} bold>+</Text>{sheet(624,588,colour.yellow,'9')}</Kind>
  <Kind x={28} y={804} fill={colour.orange} name="Awkward wording" ask="cab aftr 10 ok??"><path d="M76 922q18 -34 36 0t36 0t36 0t36 0" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round"/><path d="M232 922h28m-10 -11l12 11l-12 11" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>{sheet(286,870,colour.yellow,'18')}</Kind>
  <Kind x={412} y={804} fill={colour.violet} name="No answer" ask="Dog at work?"><rect x="554" y="870" width="76" height="96" rx="8" fill="none" stroke={ink} strokeWidth="4" strokeDasharray="11 9"/><Text x={592} y={936} size={50} bold>?</Text></Kind>
 </Picture>
}
