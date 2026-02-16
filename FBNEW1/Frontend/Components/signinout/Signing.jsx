import React, { useState } from 'react'
import axios from 'axios'

function Signing() {
const[Email,setEmail]=useState("")
const[Password,setPassword]=useState("")
    
const submithandler=async(e)=>{
    e.preventDefault()
    console.log(`Email is ${Email} Password is ${Password}`)

    try{
       await  axios.post("http://localhost:5000/signin",{Email2:Email,Password2:Password})
        console.log("data send from signin")
    }
    catch(err){
        console.log("signin error is ",err)
    }
}

    return (
        <>
        <form onSubmit={submithandler}>
           <div>Enter Email    <input type="text" name="" id=""    value={Email} onChange={(e)=>{setEmail(e.target.value)}}/></div>
           <div>Enter Password <input type="password" name="" id=""  value={Password} onChange={(e)=>{setPassword(e.target.value)}}/></div>
            <input type="submit" name="" id="" />
        </form>
        </>
    )
}

export default Signing
