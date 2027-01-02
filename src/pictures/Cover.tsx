import type {ReactNode} from 'react'
import {Arrow,Box,Brain,colour,ink,Lens,Page,Lines,Text} from './kit'
import {Prepare} from './RagPipeline'
import {TextToVector} from './Embeddings'
import {Layers} from './VectorSearch'
import {Chances} from './LlmCall'
import {PolicyPage} from './WhyRag'
import {Attention} from './Transformer'
import {CutPage} from './Chunking'
import {TwoLists} from './HybridSearch'
import {Climb} from './Reranking'
import {Rewrite} from './QueryRewriting'
import {Results} from './MeasuringRetrieval'
import {OneTest} from './TestSet'
import {Claims} from './MeasuringAnswers'
import {Piles} from './FailurePiles'
import {Lane} from './Grounded'
import {MessyToClean} from './Preparing'
import {Arrows} from './Similarity'
// Card pictures. Each is 800 by 400 and reuses the lesson's own drawing where there is one.
const slab=(y:number,fill:string,side:string,label:string)=><g key={label} stroke={ink} strokeWidth="3" strokeLinejoin="round"><path d={`M70 ${y+44}v26l190 44l190 -44v-26l-190 44z`} fill={side}/><path d={`M70 ${y+44}L260 ${y}L450 ${y+44}L260 ${y+88}Z`} fill={fill}/><path d={`M450 ${y+57}h54`} fill="none"/><rect x="504" y={y+28} width="236" height="58" rx="12" fill={fill}/><g stroke="none"><Text x={622} y={y+68} size={31} bold>{label}</Text></g></g>
const bars=(x:number,title:string,values:number[])=><g><Box x={x} y={40} w={320} h={320} fill={colour.paper}/><Text x={x+160} y={88} size={31} bold>{title}</Text>{values.map((v,i)=><g key={i}><rect x={x+40+i*84} y={312-v*1.7} width="72" height={Math.max(v*1.7,3)} fill={i===2?colour.yellow:colour.sky} stroke={ink} strokeWidth="3"/><Text x={x+76+i*84} y={300-v*1.7} size={25} bold>{v}%</Text></g>)}<path d={`M${x+28} 312h264`} stroke={ink} strokeWidth="4"/></g>
const covers:Record<string,[string,ReactNode]>={
 'transformer':['#5cc8ff',<Attention y={22}/>],
 'chunking':['#93a4ff',<CutPage/>],
 'hybrid-search':['#ffc83d',<TwoLists/>],
 'grounded-answers':['#93a4ff',<Lane y={108} found/>],
 'preparing-documents':['#93a4ff',<MessyToClean y={14}/>],
 'similarity-scores':['#ffc83d',<g><rect x="56" y="-20" width="688" height="440" fill="#fff6d8"/><g transform="translate(40 14) scale(.9)"><Arrows o={[98,402]}/></g></g>],
 'rag-test-set':['#c6e84f',<OneTest y={100}/>],
 'measuring-answers':['#c6e84f',<Claims y={68} rows={3}/>],
 'fixing-rag-failures':['#c6e84f',<Piles base={350} h={50}/>],
 'reranking':['#93a4ff',<Climb y={77} rows={4} keep={2}/>],
 'query-rewriting':['#93a4ff',<Rewrite/>],
 'measuring-retrieval':['#c6e84f',<Results y={39} rows={3} gap={118}/>],
 'rag-pipeline':['#93a4ff',<g transform="translate(0 -148)"><Prepare/></g>],
 'embeddings':['#ffc83d',<g transform="translate(0 -70)"><TextToVector/></g>],
 'vector-search':['#ffc83d',<g transform="translate(24 -88) scale(.94)"><Layers top={[-300,136,338]}/></g>],
 'what-happens-when-you-call-an-llm':['#ff9478',<g><Box x={56} y={88} w={230} h={226} fill={colour.violet}/><Brain x={171} y={176} s={1.35}/><Text x={171} y={288} size={30} bold>LLM</Text><Arrow points={[[288,201],[344,201]]}/><Chances x={356} y={88}/></g>],
 'why-rag-exists':['#93a4ff',<g transform="translate(0 -298)"><PolicyPage x={76} y={412}/><Arrow points={[[290,498],[392,498]]}/><Box x={404} y={430} w={320} h={136} fill={colour.violet}/><Brain x={490} y={498} s={1.1}/><Text x={630} y={510} size={36} bold>LLM</Text></g>],
 'rag-from-first-principles':['#7be3b4',<g><Page x={86} y={96}/><Page x={74} y={108}/><Page x={62} y={120}><Lines x={78} y={166} widths={[44,62,62,40]}/></Page><Arrow points={[[194,180],[258,180]]}/><Box x={270} y={104} w={190} h={152} fill={colour.yellow}/><Lens x={357} y={162} s={1.05}/><Text x={365} y={242} size={29} bold>Search</Text><Arrow points={[[462,180],[526,180]]}/><Box x={538} y={104} w={206} h={152} fill={colour.violet}/><Brain x={641} y={164} s={.95}/><Text x={641} y={242} size={29} bold>LLM</Text><Arrow points={[[641,258],[641,326],[478,326]]}/><Box x={270} y={292} w={196} h={68} fill={colour.paper}/><Text x={368} y={336} size={30} bold>Answer</Text></g>],
 'ai-engineering-foundations':['#ff9fc4',<g>{slab(262,colour.sky,'#7fb6ea','Data')}{slab(184,colour.violet,'#9f7ff0','Model')}{slab(106,colour.yellow,'#d9b400','Evaluation')}{slab(28,colour.mint,'#3fbf7d','Application')}</g>],
 'attention-scaling':['#5cc8ff',<g>{bars(56,'Big scores',[0,0,100])}{bars(424,'Scaled down',[9,24,67])}</g>]
}
/** Lessons without their own drawing yet get a plain card with the language model sign. */
const fallback:[string,ReactNode]=['#c9b2ff',<Brain x={400} y={200} s={2.6}/>]
/** Pass a description when the picture explains something on its own page, not on a card. */
export function Cover({id,description}:{id:string;description?:string}){
 const [background,art]=covers[id]||fallback
 return <div className={description?'picture concept-picture':'picture-cover'} style={{background}}><svg viewBox="0 0 800 400" {...description?{role:'img','aria-label':description}:{'aria-hidden':true}}>{art}</svg></div>
}
