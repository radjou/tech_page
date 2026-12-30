import {Arrow,Box,Cells,colour,ink,Picture,Step,Text} from './kit'
// Angles are true to the lesson's example: similarity 0.99 is about 8 degrees, 0.34 is about 70 degrees.
const O:[number,number]=[400,1026]
const at=(deg:number,r:number):[number,number]=>[O[0]+r*Math.cos(deg*Math.PI/180),O[1]-r*Math.sin(deg*Math.PI/180)]
const wedge=(a:number,b:number,r:number)=>`M${O.join(' ')}L${at(a,r).join(' ')}A${r} ${r} 0 0 1 ${at(b,r).join(' ')}Z`
export function TextToVector(){
 return <g>
  <path d="M62 150h196a16 16 0 0 1 16 16v96a16 16 0 0 1 -16 16h-140l-24 26v-26h-32a16 16 0 0 1 -16 -16v-96a16 16 0 0 1 16 -16z" fill={colour.pink} stroke={ink} strokeWidth="3" strokeLinejoin="round"/>
  <Text x={160} y={205} size={29} bold>I want my</Text><Text x={160} y={243} size={29} bold>money back</Text>
  <Arrow points={[[278,214],[318,214]]}/>
  <g stroke={ink} strokeWidth="3" strokeLinejoin="round"><path d="M330 160l22 -20h134l-22 20z" fill="#e3d6ff"/><path d="M464 160l22 -20v116l-22 22z" fill="#9f7ff0"/><rect x="330" y="160" width="134" height="118" fill={colour.violet}/></g>
  <g stroke={ink} strokeWidth="2.5">{[185,219,253].flatMap(a=>[202,236].map(b=><path key={a+'-'+b} d={`M358 ${a}L397 ${b}L436 ${a}`} fill="none"/>))}{[185,219,253].map(a=><g key={a}><circle cx="358" cy={a} r="9" fill={colour.yellow}/><circle cx="436" cy={a} r="9" fill={colour.mint}/></g>)}{[202,236].map(b=><circle key={b} cx="397" cy={b} r="9" fill="#fff"/>)}</g>
  <Arrow points={[[488,214],[528,214]]}/>
  <Cells x={540} y={182} values={['0.9','0.1','0.2']} w={72} h={64} size={29} fill={colour.sky}/>
  {([[160,1,'Text'],[400,2,'Embedding model'],[648,3,'Vector']] as const).map(([x,n,t])=><g key={t}><Step x={x} y={334} n={n}/><Text x={x} y={384} size={27} bold>{t}</Text></g>)}
 </g>
}
export function EmbeddingsPicture(){
 return <Picture title="What is an embedding?" background="#ffc83d" height={1090} description="The text “I want my money back” goes into an embedding model, which returns a list of numbers called a vector. Drawn as arrows, the question points almost the same way as the Refund policy page, similarity 0.99. Delivery times and Reset a password point far away, similarity 0.34 each.">
  <Text x={400} y={88} size={54} bold>What Is an Embedding?</Text>

  <TextToVector/>

  <rect x="28" y="430" width="744" height="630" rx="24" fill="#fff6d8" stroke={ink} strokeWidth="3"/>
  <clipPath id="embedding-map"><rect x="30" y="432" width="740" height="626" rx="22"/></clipPath>
  <g clipPath="url(#embedding-map)" stroke="#eadca6" strokeWidth="2" fill="none">{[120,220,320,420,520].map(r=><circle key={r} cx={O[0]} cy={O[1]} r={r}/>)}{[0,24,47,70,110,133,156,180].map(d=><path key={d} d={`M${O.join(' ')}L${at(d,800).join(' ')}`}/>)}</g>
  <Text x={400} y={484} size={36} bold>Similar meaning, same direction</Text><Text x={400} y={522} size={26}>Similarity score: 1 is the closest</Text>
  <path d={wedge(94,86,330)} fill={colour.mint}/>
  <g fill="none" stroke={ink} strokeWidth="3" strokeDasharray="3 8" strokeLinecap="round"><path d={`M${at(162,140).join(' ')}A140 140 0 0 1 ${at(97,140).join(' ')}`}/><path d={`M${at(83,140).join(' ')}A140 140 0 0 1 ${at(26,140).join(' ')}`}/></g>
  <Text x={300} y={880} size={27} bold>0.34</Text><Text x={506} y={880} size={27} bold>0.34</Text>
  <Arrow points={[O,at(164,300)]} width={9} head={1.7} fill="#e4572e"/><Arrow points={[O,at(24,300)]} width={9} head={1.7} fill="#7a4de0"/>
  <Arrow points={[O,at(94,350)]} width={9} head={1.7} fill="#d81e6a"/><Arrow points={[O,at(86,350)]} width={9} head={1.7} fill="#12864f"/>
  <circle cx={O[0]} cy={O[1]} r="13" fill={ink}/>

  <Box x={92} y={548} w={272} h={116} fill={colour.pink}/><Text x={228} y={596} size={28} bold>I want my</Text><Text x={228} y={634} size={28} bold>money back</Text>
  <Box x={436} y={548} w={272} h={116} fill={colour.mint}/><Text x={572} y={592} size={28} bold>Refund policy</Text><Box x={502} y={607} w={140} h={44} r={22} fill="#12864f"/><Text x={572} y={639} size={28} bold fill="#fff">0.99</Text>
  <Box x={50} y={786} w={176} h={120} fill={colour.orange}/>
  <g stroke={ink} strokeWidth="3" strokeLinejoin="round"><rect x="104" y="800" width="42" height="28" fill="#fff"/><path d="M146 808h16l10 10v10h-26z" fill={colour.sky}/><circle cx="118" cy="830" r="6" fill={ink}/><circle cx="158" cy="830" r="6" fill={ink}/></g>
  <Text x={138} y={866} size={26} bold>Delivery</Text><Text x={138} y={894} size={26} bold>times</Text>
  <Box x={574} y={762} w={176} h={120} fill={colour.violet}/>
  <g stroke={ink} strokeWidth="3"><path d="M651 792v-8a11 11 0 0 1 22 0v8" fill="none"/><rect x="644" y="791" width="36" height="25" rx="4" fill={colour.yellow}/><circle cx="662" cy="803" r="3" fill={ink}/></g>
  <Text x={662} y={844} size={26} bold>Reset a</Text><Text x={662} y={871} size={26} bold>password</Text>
 </Picture>
}
