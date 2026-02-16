import React, { useEffect, useState } from 'react'
import axios from 'axios'

function CreateAccount() {
  const[Email,setEmail]=useState("")
  const[Password,setPassword]=useState("")
  const[dbarray,setdbarray]=useState([])

  useEffect(()=>{
    axios.get("http://localhost:5000/")
    .then((res)=>{
      console.log("res data is ",res.data)
    })
    .catch((err)=>{
      console.log("error is ",err)
    })
  },[])
  
const submithandler=async(e)=>{
  e.preventDefault()
  console.log("Email is ",Email)
  console.log("Password is ",Password)
setdbarray([...dbarray,Email])
  try{
   await axios.post("http://localhost:5000/CreateAccount",{Email1:Email,Password1:Password,dba:dbarray})
    console.log("data is send")
  }
  catch(err){
    console.log("data not send")
  }


  
}
  
  return (
    
    <div className='flex justify-around '>
      <form onSubmit={submithandler} className='flex flex-col justify-around p-2 bg-red-500 border border-white rounded h-30 w-100'>
      <div value={Email} onChange={(e)=>{setEmail(e.target.value)}} className='flex justify-around'>Enter Email<input type="text" className='border border-white rounded' /></div>
      <div value={Password} onChange={(e)=>{setPassword(e.target.value)}} className='flex justify-around'>Enter Password<input type="password"  className='border border-white rounded'/></div>
      <input type="submit" />
    </form>
    </div>
  )
}

export default CreateAccount
