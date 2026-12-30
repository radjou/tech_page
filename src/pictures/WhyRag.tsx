import {Arrow,Box,Brain,colour,ink,Lines,Page,Person,Picture,Text} from './kit'
function Mark({x,y,ok}:{x:number;y:number;ok:boolean}){
 return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx={x} cy={y} r="30" fill={ok?'#12864f':colour.red} stroke={ink} strokeWidth="3"/><path d={ok?`M${x-13} ${y+1}l9 10l17 -20`:`M${x-10} ${y-10}l20 20m0 -20l-20 20`} stroke="#fff" strokeWidth="7"/></g>
}
export function PolicyPage({x,y}:{x:number;y:number}){
 return <Page x={x} y={y} w={196} h={172}><Text x={x+18} y={y+36} size={25} bold anchor="start">Policy</Text><Lines x={x+20} y={y+58} widths={[130,150]}/><rect x={x+12} y={y+86} width="172" height="72" rx="8" fill={colour.yellow} stroke={ink} strokeWidth="2.5"/><Text x={x+98} y={y+116} size={25} bold>Opened:</Text><Text x={x+98} y={y+146} size={25} bold>no return</Text></Page>
}
export function WhyRagPicture(){
 return <Picture title="Why RAG exists" background="#93a4ff" height={1090} description="A customer asks: can I return opened gloves? Without RAG, the model has never read the policy, guesses, and wrongly says yes, within 30 days. With RAG, the model first gets the policy page, which says opened items cannot be returned, and correctly says no, naming the policy as its source.">
  <Text x={400} y={88} size={62} bold>Why RAG Exists</Text>
  <Person x={150} y={196} s={1.2}/>
  <path d="M250 136h440a18 18 0 0 1 18 18v78a18 18 0 0 1 -18 18h-440a18 18 0 0 1 -18 -18v-20l-18 -14l18 -14v-30a18 18 0 0 1 18 -18z" fill={colour.pink} stroke={ink} strokeWidth="3" strokeLinejoin="round"/>
  <Text x={470} y={184} size={30} bold>Can I return an opened</Text><Text x={470} y={223} size={30} bold>box of gloves?</Text>
  <Arrow points={[[400,252],[400,290],[208,290],[208,328]]}/><Arrow points={[[400,252],[400,290],[592,290],[592,328]]}/>

  <rect x="28" y="362" width="360" height="700" rx="24" fill="#ff8f95" stroke={ink} strokeWidth="3"/><rect x="412" y="362" width="360" height="700" rx="24" fill="#5fdba0" stroke={ink} strokeWidth="3"/>
  <Box x={78} y={338} w={260} h={50} fill={ink} r={25}/><Text x={208} y={373} size={28} bold fill="#fff">Without RAG</Text>
  <Box x={472} y={338} w={240} h={50} fill={ink} r={25}/><Text x={592} y={373} size={28} bold fill="#fff">With RAG</Text>

  <rect x="110" y="412" width="196" height="172" rx="14" fill="none" stroke={ink} strokeWidth="3" strokeDasharray="10 9"/><Text x={208} y={492} size={28} bold>No policy</Text><Text x={208} y={528} size={28} bold>to read</Text>
  <PolicyPage x={494} y={412}/>
  <Arrow points={[[208,590],[208,632]]} dashed/><Arrow points={[[592,590],[592,632]]}/>
  {[208,592].map(x=><g key={x}><Box x={x-104} y={642} w={208} h={136} fill={colour.violet}/><Brain x={x-46} y={710} s={.95}/><Text x={x+48} y={721} size={29} bold>LLM</Text></g>)}
  <Text x={334} y={690} size={60} bold>?</Text>
  <Arrow points={[[208,780],[208,832]]}/><Arrow points={[[592,780],[592,832]]}/>
  <Box x={56} y={842} w={304} h={186} fill={colour.paper}/><Text x={208} y={906} size={31} bold>Yes, within</Text><Text x={208} y={946} size={31} bold>30 days.</Text><Text x={208} y={998} size={26}>A guess</Text><Mark x={350} y={846} ok={false}/>
  <Box x={440} y={842} w={304} h={186} fill={colour.paper}/><Text x={592} y={892} size={31} bold>No, not once</Text><Text x={592} y={932} size={31} bold>it is opened.</Text><Box x={490} y={956} w={204} h={48} r={9} fill={colour.yellow}/><Text x={592} y={989} size={26} bold>From policy</Text><Mark x={734} y={846} ok/>
 </Picture>
}
