import {Arrow,Box,colour,ink,Lens,Lines,Page,Picture,Step,Tab,Text} from './kit'
const junk='#ffb3bd'
/** The rule split across two raw pages, and the same rule in one clean piece with its label. */
export function MessyToClean({y}:{y:number}){
 const raw=(x:number,top:number,n:string,line:string)=><Page x={x} y={top} w={236} h={176} fill={colour.paper}><rect x={x+14} y={top+14} width="150" height="34" rx="6" fill={junk} stroke={ink} strokeWidth="2.5"/><Text x={x+89} y={top+40} size={25} bold>Header</Text><rect x={x+14} y={top+62} width="208" height="46" rx="6" fill={colour.yellow} stroke={ink} strokeWidth="2.5"/><Text x={x+118} y={top+94} size={26} bold>{line}</Text><rect x={x+65} y={top+124} width="106" height="36" rx="6" fill={junk} stroke={ink} strokeWidth="2.5"/><Text x={x+118} y={top+151} size={25} bold>{n}</Text></Page>
 return <g>{raw(48,y,'18','Taxis from')}{raw(48,y+196,'19','10 pm to 6 am')}
  <Arrow points={[[298,y+186],[378,y+186]]} width={7} head={1.3}/>
  <Box x={390} y={y+66} w={362} h={240} r={18} fill={colour.paper}/><Text x={416} y={y+114} size={34} bold anchor="start">Taxis</Text><rect x="410" y={y+134} width="322" height="60" rx="8" fill={colour.yellow} stroke={ink} strokeWidth="3"/><Text x={571} y={y+173} size={27} bold>From 10 pm to 6 am</Text><Lines x={416} y={y+216} widths={[300,210]} gap={20}/>
  <Box x={450} y={y+272} w={242} h={62} r={31} fill={colour.mint}/><Text x={571} y={y+312} size={27} bold>Pages 18 to 19</Text></g>
}
export function PreparingPicture(){
 return <Picture title="How to prepare documents" background="#93a4ff" height={1000} description="On the left, two raw pages, 18 and 19. Each has a header and a page number, and the taxi rule is split between them. On the right, the clean text: the heading Taxis, the whole rule “From 10 pm to 6 am”, and a label, pages 18 to 19. The four steps are read, clean, remove copies and label.">
  <Text x={400} y={88} size={54} bold>Preparing Documents</Text>
  <rect x="28" y="152" width="744" height="448" rx="24" fill="#7488f5" stroke={ink} strokeWidth="3"/><Tab x={155} y={128} w={200}>Raw pages</Tab><Tab x={571} y={128} w={200}>Clean text</Tab>
  <MessyToClean y={202}/>
  {(['Read','Clean','No copies','Label'] as const).map((t,i)=>{const x=28+i*189,c=x+88;return <g key={t}><Box x={x} y={656} w={177} h={296} r={22} fill={[colour.sky,junk,colour.orange,colour.mint][i]}/><Step x={c} y={656} n={i+1}/><Text x={c} y={916} size={30} bold>{t}</Text>
   {i===0&&<><Page x={c-46} y={712} w={84} h={108}><Lines x={c-32} y={758} widths={[56,56,34]} gap={17}/></Page><Lens x={c+22} y={812} s={.95}/></>}
   {i===1&&<><Page x={c-50} y={712} w={100} h={130}><rect x={c-36} y={728} width="48" height="18" rx="3" fill={junk} stroke={ink} strokeWidth="2"/><Lines x={c-36} y={770} widths={[72,72,48]} gap={17}/></Page><path d={`M${c-62} 752L${c+34} 722`} stroke={colour.red} strokeWidth="9" strokeLinecap="round"/></>}
   {i===2&&<><Page x={c-2} y={708} w={66} h={86} fill="#e8d2bd"/><Page x={c-62} y={756} w={76} h={98} fill={colour.yellow}><Lines x={c-50} y={802} widths={[52,52]} gap={18}/></Page><path d={`M${c+14} 736l34 34m0 -34l-34 34`} stroke={colour.red} strokeWidth="9" strokeLinecap="round"/></>}
   {i===3&&<g strokeLinejoin="round"><path d={`M${c-62} 782l36 -42h90v84h-90z`} fill={colour.paper} stroke={ink} strokeWidth="3.5"/><circle cx={c-30} cy={782} r="8" fill={ink}/><Text x={c+22} y={794} size={34} bold>18</Text></g>}</g>})}
 </Picture>
}
