import React, { useEffect, useState } from 'react'
import axios from 'axios'

import { GiRamProfile } from "react-icons/gi";

function Nav() {
    const[data,setdata]=useState([])
    const[Logo,setLogo]=useState("")
    useEffect(()=>{
axios.get("http://localhost:5000/Home/Names")
.then((res)=>{
    setdata(res.data.NavNames)
})
.catch((err)=>{
    console.log(err)
})
    },[])


    useEffect(()=>{
axios.get("http://localhost:5000/Home/Logo")
.then((res)=>{
    setLogo(res.data[0])
})
.catch((err)=>{
    console.log(err)
})
    },[])


    
  return (
    <>
  <div className='flex justify-between w-full h-10 px-5 overflow-hidden bg-black '>
    {/* <img src={`http://localhost:5000/logo/${Logo}`} className='h-10' alt="" /> */}
    <GiRamProfile className='h-10'/>
 <div className='flex flex-wrap justify-around w-auto gap-10 [@media(max-width:394px)]:pt-2 items-center-safe '>
       {
data.map((ite,inde)=>(
    <h1>{ite.Name}</h1>
))
    }</div>
    </div>
    </>
  )
}

export default Nav
