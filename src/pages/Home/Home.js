import React from 'react'
import "./Home.css"
import Features from '../../components/Features/Features'
import Chart from '../../components/Chart/Chart'
import {xAxisData} from '../../Datas'
import Widget from '../../components/Widget/Widget'
function Home() {
  return (
    <div className='home'>
    <Features/> 

    <Widget/>
    <Chart grid title= "Month Sale" data={xAxisData} dataKey="sale"/>
    </div>
  )
}
export default Home