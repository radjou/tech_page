import {Arrow,Box,Brain,colour,ink,Picture,Step,Text} from './kit'
const panel='#ff7352'
const tokens:[string,number,number][]=[['The',56,104],['invoice',172,164],['was',348,108]]
export function Tokens({y}:{y:number}){
 return <g>{tokens.map(([t,x,w],i)=><g key={t}><Box x={x} y={y} w={w} h={72} fill={[colour.sky,colour.violet,colour.mint][i]}/><Text x={x+w/2} y={y+47} size={33} bold>{t}</Text></g>)}</g>
}
/** The chance of each next token, from the lesson's scores of 3, 2 and 1. */
export function Chances({x,y,w=374}:{x:number;y:number;w?:number}){
 return <g><Box x={x} y={y} w={w} h={226} fill={colour.paper}/>{([['sent',67],['paid',24],['late',9]] as const).map(([t,p],i)=><g key={t}><Text x={x+22} y={y+57+i*64} size={29} bold anchor="start">{t}</Text><rect x={x+100} y={y+28+i*64} width={(w-190)*p/67} height="42" rx="7" fill={i?colour.sky:colour.yellow} stroke={ink} strokeWidth="3"/><Text x={x+112+(w-190)*p/67} y={y+58+i*64} size={27} bold anchor="start">{p}%</Text></g>)}</g>
}
function Bars({x,values,label}:{x:number;values:number[];label:string}){
 return <g><Box x={x} y={840} w={216} h={210} fill={colour.paper}/>{values.map((v,i)=><g key={i}><rect x={x+24+i*60} y={990-v*1.15} width="48" height={v*1.15} fill={i?colour.sky:colour.yellow} stroke={ink} strokeWidth="3"/><Text x={x+48+i*60} y={980-v*1.15} size={20} bold>{v}</Text></g>)}<path d={`M${x+14} 990h188`} stroke={ink} strokeWidth="3"/><Text x={x+108} y={1032} size={27} bold>{label}</Text></g>
}
export function LlmCallPicture(){
 return <Picture title="How an LLM writes" background="#ff9478" height={1090} description="The text “The invoice was” is split into tokens inside the context window. The model gives every possible next token a chance: sent 67%, paid 24%, late 9%. One is picked, added to the text, and the loop repeats. A low temperature makes the top token win nearly always, at 87%. A high temperature brings it down to 51%.">
  <Text x={400} y={88} size={60} bold>How an LLM Writes</Text>
  <rect x="28" y="142" width="744" height="170" rx="24" fill={panel} stroke={ink} strokeWidth="2" strokeDasharray="9 8"/>
  <Box x={56} y={120} w={424} h={46} fill={ink} r={23}/><Text x={268} y={152} size={26} bold fill="#fff">What the model can see</Text>
  <Tokens y={204}/><g><rect x="476" y="204" width="126" height="72" rx="14" fill={colour.yellow} stroke={ink} strokeWidth="3" strokeDasharray="9 7"/><Text x={539} y={251} size={33} bold>sent</Text></g><Step x={56} y={204} n={1}/><Step x={602} y={204} n={4}/>
  <Text x={688} y={236} size={27} bold>Add it,</Text><Text x={688} y={268} size={27} bold>repeat</Text>

  <Arrow points={[[170,316],[170,392]]}/>
  <Box x={56} y={402} w={230} h={226} fill={colour.violet}/><Brain x={171} y={490} s={1.35}/><Text x={171} y={602} size={30} bold>LLM</Text><Step x={56} y={402} n={2}/>
  <Arrow points={[[288,515],[344,515]]}/>
  <Chances x={356} y={402}/><Step x={356} y={402} n={3}/>
  <Arrow points={[[539,400],[539,286]]} dashed/><Text x={562} y={362} size={27} bold anchor="start">Pick one</Text>

  <rect x="28" y="706" width="744" height="358" rx="24" fill={panel} stroke={ink} strokeWidth="2" strokeDasharray="9 8"/>
  <Box x={56} y={684} w={240} h={46} fill={ink} r={23}/><Text x={176} y={716} size={26} bold fill="#fff">Temperature</Text>
  <path d="M96 790H690" stroke={ink} strokeWidth="16" strokeLinecap="round"/><path d="M96 790H280" stroke={colour.sky} strokeWidth="9" strokeLinecap="round"/><path d="M280 790H500" stroke={colour.yellow} strokeWidth="9"/><path d="M500 790H690" stroke={colour.red} strokeWidth="9" strokeLinecap="round"/>
  {([[164,colour.sky],[400,colour.yellow],[636,colour.red]] as const).map(([x,f])=><circle key={x} cx={x} cy="790" r="17" fill={f} stroke={ink} strokeWidth="3.5"/>)}
  <Text x={400} y={762} size={25} bold>Same model, different choices</Text>
  <Bars x={56} values={[87,12,2]} label="Low: 0.5"/><Bars x={292} values={[67,24,9]} label="Normal: 1"/><Bars x={528} values={[51,31,19]} label="High: 2"/>
 </Picture>
}
