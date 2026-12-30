import {Arrow,Box,Brain,Cells,colour,Cylinder,Lens,Lines,Page,Person,Picture,Step,Text} from './kit'
/** Documents become chunks, vectors and a store. The yellow chunk is the one to follow. */
export function Prepare(){
 return <g>
  <Page x={88} y={210}/><Page x={76} y={222}/><Page x={64} y={234}><Lines x={78} y={274} widths={[44,62,62]}/><rect x="74" y="313" width="72" height="17" rx="4" fill={colour.yellow} stroke="#14161f" strokeWidth="2"/><Lines x={78} y={340} widths={[40]}/></Page>
  <Arrow points={[[192,300],[236,300]]}/>
  {[0,1,2].map(r=>[0,1].map(c=>{const hot=r===1&&c===1;return <g key={r+'-'+c}><Box x={246+c*70} y={222+r*52} w={60} h={42} r={7} fill={hot?colour.yellow:colour.paper}/><Lines x={257+c*70} y={237+r*52} widths={[38,24]} gap={12}/></g>}))}
  <Arrow points={[[386,300],[428,300]]}/>
  <Cells x={438} y={228} values={['.2','.7','.1']} fill={colour.sky}/><Cells x={438} y={281} values={['.9','.1','.4']} fill={colour.yellow}/><Cells x={438} y={334} values={['.3','.5','.8']} fill={colour.sky}/>
  <Arrow points={[[584,300],[626,300]]}/>
  <Cylinder x={634} y={214} w={114} h={152} fill={colour.orange} band={colour.yellow}/>
  {([[122,1,'Documents'],[311,2,'Chunks'],[507,3,'Vectors'],[691,4,'Store']] as const).map(([x,n,t])=><g key={t}><Step x={x} y={418} n={n}/><Text x={x} y={468} size={27} bold>{t}</Text></g>)}
 </g>
}
export function RagPipelinePicture(){
 return <Picture title="How RAG works" background="#93a4ff" height={1090} description="Prepared once: documents are cut into chunks, chunks become vectors, and vectors go into a vector store. For every question: the search takes the closest chunk from the store, and the language model reads that chunk with the question and writes the answer. The example follows one chunk, the taxi rule on page 18 of a travel policy.">
  <Text x={400} y={88} size={62} bold>How RAG Works</Text>

  <rect x="28" y="142" width="744" height="352" rx="24" fill="#7488f5" stroke="#14161f" strokeWidth="2" strokeDasharray="9 8"/>
  <Box x={56} y={120} w={232} h={46} fill="#14161f" r={23}/><Text x={172} y={152} size={26} bold fill="#fff">Prepare once</Text>
  <Prepare/>

  <rect x="28" y="566" width="744" height="494" rx="24" fill="#7488f5" stroke="#14161f" strokeWidth="2" strokeDasharray="9 8"/>
  <Box x={56} y={544} w={268} h={46} fill="#14161f" r={23}/><Text x={190} y={576} size={26} bold fill="#fff">Every question</Text>

  <Person x={110} y={686} s={1.15}/>
  <path d="M190 628h250a18 18 0 0 1 18 18v78a18 18 0 0 1 -18 18h-250a18 18 0 0 1 -18 -18v-20l-18 -14l18 -14v-30a18 18 0 0 1 18 -18z" fill={colour.pink} stroke="#14161f" strokeWidth="3" strokeLinejoin="round"/>
  <Text x={315} y={676} size={29} bold>Can I take a taxi</Text><Text x={315} y={714} size={29} bold>at night?</Text>
  <Arrow points={[[460,685],[542,685]]}/>
  <Box x={552} y={618} w={196} h={134} fill={colour.mint}/><Lens x={643} y={664} s={.85}/><Text x={650} y={736} size={29} bold>Search</Text>
  <Arrow points={[[691,480],[691,612]]} dashed/><Step x={552} y={618} n={5}/>

  <Arrow points={[[650,754],[650,868]]}/>
  <g transform="rotate(-4 650 806)"><Box x={572} y={778} w={156} h={56} r={8} fill={colour.yellow}/><Text x={650} y={815} size={25} bold>Taxi rule</Text></g>
  <Arrow points={[[315,744],[315,812],[500,812],[500,930],[542,930]]}/>
  <Box x={552} y={876} w={196} h={142} fill={colour.violet}/><Brain x={612} y={946} s={.95}/><Text x={702} y={956} size={29} bold>LLM</Text><Step x={552} y={876} n={6}/>

  <Arrow points={[[552,985],[464,985]]}/>
  <Box x={56} y={868} w={398} h={160} fill={colour.paper}/><path d="M56 910V882a14 14 0 0 1 14 -14H440a14 14 0 0 1 14 14V910Z" fill="#2fb873" stroke="#14161f" strokeWidth="3"/><Text x={76} y={900} size={26} bold anchor="start">Answer</Text>
  <Text x={76} y={956} size={31} bold anchor="start">Yes, 10 pm to 6 am.</Text>
  <Box x={76} y={976} w={208} h={40} r={8} fill={colour.yellow}/><Text x={180} y={1005} size={25} bold>From page 18</Text>
 </Picture>
}
