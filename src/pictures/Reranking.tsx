import {Arrow,Box,Brain,colour,ink,Lens,Picture,Step,Tab,Text} from './kit'
const first=['Airport taxis','Night shifts','Taxi receipts','Taxi rule','Car hire'],after=['Taxi rule','Airport taxis','Taxi receipts','Night shifts','Car hire']
function Row({x,y,w,n,name,off}:{x:number;y:number;w:number;n:number;name:string;off?:boolean}){
 const hot=name==='Taxi rule'
 return <g opacity={off?.45:1}><Box x={x} y={y} w={w} h={54} r={10} fill={hot?colour.yellow:colour.paper}/><circle cx={x+30} cy={y+27} r="18" fill={hot?colour.red:ink}/><Text x={x+30} y={y+36} size={25} bold fill="#fff">{n}</Text><Text x={x+60} y={y+36} size={26} bold anchor="start">{name}</Text></g>
}
/** The quick order on the left, the reranked order on the right. The taxi rule climbs from the row it had to the first. */
export function Climb({y,rows,keep}:{y:number;rows:number;keep:number}){
 const from=first.indexOf('Taxi rule'),top=rows<5?first.slice(5-rows-1,4):first
 return <g>{top.map((p,i)=><Row key={p} x={48} y={y+i*64} w={272} n={first.indexOf(p)+1} name={p}/>)}{after.slice(0,rows).map((p,i)=><Row key={p} x={480} y={y+i*64} w={272} n={i+1} name={p} off={i>=keep}/>)}
  <Arrow points={[[324,y+27+64*top.indexOf(first[from])],[400,y+27+64*top.indexOf(first[from])],[400,y+27],[474,y+27]]} width={7} head={1.3} fill={colour.red}/></g>
}
export function RerankingPicture(){
 return <Picture title="How reranking works" background="#93a4ff" height={1090} description="The question is “Can I take a taxi at night?”. Step 1: a quick search returns five chunks, and the right one, the taxi rule, is fourth. Step 2: the reranker reads the question together with each chunk and gives the pair a score; the taxi rule gets 0.96. Step 3: sorted by score, the taxi rule is first, and only the best two chunks are kept. The scores are made up for the example.">
  <Text x={400} y={88} size={62} bold>Reranking</Text>
  <Box x={96} y={122} w={608} h={76} r={38} fill={colour.pink}/><Lens x={146} y={154} s={.6}/><Text x={424} y={170} size={29} bold>Can I take a taxi at night?</Text>
  <Arrow points={[[184,200],[184,246]]}/>

  <rect x="28" y="276" width="312" height="386" rx="24" fill="#6fe0ab" stroke={ink} strokeWidth="3"/><rect x="460" y="276" width="312" height="386" rx="24" fill="#fff6d8" stroke={ink} strokeWidth="3"/>
  <Tab x={184} y={252} w={232}>Quick search</Tab><Tab x={616} y={252} w={232}>Keep the best</Tab>
  <Climb y={322} rows={5} keep={2}/>
  <Step x={56} y={276} n={1}/><Step x={744} y={276} n={3}/>

  <rect x="28" y="738" width="744" height="322" rx="24" fill="#7488f5" stroke={ink} strokeWidth="3"/><Tab x={400} y={714} w={396}>Reads both together</Tab><Step x={56} y={738} n={2}/>
  <Arrow points={[[184,664],[184,790]]}/>
  <Box x={56} y={798} w={290} h={222} fill={colour.paper}/><Box x={74} y={816} w={254} h={82} r={12} fill={colour.pink}/><Text x={201} y={867} size={28} bold>Taxi at night?</Text><Box x={74} y={912} w={254} h={90} r={12} fill={colour.yellow}/><Text x={201} y={949} size={28} bold>Taxi rule</Text><Text x={201} y={984} size={25}>10 pm to 6 am</Text>
  <Arrow points={[[348,909],[400,909]]}/>
  <Box x={410} y={810} w={180} h={198} fill={colour.violet}/><Brain x={500} y={884} s={1.1}/><Text x={500} y={982} size={28} bold>Reranker</Text>
  <Arrow points={[[592,909],[628,909]]}/>
  <circle cx="694" cy="909" r="60" fill={colour.yellow} stroke={ink} strokeWidth="3"/><Text x={694} y={922} size={38} bold>0.96</Text>
  <Arrow points={[[694,847],[694,668]]}/>
 </Picture>
}
