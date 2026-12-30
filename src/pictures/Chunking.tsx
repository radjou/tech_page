import {Arrow,Box,colour,ink,Lines,Mark,Person,Picture,Scissors,Tab,Text} from './kit'
export function ChunkingPicture(){
 return <Picture title="Chunking: where you cut matters" background="#93a4ff" height={1090} description="A policy says unopened items can be returned within 14 days, but this does not apply to medical supplies. A customer asks to return unopened gloves. Cut by size, the rule and its exception land in different chunks, the search finds only the rule, and the answer is a wrong yes. Cut by structure, one chunk holds the rule and its exception, and the answer is a correct no.">
  <Text x={400} y={90} size={66} bold>Chunking</Text>
  <path d="M96 122H674l30 30V306H96Z" fill={colour.paper} stroke={ink} strokeWidth="3" strokeLinejoin="round"/><path d="M674 122v30h30z" fill={colour.sky} stroke={ink} strokeWidth="3" strokeLinejoin="round"/>
  <Text x={120} y={162} size={28} bold anchor="start">Returns policy</Text>
  <Box x={112} y={178} w={576} h={50} r={8} fill={colour.yellow}/><Text x={400} y={212} size={26} bold>Unopened: return within 14 days</Text>
  <Box x={112} y={240} w={576} h={50} r={8} fill={colour.orange}/><Text x={400} y={274} size={26} bold>Except medical supplies</Text>
  <Person x={128} y={392} s={.95}/>
  <path d="M206 346h466a18 18 0 0 1 18 18v52a18 18 0 0 1 -18 18h-466a18 18 0 0 1 -18 -18v-12l-18 -14l18 -14v-12a18 18 0 0 1 18 -18z" fill={colour.pink} stroke={ink} strokeWidth="3" strokeLinejoin="round"/><Text x={440} y={401} size={28} bold>Can I return unopened gloves?</Text>

  <rect x="28" y="504" width="360" height="558" rx="24" fill="#ff8f95" stroke={ink} strokeWidth="3"/><rect x="412" y="504" width="360" height="558" rx="24" fill="#5fdba0" stroke={ink} strokeWidth="3"/>
  <Tab x={208} y={480} w={240}>Cut by size</Tab><Tab x={592} y={480} w={290}>Cut by structure</Tab>

  <Box x={56} y={552} w={304} h={92} fill={colour.yellow}/><Text x={208} y={590} size={27} bold>Return within</Text><Text x={208} y={624} size={27} bold>14 days</Text>
  <path d="M112 675H372" stroke={ink} strokeWidth="4" strokeDasharray="12 9"/><Scissors x={88} y={675} s={.62}/>
  <g><Box x={56} y={706} w={304} h={92} fill="#ffc7b0" dashed/><Text x={208} y={744} size={27} bold>Except medical</Text><Text x={208} y={778} size={27} bold>supplies</Text></g>
  <g transform="rotate(-6 322 806)"><Box x={262} y={784} w={120} h={42} r={21} fill={ink}/><Text x={322} y={814} size={25} bold fill="#fff">Missed</Text></g>
  <Box x={440} y={552} w={304} h={246} fill={colour.paper}/><Box x={454} y={568} w={276} h={92} r={9} fill={colour.yellow}/><Text x={592} y={606} size={27} bold>Return within</Text><Text x={592} y={640} size={27} bold>14 days</Text><Box x={454} y={690} w={276} h={92} r={9} fill={colour.orange}/><Text x={592} y={728} size={27} bold>Except medical</Text><Text x={592} y={762} size={27} bold>supplies</Text><path d="M592 662v24" stroke={ink} strokeWidth="5"/>

  <Arrow points={[[208,802],[208,850]]}/><Arrow points={[[592,802],[592,850]]}/>
  <Box x={56} y={862} w={304} h={168} fill={colour.paper}/><Text x={208} y={934} size={36} bold>Yes, you can.</Text><Text x={208} y={984} size={27}>Half the rule</Text><Mark x={350} y={866} ok={false}/>
  <Box x={440} y={862} w={304} h={168} fill={colour.paper}/><Text x={592} y={934} size={36} bold>No, sorry.</Text><Text x={592} y={984} size={27}>The whole rule</Text><Mark x={734} y={866} ok/>
 </Picture>
}
export function CutPage(){
 return <g><path d="M170 60H370V340H170Z" fill={colour.paper} stroke={ink} strokeWidth="3"/><g transform="translate(22 0) rotate(3 520 200)"><path d="M408 60H572l36 36V340H408Z" fill={colour.paper} stroke={ink} strokeWidth="3" strokeLinejoin="round"/><path d="M572 60v36h36z" fill={colour.sky} stroke={ink} strokeWidth="3" strokeLinejoin="round"/><Lines x={432} y={110} widths={[110]}/><rect x="426" y="150" width="164" height="72" rx="8" fill={colour.orange} stroke={ink} strokeWidth="3"/><Text x={508} y={196} size={30} bold>Except</Text><Lines x={432} y={256} widths={[146,146,90]} gap={22}/></g>
  <Lines x={192} y={110} widths={[90]}/><rect x="186" y="150" width="168" height="72" rx="8" fill={colour.yellow} stroke={ink} strokeWidth="3"/><Text x={270} y={196} size={30} bold>Rule</Text><Lines x={192} y={256} widths={[156,156,110]} gap={22}/>
  <path d="M400 22V262" stroke={ink} strokeWidth="5" strokeDasharray="14 11"/><Scissors x={400} y={318} s={1.25} turn={-90}/></g>
}
