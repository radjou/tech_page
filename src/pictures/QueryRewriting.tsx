import {Arrow,Box,Brain,colour,ink,Lens,Mark,Person,Picture,Step,Tab,Text} from './kit'
function Bubble({x,y,w,h=66,fill,side,children}:{x:number;y:number;w:number;h?:number;fill:string;side:'left'|'right';children:string}){
 const p=side==='left'?`M${x+16} ${y}h${w-32}a16 16 0 0 1 16 16v${h-32}a16 16 0 0 1 -16 16h${32-w}a16 16 0 0 1 -16 -16v-4l-16 -12l16 -12v${28-h+32}a16 16 0 0 1 16 -16z`:`M${x+16} ${y}h${w-32}a16 16 0 0 1 16 16v${h-60}l16 12l-16 12v4a16 16 0 0 1 -16 16h${32-w}a16 16 0 0 1 -16 -16v${32-h}a16 16 0 0 1 16 -16z`
 return <g><path d={p} fill={fill} stroke={ink} strokeWidth="3" strokeLinejoin="round"/><Text x={x+w/2} y={y+h/2+10} size={28} bold>{children}</Text></g>
}
/** The vague message goes in, the complete question comes out. */
export function Rewrite(){
 return <g><Box x={30} y={142} w={230} h={116} fill={colour.pink}/><Text x={145} y={192} size={30} bold>What about</Text><Text x={145} y={232} size={30} bold>at night?</Text><Arrow points={[[262,200],[312,200]]}/><Box x={322} y={112} w={150} h={176} fill={colour.violet}/><Brain x={397} y={200} s={1.35}/><Arrow points={[[474,200],[524,200]]}/><Box x={534} y={122} w={236} h={156} fill={colour.pink}/><rect x="552" y="140" width="200" height="82" rx="10" fill={colour.yellow}/><Text x={652} y={174} size={30} bold>Can I claim</Text><Text x={652} y={211} size={30} bold>a taxi</Text><Text x={652} y={257} size={30} bold>at night?</Text></g>
}
const Found=({x,name,ok}:{x:number;name:string;ok:boolean})=><g><Arrow points={[[x,794],[x,824]]}/><Box x={x-92} y={832} w={184} h={78} fill={colour.mint}/><Lens x={x-52} y={864} s={.65}/><Text x={x+28} y={881} size={27} bold>Search</Text><Arrow points={[[x,912],[x,942]]}/><Box x={x-130} y={952} w={260} h={74} r={12} fill={ok?colour.yellow:colour.paper}/><Text x={x-14} y={999} size={29} bold>{name}</Text><Mark x={x+126} y={989} ok={ok}/></g>
export function QueryRewritingPicture(){
 return <Picture title="How query rewriting works" background="#93a4ff" height={1090} description="A chat: “Can I claim a taxi?”, “Yes, for client visits.”, “What about at night?”. Searched as typed, the last message finds the page about night shifts, which is wrong. A language model first reads the chat and rewrites the message as “Can I claim a taxi at night?”. That search finds the taxi rule, which is right.">
  <Text x={400} y={88} size={62} bold>Query Rewriting</Text>
  <rect x="28" y="124" width="744" height="282" rx="24" fill="#7488f5" stroke={ink} strokeWidth="3"/>
  <Person x={106} y={308} s={1.15}/>
  <Bubble x={190} y={146} w={330} fill={colour.paper} side="left">Can I claim a taxi?</Bubble>
  <Bubble x={362} y={230} w={376} fill="#dcd0ff" side="right">Yes, for client visits.</Bubble>
  <Bubble x={190} y={314} w={350} fill={colour.pink} side="left">What about at night?</Bubble>

  <Arrow points={[[284,382],[284,456],[206,456],[206,498]]}/><Arrow points={[[460,382],[460,480],[500,480]]}/>
  <Box x={510} y={428} w={168} h={104} fill={colour.violet}/><Brain x={562} y={480} s={.85}/><Text x={638} y={490} size={28} bold>LLM</Text><Step x={510} y={428} n={1}/>
  <Arrow points={[[594,534],[594,566]]}/>

  <rect x="28" y="530" width="356" height="530" rx="24" fill="#ff9d5c" stroke={ink} strokeWidth="3"/><rect x="416" y="598" width="356" height="462" rx="24" fill="#6fe0ab" stroke={ink} strokeWidth="3"/>
  <Tab x={206} y={506} w={200}>As typed</Tab><Tab x={594} y={574} w={220}>Rewritten</Tab><Step x={744} y={598} n={2}/>
  <Box x={52} y={676} w={308} h={116} fill={colour.pink}/><Text x={206} y={726} size={29} bold>What about</Text><Text x={206} y={766} size={29} bold>at night?</Text>
  <Box x={440} y={646} w={308} h={146} fill={colour.pink}/><rect x="456" y="660" width="276" height="56" rx="10" fill={colour.yellow}/><Text x={594} y={699} size={29} bold>Can I claim a taxi</Text><Text x={594} y={760} size={29} bold>at night?</Text>
  <Found x={206} name="Night shifts" ok={false}/><Found x={594} name="Taxi rule" ok/>
 </Picture>
}
