import {Arrow,Box,Brain,colour,ink,Lens,Page,Lines,Picture,Tab,Text} from './kit'
const piles:[string,string,number,string,string][]=[['Page','missing',2,'Load','the page'],['Not','found',5,'Fix','the search'],['Too','low',3,'Rerank',''],['Misused','',2,'Fix the','prompt']]
/** Failed questions sorted by the step that broke. The tallest pile is the one to fix first. */
export function Piles({base,h=46}:{base:number;h?:number}){
 return <g>{piles.map(([,,n],i)=>{const x=48+i*182,big=n===5;return <g key={i}>{Array.from({length:n},(_,k)=><g key={k}><Box x={x} y={base-(k+1)*(h+6)} w={158} h={h} r={10} fill={big?colour.yellow:colour.paper}/><path d={`M${x+70} ${base-(k+1)*(h+6)+h/2-9}l18 18m0 -18l-18 18`} stroke={colour.red} strokeWidth="7" strokeLinecap="round"/></g>)}</g>})}<path d={`M36 ${base}h728`} stroke={ink} strokeWidth="5" strokeLinecap="round"/></g>
}
export function FailurePilesPicture(){
 return <Picture title="How to find what broke in a RAG system" background="#c6e84f" height={1080} description="Twelve wrong answers are sorted by the first step that failed: 2 because the page was missing, 5 because the search didn't find it, 3 because it was ranked too low, and 2 because the model misused it. The largest pile, not found, is fixed first. Each pile has its own fix: load the page, fix the search, rerank, or fix the prompt.">
  <Text x={400} y={88} size={62} bold>Where Did It Break?</Text>
  <Box x={250} y={118} w={300} h={66} r={33} fill={colour.red}/><Text x={400} y={161} size={29} bold fill="#fff">12 wrong answers</Text>
  <Arrow points={[[400,186],[400,222]]}/>
  <rect x="28" y="230" width="744" height="164" rx="24" fill="#7488f5" stroke={ink} strokeWidth="3"/>
  <Page x={92} y={258} w={70} h={88} fill={colour.paper}><Lines x={106} y={296} widths={[42,42,26]} gap={14}/></Page><Lens x={302} y={296} s={1.05}/>
  {[0,1,2].map(i=><g key={i}><Box x={428+i*10} y={258+i*30} w={126-i*20} h={24} r={6} fill={i?colour.paper:colour.yellow}/></g>)}<Brain x={673} y={302} s={1}/>
  <Arrow points={[[186,302],[248,302]]}/><Arrow points={[[360,302],[416,302]]}/><Arrow points={[[564,302],[616,302]]}/>
  {['Load','Search','Rank','Write'].map((t,i)=><Text key={t} x={127+i*182} y={382} size={27} bold>{t}</Text>)}
  <Tab x={309} y={420} w={186}>Fix first</Tab>
  <Piles base={748}/>
  {piles.map(([a,b,n,f,g],i)=>{const x=127+i*182;return <g key={i}><Text x={x} y={800} size={44} bold>{n}</Text><Text x={x} y={842} size={28} bold>{a}</Text><Text x={x} y={874} size={28} bold>{b}</Text><Arrow points={[[x,888],[x,926]]}/><Box x={x-85} y={934} w={170} h={106} fill={n===5?colour.yellow:colour.mint}/>{g?<><Text x={x} y={979} size={27} bold>{f}</Text><Text x={x} y={1013} size={27} bold>{g}</Text></>:<Text x={x} y={997} size={27} bold>{f}</Text>}</g>})}
 </Picture>
}
