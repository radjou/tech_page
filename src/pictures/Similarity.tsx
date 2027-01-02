import {Arrow,Box,colour,ink,Picture,Tab,Text} from './kit'
// The arrows are drawn to scale from the lesson's own numbers: one unit is 46.
const u=46,at=(x:number,y:number,o:[number,number]):[number,number]=>[o[0]+x*u,o[1]-y*u]
const taxi='#12864f',airport='#e4572e',news='#7a4de0',ask='#d81e6a'
const Name=({x,y,w,f,children}:{x:number;y:number;w:number;f:string;children:string})=><g><rect x={x-w/2} y={y-23} width={w} height="46" rx="23" fill={f} stroke={ink} strokeWidth="3"/><Text x={x} y={y+10} size={27} bold fill="#fff">{children}</Text></g>
export function Arrows({o}:{o:[number,number]}){
 return <g><g stroke="#eadca6" strokeWidth="2">{Array.from({length:13},(_,i)=><path key={i} d={`M${o[0]+i*u} ${o[1]}v${-8.6*u}`}/>)}{Array.from({length:9},(_,i)=><path key={i} d={`M${o[0]} ${o[1]-i*u}h${12.6*u}`}/>)}</g><path d={`M${o[0]} ${o[1]-8.6*u}V${o[1]}h${12.6*u}`} fill="none" stroke={ink} strokeWidth="4"/>
  <Arrow points={[o,at(6,8,o)]} width={16} head={2} fill={taxi}/><Arrow points={[o,at(12,5,o)]} width={10} head={1.7} fill={news}/><Arrow points={[o,at(4,3,o)]} width={10} head={1.7} fill={airport}/><Arrow points={[o,at(3,4,o)]} width={8} head={1.6} fill="#ff9fc4"/><circle cx={o[0]} cy={o[1]} r="11" fill={ink}/>
  <Name x={o[0]+92} y={o[1]-5*u} w={158} f={ask}>Question</Name><Name x={o[0]+8.4*u} y={o[1]-7.7*u} w={162} f={taxi}>Taxi rule</Name><Name x={o[0]+7.4*u} y={o[1]-.95*u} w={222} f={airport}>Airport taxis</Name><Name x={o[0]+10.6*u} y={o[1]-5.9*u} w={206} f={news}>Travel news</Name></g>
}
export function SimilarityPicture(){
 return <Picture title="Three ways to score similarity" background="#ffc83d" height={1040} description="Four arrows drawn to scale: the question (3, 4), Taxi rule (6, 8), Airport taxis (4, 3) and Travel news (12, 5). Cosine looks at the angle and picks Taxi rule, 1.00. Distance looks at the gap between the tips and picks Airport taxis, 1.41. Dot product uses angle and length and picks Travel news, 56. When every arrow is made the same length, all three pick Taxi rule.">
  <Text x={400} y={88} size={62} bold>Similarity Scores</Text>
  <rect x="28" y="122" width="744" height="456" rx="24" fill="#fff6d8" stroke={ink} strokeWidth="3"/>
  <Arrows o={[106,552]}/>
  {([['Cosine','Same angle?','1.00','Taxi rule',taxi],['Distance','How far?','1.41','Airport',airport],['Dot product','Angle + length','56','News',news]] as const).map(([a,b,n,w,f],i)=>{const x=28+i*252;return <g key={a}><Box x={x} y={606} w={240} h={258} r={22} fill={colour.paper}/><Text x={x+120} y={652} size={33} bold>{a}</Text><Text x={x+120} y={690} size={26}>{b}</Text><Text x={x+120} y={772} size={66} bold>{n}</Text><Name x={x+120} y={822} w={190} f={f}>{w}</Name></g>})}
  <rect x="28" y="916" width="744" height="92" rx="24" fill={colour.mint} stroke={ink} strokeWidth="3"/><Tab x={400} y={890} w={360}>Same length for all</Tab><Text x={400} y={980} size={30} bold>All three pick Taxi rule</Text>
 </Picture>
}
