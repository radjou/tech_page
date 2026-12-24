import {ResponsiveContainer,BarChart,Bar,XAxis,YAxis,Tooltip} from 'recharts'
export default function Analytics({completed,total}:{completed:number;total:number}){
 return <div className="chart" aria-label={completed+' of '+total+' lessons completed'}><ResponsiveContainer width="100%" height={150}><BarChart data={[{name:'Completed',count:completed},{name:'Remaining',count:total-completed}]}><XAxis dataKey="name"/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="count" fill="#287A50" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div>
}
