import React from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import {Link} from  'react-router-dom'
function Center() {

 const [HomeNavImages,setHomeNavImages]=useState([]) 
 const [HomeNavNames,setHomeNavNames]=useState([]) 

useEffect(()=>{
axios.get("http://localhost:5000/FrontendData/SendHomeNavImages")
.then((res)=>{
  setHomeNavImages(res.data.images),
  setHomeNavNames(res.data.Names)
})
.catch((err)=>{console.log("images error is ",err)})
},[])

  return (
    <div className='bg-gray-900 w-15/20'>
      <div className='flex items-center justify-center gap-10'>
     {
      HomeNavImages.map((ite,inde)=>(
        <>
        <Link to={`${HomeNavNames[inde]}`}>
        
        <div key={inde} className='flex flex-col items-center justify-center w-20 h-20 gap-1 rounded '>
          
          <img className="w-10 h-10" src={`http://localhost:5000/HomeNavImages/${ite}`} alt="" />
        <h1>{HomeNavNames[inde]}</h1>
        </div>
        </Link>
        
       </>
      ))
     } 
      </div>
      
    </div>
  )
}

export default Center
