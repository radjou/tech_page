import {createContext,useContext,type ReactNode} from 'react'
import '@fontsource/lexend/latin-500.css'
import '@fontsource/lexend/latin-700.css'
import './pictures.css'
// Shared drawing parts. Every picture is 800 units wide, so text of 25 units or more stays readable on a phone.
export const ink='#14161f'
export const colour={paper:'#ffffff',yellow:'#ffe14d',pink:'#ff9fc4',mint:'#7ff0b2',sky:'#bfe0ff',violet:'#c9b2ff',orange:'#ffab6b',red:'#e8274b'}
/** A lesson uses this to place its picture beside the text, together with its video. */
export const PictureFrame=createContext<((picture:ReactNode)=>ReactNode)|null>(null)
export function Picture({title,description,background,height,children}:{title:string;description:string;background:string;height:number;children:ReactNode}){
 const frame=useContext(PictureFrame)
 const picture=<figure className="picture"><svg viewBox={'0 0 800 '+height} role="img" aria-label={title+'. '+description}><rect x="2" y="2" width="796" height={height-4} rx="40" fill={background} stroke={ink} strokeWidth="3"/>{children}</svg></figure>
 return <>{frame?frame(picture):picture}</>
}
export function Text({x,y,size=27,bold,anchor='middle',fill=ink,children}:{x:number;y:number;size?:number;bold?:boolean;anchor?:'start'|'middle'|'end';fill?:string;children:ReactNode}){
 return <text x={x} y={y} fontSize={size} fontWeight={bold?700:500} textAnchor={anchor} fill={fill}>{children}</text>
}
export function Box({x,y,w,h,fill,r=14,dashed}:{x:number;y:number;w:number;h:number;fill:string;r?:number;dashed?:boolean}){
 return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={ink} strokeWidth={dashed?2:3} strokeDasharray={dashed?'9 8':undefined}/>
}
/** An arrow through the given points, with rounded corners and a solid head. */
export function Arrow({points,dashed,width=4,fill=ink,head=1}:{points:[number,number][];dashed?:boolean;width?:number;fill?:string;head?:number}){
 const n=points.length,[ex,ey]=points[n-1],[px,py]=points[n-2],a=Math.atan2(ey-py,ex-px),L=20*head,W=10*head
 const back:[number,number]=[ex-L*.8*Math.cos(a),ey-L*.8*Math.sin(a)]
 const p=[...points.slice(0,-1),back]
 let d='M'+p[0].join(' ')
 for(let i=1;i<p.length-1;i++){const [x,y]=p[i],[ax,ay]=p[i-1],[bx,by]=p[i+1],r=18,u=Math.hypot(ax-x,ay-y),v=Math.hypot(bx-x,by-y);d+=` L${x+(ax-x)/u*r} ${y+(ay-y)/u*r} Q${x} ${y} ${x+(bx-x)/v*r} ${y+(by-y)/v*r}`}
 d+=' L'+back.join(' ')
 const h=[[ex,ey],[ex-L*Math.cos(a)-W*Math.sin(a),ey-L*Math.sin(a)+W*Math.cos(a)],[ex-L*Math.cos(a)+W*Math.sin(a),ey-L*Math.sin(a)-W*Math.cos(a)]]
 return <g><path d={d} fill="none" stroke={fill} strokeWidth={width} strokeDasharray={dashed?'11 9':undefined} className={dashed?'picture-flow':undefined}/><polygon points={h.map(q=>q.join(',')).join(' ')} fill={fill}/></g>
}
export function Step({x,y,n}:{x:number;y:number;n:number}){
 return <g><circle cx={x} cy={y} r="19" fill={colour.red} stroke={ink} strokeWidth="2.5"/><Text x={x} y={y+9} size={25} bold fill="#fff">{n}</Text></g>
}
export function Lines({x,y,widths,gap=14,stroke=ink}:{x:number;y:number;widths:number[];gap?:number;stroke?:string}){
 return <g stroke={stroke} strokeWidth="4" strokeLinecap="round">{widths.map((w,i)=><path key={i} d={`M${x} ${y+i*gap}h${w}`}/>)}</g>
}
export function Page({x,y,w=92,h=118,fill=colour.paper,children}:{x:number;y:number;w?:number;h?:number;fill?:string;children?:ReactNode}){
 const f=24
 return <g strokeLinejoin="round"><path d={`M${x} ${y}h${w-f}l${f} ${f}v${h-f}h${-w}z`} fill={fill} stroke={ink} strokeWidth="3"/><path d={`M${x+w-f} ${y}v${f}h${f}z`} fill={colour.sky} stroke={ink} strokeWidth="3"/>{children}</g>
}
export function Cylinder({x,y,w,h,fill,band}:{x:number;y:number;w:number;h:number;fill:string;band?:string}){
 const ry=17,third=(h-ry)/3,ring=(t:number)=>`M${x} ${y+ry+t}a${w/2} ${ry} 0 0 0 ${w} 0`
 return <g stroke={ink} strokeWidth="3"><path d={`M${x} ${y+ry}v${h-ry}a${w/2} ${ry} 0 0 0 ${w} 0v${-(h-ry)}`} fill={fill}/>{band&&<path d={`M${x} ${y+ry+third}a${w/2} ${ry} 0 0 0 ${w} 0v${third}a${w/2} ${ry} 0 0 1 ${-w} 0z`} fill={band}/>}<path d={ring(third)} fill="none"/><path d={ring(third*2)} fill="none"/><ellipse cx={x+w/2} cy={y+ry} rx={w/2} ry={ry} fill={fill}/><ellipse cx={x+w/2} cy={y+ry} rx={w/2} ry={ry} fill="#fff" opacity=".45"/></g>
}
export function Cells({x,y,values,w=46,h=38,fill,size=20}:{x:number;y:number;values:string[];w?:number;h?:number;fill:string;size?:number}){
 return <g>{values.map((v,i)=><g key={i}><rect x={x+i*w} y={y} width={w} height={h} fill={fill} stroke={ink} strokeWidth="2.5"/><Text x={x+i*w+w/2} y={y+h/2+size*.36} size={size}>{v}</Text></g>)}</g>
}
/** A brain drawn as a circuit: the sign for a language model. */
export function Brain({x,y,s=1}:{x:number;y:number;s?:number}){
 const half="M-3 -40C-14 -50 -31 -44 -32 -31C-46 -29 -51 -14 -43 -4C-53 7 -46 24 -33 26C-31 41 -13 46 -3 36Z"
 return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">{[1,-1].map(m=><g key={m} transform={`scale(${m} 1)`}><path d={half} fill={colour.pink}/><path d="M-3 -18H-16V-27M-3 4H-28M-3 20H-15V28" fill="none"/>{[[-16,-29],[-30,4],[-15,30]].map(([a,b])=><circle key={a} cx={a} cy={b} r="4" fill="#fff" strokeWidth="2.6"/>)}</g>)}</g>
}
export function Lens({x,y,s=1}:{x:number;y:number;s?:number}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeLinecap="round"><path d="M22 22L44 44" strokeWidth="15"/><path d="M24 24L43 43" strokeWidth="8" stroke={colour.orange}/><circle r="29" fill={colour.sky} strokeWidth="4"/><path d="M-16 -7A18 18 0 0 1 -3 -18" fill="none" stroke="#fff" strokeWidth="5"/></g>
}
export function Person({x,y,s=1}:{x:number;y:number;s?:number}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><path d="M-46 70C-46 38 -28 26 0 26S46 38 46 70Z" fill="#2fb873"/><path d="M-13 14V30Q0 42 13 30V14Z" fill="#c98256"/><path d="M-26 -14C-26 8 -14 22 0 22S26 8 26 -14C26 -34 -26 -34 -26 -14Z" fill="#dd9a6c"/><path d="M-29 -8C-36 -42 -12 -50 4 -47C26 -48 35 -28 29 -8C26 -20 18 -25 6 -24C-8 -20 -22 -24 -29 -8Z" fill="#2a2130"/><g fill="none"><circle cx="-11" cy="-5" r="8" fill="#fff"/><circle cx="11" cy="-5" r="8" fill="#fff"/><path d="M-3 -5H3M-7 10Q0 16 7 10"/></g><circle cx="-10" cy="-5" r="1.5" fill={ink}/><circle cx="12" cy="-5" r="1.5" fill={ink}/></g>
}
export function Scissors({x,y,s=1,turn=0}:{x:number;y:number;s?:number;turn?:number}){
 return <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} stroke={ink} strokeWidth="3" strokeLinejoin="round">{[1,-1].map(m=><g key={m} transform={`scale(1 ${m})`}><path d="M-6 -3L58 16Q66 20 58 22L-10 6Z" fill="#e9eef7"/><path d="M-6 6L-22 -8" strokeWidth="9" strokeLinecap="round"/><circle cx="-32" cy="-17" r="14" fill="none" strokeWidth="14"/><circle cx="-32" cy="-17" r="14" fill="none" stroke={colour.red} strokeWidth="8"/></g>)}<circle r="4.5" fill={ink}/></g>
}
export function Mark({x,y,ok}:{x:number;y:number;ok:boolean}){
 return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx={x} cy={y} r="30" fill={ok?'#12864f':colour.red} stroke={ink} strokeWidth="3"/><path d={ok?`M${x-13} ${y+1}l9 10l17 -20`:`M${x-10} ${y-10}l20 20m0 -20l-20 20`} stroke="#fff" strokeWidth="7"/></g>
}
/** A black label that sits on the edge of a panel. */
export function Tab({x,y,w,children}:{x:number;y:number;w:number;children:ReactNode}){
 return <g><rect x={x-w/2} y={y} width={w} height="48" rx="24" fill={ink}/><Text x={x} y={y+33} size={27} bold fill="#fff">{children}</Text></g>
}
