import {Arrow,Box,colour,ink,Lens,Picture,Step,Tab,Text} from './kit'
type Page='E-204 declined'|'Payment errors'|'Won’t go through'|'Error log'
const fills:Record<Page,string>={'E-204 declined':colour.yellow,'Payment errors':colour.sky,'Won’t go through':colour.violet,'Error log':colour.paper}
export function Rank({x,y,w,n,page,note}:{x:number;y:number;w:number;n:number;page:Page;note?:string}){
 return <g><Box x={x} y={y} w={w} h={54} r={10} fill={fills[page]}/><circle cx={x+30} cy={y+27} r="18" fill={ink}/><Text x={x+30} y={y+36} size={25} bold fill="#fff">{n}</Text><Text x={x+60} y={y+36} size={26} bold anchor="start">{page}</Text>{note&&<Text x={x+w-20} y={y+36} size={26} anchor="end">{note}</Text>}</g>
}
const keyword:Page[]=['E-204 declined','Payment errors','Error log'],meaning:Page[]=['Won’t go through','E-204 declined','Payment errors']
export function HybridSearchPicture(){
 return <Picture title="How hybrid search works" background="#ffc83d" height={1090} description="The question “Payment failed with error E-204” goes to two searches. Keyword search ranks the E-204 page first, then Payment errors, then Error log. Meaning search ranks “Why a transaction may not go through” first, then the E-204 page, then Payment errors. Combining the positions puts the E-204 page on top with 0.0325, because both searches rate it highly. The meaning positions are made up for the example.">
  <Text x={400} y={88} size={62} bold>Hybrid Search</Text>
  <Box x={96} y={122} w={608} h={76} r={38} fill={colour.pink}/><Lens x={146} y={154} s={.6}/><Text x={424} y={170} size={29} bold>Payment failed, error E-204</Text>
  <Arrow points={[[400,200],[400,236],[208,236],[208,272]]}/><Arrow points={[[400,200],[400,236],[592,236],[592,272]]}/>

  <rect x="28" y="306" width="360" height="392" rx="24" fill="#ff9d5c" stroke={ink} strokeWidth="3"/><rect x="412" y="306" width="360" height="392" rx="24" fill="#6fe0ab" stroke={ink} strokeWidth="3"/>
  <Tab x={208} y={282} w={220}>Keyword</Tab><Tab x={592} y={282} w={220}>Meaning</Tab>
  <g>{['E','-','2','0','4'].map((c,i)=><g key={i}><Box x={84+i*50} y={352} w={48} h={62} r={8} fill={colour.paper}/><Text x={108+i*50} y={394} size={33} bold>{c}</Text></g>)}</g><Text x={208} y={458} size={27} bold>Same words</Text>
  <g><Arrow points={[[592,424],[508,362]]} width={7} head={1.2} fill="#7a4de0"/><Arrow points={[[592,424],[582,340]]} width={7} head={1.2} fill="#d81e6a"/><Arrow points={[[592,424],[612,340]]} width={7} head={1.2} fill="#12864f"/><Arrow points={[[592,424],[690,372]]} width={7} head={1.2} fill="#e4572e"/><circle cx="592" cy="424" r="8" fill={ink}/></g><Text x={592} y={464} size={27} bold>Similar meaning</Text>
  {keyword.map((p,i)=><Rank key={p} x={48} y={486+i*66} w={320} n={i+1} page={p}/>)}{meaning.map((p,i)=><Rank key={p} x={432} y={486+i*66} w={320} n={i+1} page={p}/>)}
  <Step x={56} y={306} n={1}/><Step x={744} y={306} n={2}/>

  <Arrow points={[[208,700],[208,752],[238,752]]}/><Arrow points={[[592,700],[592,752],[562,752]]}/>
  <Box x={250} y={722} w={300} h={60} r={30} fill={ink}/><Text x={400} y={761} size={28} bold fill="#fff">Combine positions</Text><Step x={256} y={728} n={3}/>
  <Arrow points={[[400,784],[400,818]]}/>
  <rect x="96" y="826" width="608" height="236" rx="24" fill="#fff6d8" stroke={ink} strokeWidth="3"/>
  <g><Box x={112} y={842} w={576} h={70} r={12} fill={colour.yellow}/><circle cx="150" cy="877" r="22" fill={colour.red} stroke={ink} strokeWidth="3"/><Text x={150} y={887} size={28} bold fill="#fff">1</Text><Text x={188} y={888} size={32} bold anchor="start">E-204 declined</Text><Text x={668} y={888} size={28} bold anchor="end">0.0325</Text></g>
  <Rank x={112} y={924} w={576} n={2} page="Payment errors" note="0.0320"/><Rank x={112} y={990} w={576} n={3} page="Won’t go through" note="0.0164"/>
 </Picture>
}
export function TwoLists(){
 return <g><Tab x={164} y={28} w={200}>Keyword</Tab><Tab x={636} y={28} w={200}>Meaning</Tab>{keyword.slice(0,2).map((p,i)=><Rank key={p} x={20} y={92+i*66} w={322} n={i+1} page={p}/>)}{meaning.slice(0,2).map((p,i)=><Rank key={p} x={458} y={92+i*66} w={322} n={i+1} page={p}/>)}
  <Arrow points={[[174,216],[174,316],[212,316]]}/><Arrow points={[[626,216],[626,316],[588,316]]}/><Text x={400} y={176} size={70} bold>+</Text>
  <Box x={224} y={274} w={352} h={84} fill={colour.yellow}/><circle cx="268" cy="316" r="25" fill={colour.red} stroke={ink} strokeWidth="3"/><Text x={268} y={327} size={31} bold fill="#fff">1</Text><Text x={306} y={327} size={32} bold anchor="start">E-204 declined</Text></g>
}
