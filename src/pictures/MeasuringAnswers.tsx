import {Arrow,Box,colour,ink,Lines,Mark,Page,Picture,Tab,Text} from './kit'
const claims:[string,boolean][]=[['10 pm to 6 am',true],['Limit ₹800',true],['Keep the receipt',true],['Use travel desk',false]]
/** Each claim in the answer on the left, and the line of the page that backs it on the right. */
export function Claims({y,rows}:{y:number;rows:number}){
 const shown=rows<4?claims.slice(4-rows):claims
 return <g>{shown.map(([c,ok],i)=>{const top=y+i*96;return <g key={c}><Box x={48} y={top} w={318} h={72} fill={ok?colour.paper:'#ffb3bd'}/><Text x={207} y={top+46} size={29} bold>{c}</Text>{ok?<><Arrow points={[[370,top+36],[462,top+36]]}/><rect x="480" y={top+8} width="228" height="56" rx="8" fill={colour.yellow} stroke={ink} strokeWidth="2.5"/><Lines x={500} y={top+28} widths={[188,140]} gap={16}/></>:<path d={`M376 ${top+36}h54`} stroke={ink} strokeWidth="4" strokeDasharray="11 9"/>}<Mark x={ok?48:462} y={ok?top+4:top+36} ok={ok}/></g>})}</g>
}
export function MeasuringAnswersPicture(){
 return <Picture title="How to measure an answer" background="#c6e84f" height={1010} description="The answer is split into four claims, and each is looked up on page 18. “10 pm to 6 am”, “Limit ₹800” and “Keep the receipt” are each on the page. “Use the travel desk” is not on the page. So 3 of 4 claims are supported, and faithfulness is 75%. Three more checks are needed: relevant, complete and cited correctly.">
  <Text x={400} y={88} size={62} bold>Measuring Answers</Text>
  <rect x="28" y="152" width="744" height="486" rx="24" fill="#a5c92c" stroke={ink} strokeWidth="3"/>
  <Page x={456} y={190} w={280} h={418}/><Tab x={207} y={128} w={210}>Answer</Tab><Tab x={594} y={128} w={210}>Page 18</Tab>
  <Claims y={226} rows={4}/>
  <Box x={28} y={668} w={744} h={156} r={24} fill={colour.yellow}/><Text x={56} y={732} size={36} bold anchor="start">Faithfulness</Text><Text x={56} y={782} size={29} anchor="start">3 of 4 claims are on the page</Text><Text x={742} y={778} size={88} bold anchor="end">75%</Text>
  <Text x={400} y={872} size={29} bold>Then check it is</Text>
  {([['Relevant',colour.pink],['Complete',colour.sky],['Cited right',colour.violet]] as const).map(([t,f],i)=><g key={t}><Box x={28+i*252} y={896} w={240} h={82} r={20} fill={f}/><Text x={148+i*252} y={948} size={31} bold>{t}</Text></g>)}
 </Picture>
}
