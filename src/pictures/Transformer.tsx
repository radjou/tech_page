import {Arrow,Box,Cells,colour,ink,Picture,Step,Tab,Text} from './kit'
const word=(x:number,y:number,w:number,t:string,fill:string)=><g key={t+x}><Box x={x} y={y} w={w} h={64} fill={fill}/><Text x={x+w/2} y={y+42} size={29} bold>{t}</Text></g>
/** Where “it” looks. Line widths follow the lesson's shares of attention. */
export function Attention({y=0}:{y?:number}){
 const link=(x:number,share:number,fill:string,bx:number,by:number)=><g key={x}><path d={`M400 ${y+272}C400 ${y+190} ${x} ${y+180} ${x} ${y+88}`} fill="none" stroke={ink} strokeWidth={share/2.6+7}/><path d={`M400 ${y+272}C400 ${y+190} ${x} ${y+180} ${x} ${y+88}`} fill="none" stroke={fill} strokeWidth={share/2.6+2}/><rect x={bx-41} y={by+y-23} width="82" height="46" rx="23" fill={fill} stroke={ink} strokeWidth="3"/><Text x={bx} y={by+y+10} size={27} bold>{share}%</Text></g>
 return <g>{link(214,11,colour.sky,224,166)}{link(372,6,colour.sky,368,136)}{link(640,79,colour.yellow,590,182)}
  {word(48,y+20,76,'The',colour.paper)}{word(136,y+20,156,'manager',colour.sky)}{word(304,y+20,150,'rejected',colour.sky)}{word(466,y+20,76,'the',colour.paper)}{word(554,y+20,172,'invoice',colour.yellow)}
  <path d={`M364 ${y+304}H334`} stroke={ink} strokeWidth="8"/><rect x="60" y={y+281} width="70" height="46" rx="23" fill={colour.sky} stroke={ink} strokeWidth="3"/><Text x={95} y={y+314} size={27} bold>4%</Text>
  {word(142,y+272,192,'because',colour.sky)}{word(364,y+272,72,'it',colour.pink)}{word(452,y+272,92,'was',colour.paper)}<rect x="560" y={y+272} width="72" height="64" rx="14" fill="none" stroke={ink} strokeWidth="3" strokeDasharray="9 7"/><Text x={596} y={y+316} size={34} bold>?</Text></g>
}
const slab=(y:number,fill:string)=><g key={y} stroke={ink} strokeWidth="3" strokeLinejoin="round"><path d={`M62 ${y+38}v22l140 38l140 -38v-22l-140 38z`} fill="#7a4de0"/><path d={`M62 ${y+38}L202 ${y}L342 ${y+38}L202 ${y+76}Z`} fill={fill}/></g>
export function TransformerPicture(){
 return <Picture title="How a transformer works" background="#5cc8ff" height={1090} description="Each word becomes a list of numbers with its position. Attention then lets each word look at the others: in “The manager rejected the invoice because it was”, the word it gives 79% of its attention to invoice, 11% to manager, 6% to rejected and 4% to because. This repeats in many layers. At the end the model predicts the next word: wrong 62%, late 25%, paid 13%. All figures are examples.">
  <Text x={400} y={84} size={52} bold>How a Transformer Works</Text>
  {word(62,140,156,'invoice',colour.yellow)}<Arrow points={[[222,172],[270,172]]}/>
  <Cells x={282} y={142} values={['.2','.7','.1','.5']} w={56} h={60} size={26} fill={colour.paper}/>
  <Text x={534} y={186} size={44} bold>+</Text><Box x={564} y={140} w={174} h={64} fill={colour.mint} r={32}/><Text x={651} y={182} size={28} bold>5th word</Text>
  <Step x={322} y={240} n={1}/><Text x={350} y={250} size={27} bold anchor="start">Numbers</Text><Step x={594} y={240} n={2}/><Text x={622} y={250} size={27} bold anchor="start">Order</Text>

  <rect x="28" y="316" width="744" height="396" rx="24" fill="#d9f2ff" stroke={ink} strokeWidth="3"/><Tab x={400} y={292} w={508}>Attention: what does “it” mean?</Tab><Step x={122} y={316} n={3}/>
  <Attention y={352}/>

  <Arrow points={[[202,714],[202,762]]}/>
  {[892,850,808,766].map((y,i)=>slab(y,['#a98af5','#b89cf8',colour.violet,'#e3d6ff'][i]))}
  <Step x={62} y={1030} n={4}/><Text x={92} y={1040} size={27} bold anchor="start">Repeat in layers</Text>
  <Arrow points={[[348,872],[404,872]]}/>
  <Box x={416} y={764} w={328} h={218} fill={colour.paper}/>{([['wrong',62],['late',25],['paid',13]] as const).map(([t,p],i)=><g key={t}><Text x={434} y={816+i*62} size={27} bold anchor="start">{t}</Text><rect x={530} y={788+i*62} width={p*2.1} height="40" rx="7" fill={i?colour.sky:colour.yellow} stroke={ink} strokeWidth="3"/><Text x={540+p*2.1} y={817+i*62} size={26} bold anchor="start">{p}%</Text></g>)}
  <Step x={448} y={1030} n={5}/><Text x={478} y={1040} size={27} bold anchor="start">Predict next word</Text>
 </Picture>
}
