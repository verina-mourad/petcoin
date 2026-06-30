import React, { useEffect, useState } from 'react'
import './LineCharts.css'
import Chart from 'react-google-charts'
const LineCharts = ({histrocalData}) => {
    const [data, setdata] = useState([["Date","Price"]])
    useEffect(()=>{
    let dataCoby=[["Date","Price"]]
    if (histrocalData?.prices) {
        histrocalData?.prices.map((item)=>{
            // dataCoby.push([`${new Date(item[0]).toLocaleDateString().slice(0,-5)}`,item[1]])
            dataCoby.push([new Date(item[0]),item[1]])
        })
    }
    setdata(dataCoby)
    },[histrocalData])
  return (
   <Chart chartType='LineChart'
   data={data}
   height='100%'
   legendToggle/>
  )
}

export default LineCharts