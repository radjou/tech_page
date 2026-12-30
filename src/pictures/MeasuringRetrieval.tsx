import {Box,colour,ink,Lines,Mark,Page,Picture,Tab,Text} from './kit'
const tests:[string,number][]=[['Taxi at night?',1],['Hotel limit?',3],['Lost receipt?',2],['Visa fees?',0]]
/** One row for each test question: five results, with the right page in yellow. */
export function Results({y,rows,gap=122}:{y:number;rows:number;gap?:number}){
 return <g>{tests.slice(-rows).map(([q,at],r)=>{const top=y+r*gap;return <g key={q}><Box x={48} y={top+10} w={232} h={66} r={33} fill={colour.pink}/><Text x={164} y={top+52} size={27} bold>{q}</Text>
  {[1,2,3,4,5].map(i=>{const x=306+(i-1)*76,hit=i===at;return <g key={i} opacity={hit?1:.75}><Page x={x} y={top} w={60} h={86} fill={hit?colour.yellow:colour.paper}><Lines x={x+12} y={top+36} widths={[36,36,22]} gap={14} stroke={hit?ink:'#8b93a7'}/></Page></g>})}
  <Mark x={722} y={top+43} ok={at>0}/></g>})}</g>
}
export function MeasuringRetrievalPicture(){
 return <Picture title="How to measure the search" background="#c6e84f" height={1010} description="Four test questions, each with five search results. The right page is first for “Taxi at night?”, third for “Hotel limit?”, second for “Lost receipt?” and missing for “Visa fees?”. So the hit rate is 3 of 4, or 75%. The average position score, MRR, is 1 plus one third plus one half plus 0, divided by 4, which is 0.46.">
  <Text x={400} y={88} size={62} bold>Measuring Search</Text>
  <rect x="28" y="152" width="744" height="566" rx="24" fill="#a5c92c" stroke={ink} strokeWidth="3"/><Tab x={164} y={128} w={210}>Questions</Tab><Tab x={488} y={128} w={210}>Top 5</Tab>
  {[1,2,3,4,5].map(i=><Text key={i} x={336+(i-1)*76} y={212} size={28} bold>{i}</Text>)}
  <Results y={228} rows={4}/>
  <Box x={28} y={748} w={360} h={230} r={24} fill={colour.paper}/><Text x={208} y={800} size={32} bold>Hit rate</Text><Text x={208} y={890} size={84} bold>75%</Text><Text x={208} y={946} size={28}>Found 3 of 4</Text>
  <Box x={412} y={748} w={360} h={230} r={24} fill={colour.yellow}/><Text x={592} y={800} size={32} bold>MRR</Text><Text x={592} y={890} size={84} bold>0.46</Text><Text x={592} y={946} size={28}>How high up</Text>
 </Picture>
}
