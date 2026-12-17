import React from 'react'
import "./Chart.css"
import {
    Line,
    ResponsiveContainer,
    XAxis,
    LineChart,
    CartesianGrid,
    Tooltip,
} from 'recharts';
function Chart({title,data,dataKey,grid}) {
  return (
    
    <div className='chart'>
        <h3 className='chartTitle'>{title}</h3>
        <ResponsiveContainer width="100%" aspect={4}>
            <LineChart data={data}>
                <XAxis dataKey="name" stroke="#5550bd"/>
                <Line dataKey={dataKey} type="monotone" stroke="#5550bd"/>
                <Tooltip/>
                {grid && <CartesianGrid stroke="#e0dfdf" strokeDasharray="10"/>}
            </LineChart>
        </ResponsiveContainer>
    </div>
  )
}

export default Chart