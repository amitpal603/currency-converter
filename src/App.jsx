import React, { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [data,setData] = useState([])

  const apiKey = "a9fafd32527f786e5cd5c09f"
  const currencyData = async() => {
    try {
     const res = await axios.get(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/INR`)
     setData(res)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(()=> {
    currencyData()
  },[])
  console.log(data);
  
  return (
    <div>
     <h1 className=' text-3xl text-red-600'>Currency Converter</h1>
    </div>
  )
}

export default App
