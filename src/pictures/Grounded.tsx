import {Arrow,Box,Brain,colour,ink,Lines,Page,Picture,Text} from './kit'
/** A question with a page behind it, and one without. */
export function Lane({y,found}:{y:number;found:boolean}){
 return <g>{found?<Page x={62} y={y} w={150} h={184} fill={colour.paper}><Lines x={84} y={y+40} widths={[66,104]} gap={20}/><rect x="76" y={y+80} width="122" height="42" rx="6" fill={colour.yellow} stroke={ink} strokeWidth="2.5"/><Text x={137} y={y+109} size={25} bold>Taxi rule</Text><Lines x={84} y={y+146} widths={[104,70]} gap={18}/></Page>
   :<g><rect x="62" y={y} width="150" height="184" rx="10" fill="none" stroke={ink} strokeWidth="4" strokeDasharray="12 10"/><Text x={137} y={y+120} size={84} bold>?</Text></g>}
  <Arrow points={[[222,y+92],[276,y+92]]} dashed={!found}/><Box x={286} y={y+22} w={140} h={140} fill={colour.violet}/><Brain x={356} y={y+92} s={1.2}/><Arrow points={[[428,y+92],[476,y+92]]}/>
  <Box x={486} y={y+12} w={258} h={160} fill={found?colour.mint:colour.orange}/>{found?<><Text x={615} y={y+58} size={30} bold>Yes, 10 pm</Text><Text x={615} y={y+96} size={30} bold>to 6 am</Text><rect x="546" y={y+112} width="138" height="44" rx="8" fill={colour.yellow} stroke={ink} strokeWidth="3"/><Text x={615} y={y+143} size={26} bold>Page 18</Text></>:<><Text x={615} y={y+86} size={32} bold>I can’t</Text><Text x={615} y={y+124} size={32} bold>find that</Text></>}</g>
}
export function GroundedPicture(){
 return <Picture title="What a grounded answer looks like" background="#93a4ff" height={1000} description="Two questions. “Can I take a taxi at night?”: the search finds the taxi rule, and the model answers “Yes, 10 pm to 6 am” with its source, page 18. “Can I bring my dog?”: the search finds no page about it, and the model answers “I can't find that”. Three rules: use only the pages, show the source, and admit gaps.">
  <Text x={400} y={88} size={62} bold>Grounded Answers</Text>
  <rect x="28" y="152" width="744" height="310" rx="24" fill="#6fe0ab" stroke={ink} strokeWidth="3"/><Box x={170} y={122} w={460} h={62} r={31} fill={colour.pink}/><Text x={400} y={163} size={29} bold>Can I take a taxi at night?</Text>
  <Lane y={232} found/>
  <rect x="28" y="520" width="744" height="310" rx="24" fill="#ffd9a8" stroke={ink} strokeWidth="3"/><Box x={170} y={490} w={460} h={62} r={31} fill={colour.pink}/><Text x={400} y={531} size={29} bold>Can I bring my dog?</Text>
  <Lane y={600} found={false}/>
  {['Only the pages','Show source','Admit gaps'].map((t,i)=>{const w=[280,232,212][i],x=[28,320,564][i]-[0,0,4][i];return <g key={t}><Box x={x} y={866} w={w} h={88} r={20} fill={colour.paper}/><Text x={x+w/2} y={920} size={29} bold>{t}</Text></g>})}
 </Picture>
}
