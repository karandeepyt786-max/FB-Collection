import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import {Link} from 'react-router-dom'
import { GiRamProfile } from "react-icons/gi";


function Nav() {

const [NavNames,setNavNames]= useState([]) 
const [Logo,setLogo]= useState("") 

useEffect(()=>{ 
  axios.get("http://localhost:5000/FrontendData/NavNames") 
  .then((res)=>{setNavNames(res.data.NavNames)})
},[])

useEffect(()=>{ 
  axios.get("http://localhost:5000/FrontendData/NavNames") 
  .then((res)=>{setLogo(res.data.Logo)})
},[])



  
  return (
    <div className='flex items-center justify-between w-full p-2 px-2 bg-gray-900 border-b-2 border-b-white'>
    <div className=''><GiRamProfile size={24}/></div>
  <div className='flex gap-5'>
    {
      NavNames.map((ite,ind)=>(
       <Link to={`${ite.path}`}>{ite.name}</Link>
      ))
    }
   </div>

    </div>
  )
}

export default Nav
