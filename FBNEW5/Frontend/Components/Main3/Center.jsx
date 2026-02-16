import React, { useEffect, useState } from 'react'
import axios from 'axios'
function Center() {

    const[Array,setArray]=useState([])
    const[MainArrayNames,setMainArrayNames]=useState([])

     useEffect(()=>{
axios.get("http://localhost:5000/Home/Names")
.then((res)=>{
    setMainArrayNames(res.data.MainArrayNames)
})
.catch((err)=>{
    console.log(err)
})
    },[])

  useEffect(()=>{
axios.get("http://localhost:5000/Home/SendMainOrderImg")
.then((res)=>{setArray(res.data)})
.catch((err)=>{console.log(err)})
  },[])

  return (
    <div className='w-[70%] bg-black border-2 flex-wrap gap-10 border-white flex justify-around pt-10'>
{
    Array.map((ite,inde)=>(
<>
      <div className='flex flex-col items-center'>
          <img src={`http://localhost:5000/SendMainOrderImg/${ite}`} className='w-10 h-10 rounded' alt="" />
<h1>{MainArrayNames[inde].name}</h1>
      </div>
</>    ))
}


    </div>
  )
}

export default Center
