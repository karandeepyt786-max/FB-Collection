import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
function Signing() {

const[Email,setEmail]=useState("")
const[Password,setPassword]=useState("")

const sub=async(e)=>{
  e.preventDefault()
  console.log("submit")
try{
  await axios.post("http://localhost:5000/User/LoginUser",{Email:Email,Password:Password},{withCredentials:true})
  console.log("data send")
}
catch(err){
  console.log("error is ",err)
}
}

  return (
   <>
   
   <div>
    <form onSubmit={sub}>
      <input type="text" value={Email}   onChange={(e)=>{setEmail(e.target.value)}}/>
      <input type="text" value={Password} onChange={(e)=>{setPassword(e.target.value)}}/>
      <input type="submit" />
    </form>
   </div>
  <Link to={"/CreateUser"}>CreateUser</Link>
   </>
  )
}

export default Signing
