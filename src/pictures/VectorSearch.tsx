import {Arrow,Box,colour,ink,Picture,Step,Text} from './kit'
// A tiny real HNSW-style search: the path below is computed, not drawn by hand.
type P=[number,number]
const nodes:P[]=[[.06,.3],[.2,.75],[.17,.12],[.33,.42],[.36,.88],[.46,.14],[.52,.62],[.62,.35],[.64,.9],[.75,.12],[.77,.6],[.9,.34],[.93,.8]]
const layers=[[0,6,9],[0,1,3,5,6,8,9,11],nodes.map((_,i)=>i)]
const question:P=[.72,.6]
const gap=(a:P,b:P)=>Math.hypot((a[0]-b[0])*2.6,a[1]-b[1])
const links=layers.map(ids=>{const out=new Set<string>();for(const i of ids)[...ids].filter(j=>j!==i).sort((a,b)=>gap(nodes[i],nodes[a])-gap(nodes[i],nodes[b])).slice(0,2).forEach(j=>out.add(Math.min(i,j)+'-'+Math.max(i,j)));return [...out].map(s=>s.split('-').map(Number))})
const paths=(()=>{let at=0;return links.map(ls=>{const path=[at];for(;;){const near=ls.filter(l=>l.includes(at)).map(([a,b])=>a===at?b:a).sort((a,b)=>gap(nodes[a],question)-gap(nodes[b],question))[0];if(near===undefined||gap(nodes[near],question)>=gap(nodes[at],question))break;at=near;path.push(at)}return path})})()
const fills=['#ffe9a8','#ffdc80','#fff6d8']
export function Layers({top=[134,342,550]}:{top?:number[]}){
 const at=([u,v]:P,l:number):P=>[60+(1-v)*110+u*560,top[l]+v*150]
 const corner=(l:number)=>[[0,0],[1,0],[1,1],[0,1]].map(p=>at([p[0]*1.06-.03,p[1]*1.12-.06],l).join(',')).join(' ')
 return <g>{[0,1,2].map(l=>{const path=paths[l],q=at(question,l)
  return <g key={l}><polygon points={corner(l)} transform="translate(0 12)" fill="#c98a12" stroke={ink} strokeWidth="3" strokeLinejoin="round"/><polygon points={corner(l)} fill={fills[l]} stroke={ink} strokeWidth="3" strokeLinejoin="round"/>
   {links[l].map(([a,b])=><path key={a+'-'+b} d={`M${at(nodes[a],l).join(' ')}L${at(nodes[b],l).join(' ')}`} stroke="#8c7a45" strokeWidth="3"/>)}
   {path.slice(1).map((n,i)=>{const a=at(nodes[path[i]],l),b=at(nodes[n],l),d=Math.hypot(b[0]-a[0],b[1]-a[1]);return <Arrow key={n} points={[a,[b[0]-(b[0]-a[0])/d*17,b[1]-(b[1]-a[1])/d*17]]} width={8} head={1.3} fill={colour.red}/>})}
   {layers[l].map(n=>{const [x,y]=at(nodes[n],l),hot=path.includes(n),end=l===2&&n===path[path.length-1];return <circle key={n} cx={x} cy={y} r={end?17:hot?14:11} fill={end?colour.mint:hot?colour.red:colour.sky} stroke={ink} strokeWidth="3"/>})}
   <g transform={`translate(${q.join(' ')})`}><path d="M0 0C-7 -14 -20 -22 -20 -38A20 20 0 0 1 20 -38C20 -22 7 -14 0 0Z" fill={colour.pink} stroke={ink} strokeWidth="3"/><Text x={0} y={-28} size={27} bold>?</Text></g></g>})}
  {[0,1].map(l=>{const n=paths[l][paths[l].length-1],a=at(nodes[n],l),b=at(nodes[n],l+1);return <Arrow key={l} points={[[a[0],a[1]+14],[b[0],b[1]-17]]} width={6} head={1.2} dashed fill={colour.red}/>})}</g>
}
export function VectorSearchPicture(){
 return <Picture title="How vector search stays fast" background="#ffc83d" height={1090} description="HNSW keeps the stored vectors in layers. The search starts in the top layer, which has a few vectors and long links, and moves closer to the question. It drops a layer and repeats. In the bottom layer, which holds every vector, it reaches the closest one. In the lesson's test, exact search compared 100,000 vectors for each question and HNSW compared about 630, with 99.9% of the true matches found.">
  <Text x={400} y={86} size={56} bold>Fast Vector Search</Text>
  <Layers/>
  {[134,342,550].map((y,i)=><Step key={y} x={44} y={y+8} n={i+1}/>)}
  <Box x={40} y={734} w={720} h={56} fill={ink} r={28}/><circle cx="76" cy="762" r="13" fill={colour.pink} stroke="#fff" strokeWidth="2.5"/><Text x={98} y={772} size={26} bold anchor="start" fill="#fff">Question</Text><circle cx="280" cy="762" r="13" fill={colour.red} stroke="#fff" strokeWidth="2.5"/><Text x={302} y={772} size={26} bold anchor="start" fill="#fff">Search path</Text><circle cx="528" cy="762" r="13" fill={colour.mint} stroke="#fff" strokeWidth="2.5"/><Text x={550} y={772} size={26} bold anchor="start" fill="#fff">Closest match</Text>
  <Box x={28} y={816} w={744} h={246} fill="#fff6d8" r={24}/>
  <Text x={56} y={864} size={29} bold anchor="start">Vectors compared per question</Text>
  <Text x={56} y={920} size={28} bold anchor="start">Exact</Text><rect x="170" y="890" width="574" height="44" rx="8" fill={colour.orange} stroke={ink} strokeWidth="3"/><Text x={724} y={922} size={28} bold anchor="end">100,000</Text>
  <Text x={56} y={982} size={28} bold anchor="start">HNSW</Text><rect x="170" y="952" width="6" height="44" fill={colour.red} stroke={ink} strokeWidth="2"/><Text x={192} y={984} size={28} bold anchor="start">about 630</Text>
  <Box x={370} y={952} w={374} h={48} r={24} fill="#12864f"/><Text x={557} y={985} size={27} bold fill="#fff">99.9% of matches found</Text>
  <Text x={400} y={1040} size={25}>From this lesson’s own test</Text>
 </Picture>
}
