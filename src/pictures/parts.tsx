import type {ReactNode} from 'react'
import {Box,colour,ink,Text} from './kit'
/** Short names for the parts used many times in the concept pictures. */
export function B({x,y,w,h,f=colour.paper,t,t2,s=29,r=14}:{x:number;y:number;w:number;h:number;f?:string;t?:string;t2?:string;s?:number;r?:number}){
 const m=y+h/2+s*.36
 return <g><Box x={x} y={y} w={w} h={h} fill={f} r={r}/>{t&&<Text x={x+w/2} y={t2?m-s*.62:m} size={s} bold>{t}</Text>}{t2&&<Text x={x+w/2} y={m+s*.62} size={s} bold>{t2}</Text>}</g>
}
export function T({x,y,s=29,a='middle',f=ink,children}:{x:number;y:number;s?:number;a?:'start'|'middle'|'end';f?:string;children:ReactNode}){
 return <Text x={x} y={y} size={s} bold anchor={a} fill={f}>{children}</Text>
}
export function Pill({x,y,w,f=ink,c='#fff',children}:{x:number;y:number;w:number;f?:string;c?:string;children:ReactNode}){
 return <g><rect x={x-w/2} y={y-24} width={w} height="48" rx="24" fill={f} stroke={ink} strokeWidth="3"/><Text x={x} y={y+10} size={27} bold fill={c}>{children}</Text></g>
}
export function Window({x,y,w,h,f=colour.paper,children}:{x:number;y:number;w:number;h:number;f?:string;children?:ReactNode}){
 return <g><Box x={x} y={y} w={w} h={h} fill={f}/><path d={`M${x} ${y+40}V${y+14}a14 14 0 0 1 14 -14H${x+w-14}a14 14 0 0 1 14 14V${y+40}Z`} fill={ink} stroke={ink} strokeWidth="3"/>{[colour.red,colour.yellow,colour.mint].map((c,i)=><circle key={c} cx={x+26+i*26} cy={y+20} r="8" fill={c}/>)}{children}</g>
}
export function Dot({x,y,r=15,f}:{x:number;y:number;r?:number;f:string}){return <circle cx={x} cy={y} r={r} fill={f} stroke={ink} strokeWidth="3"/>}
export function Axes({x,y,w,h}:{x:number;y:number;w:number;h:number}){
 return <g><Box x={x-24} y={y-20} w={w+48} h={h+44} fill={colour.paper}/><path d={`M${x} ${y}V${y+h}H${x+w}`} fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></g>
}
export function Curve({d,f,w=8,dash}:{d:string;f:string;w?:number;dash?:string}){
 return <g fill="none" strokeLinecap="round"><path d={d} stroke={ink} strokeWidth={dash?0:w+5}/><path d={d} stroke={f} strokeWidth={w} strokeDasharray={dash}/></g>
}
export function Gear({x,y,s=1,f=colour.violet}:{x:number;y:number;s?:number;f?:string}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeWidth="3" strokeLinejoin="round"><path d={Array.from({length:8},(_,i)=>{const p=(r:number,a:number)=>{const t=(i*45+a)*Math.PI/180;return (r*Math.cos(t)).toFixed(1)+' '+(r*Math.sin(t)).toFixed(1)};return (i?'L':'M')+p(30,-14)+'L'+p(42,-9)+'L'+p(42,9)+'L'+p(30,14)}).join('')+'Z'} fill={f}/><circle r="13" fill={colour.paper}/></g>
}
export function Tick({x,y,ok=true,r=19}:{x:number;y:number;ok?:boolean;r?:number}){
 const k=r/19
 return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx={x} cy={y} r={r} fill={ok?'#12864f':colour.red} stroke={ink} strokeWidth="3"/><path transform={`translate(${x} ${y}) scale(${k})`} d={ok?'M-8 1l6 6l10 -13':'M-6 -6l12 12m0 -12l-12 12'} stroke="#fff" strokeWidth="5"/></g>
}
/** A small neural network: three inputs, four middle dots, two outputs. */
export function Net({x,y,fills=[colour.yellow,'#fff',colour.mint],line=ink}:{x:number;y:number;fills?:string[];line?:string}){
 const cols=[[40,130,220],[10,86,162,238],[86,174]],gap=150
 return <g transform={`translate(${x} ${y})`}><g stroke={line} strokeWidth="3">{[0,1].flatMap(c=>cols[c].flatMap(a=>cols[c+1].map(b=><path key={c+'-'+a+'-'+b} d={`M${c*gap} ${a}L${(c+1)*gap} ${b}`}/>)))}</g>{cols.flatMap((ys,c)=>ys.map(v=><Dot key={c+'-'+v} x={c*gap} y={v} r={21} f={fills[c]}/>))}</g>
}
