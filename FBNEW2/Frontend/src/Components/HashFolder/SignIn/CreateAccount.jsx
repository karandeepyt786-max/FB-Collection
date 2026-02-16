import React, { useEffect, useState } from "react";
import { useSearchParams ,Link } from "react-router-dom";
import axios from 'axios'


function CreateAccount() {

const [Email,setEmail]=useState("")
const [Password,setPassword]=useState("")

  


const submithandler=async(e)=>{
e.preventDefault()  

if(Email.endsWith("@gmail.com")){
  if(Email.trim() && Password.trim()){
try{
  await axios.post("http://localhost:5000/createaccount",{Email:Email,Password:Password},{withCredentials:true})
 setEmail("")
  setPassword("")
}
catch(err){
  console.error("error is ",err)
}
}
else{
  alert("fill Email and Password Box")
}
}
else{
  alert("end with @gmail.com")
}
 setEmail("")
  setPassword("")
}
  
  return (
    <div className=" w-[100%] h-[93vh] flex justify-center items-center">
      <form onSubmit={submithandler} className="flex flex-col items-center justify-center gap-4 border-2 border-white rounded h-50 w-100">
        <div className="flex gap-4">
          <div className="flex flex-col gap-2">
            <div>Enter your Email</div>
            <div>Enter your Password</div>
          </div>

          <div className="flex flex-col gap-2 ">
            <div className="border-2 border-white rounded">
              <input type="Email" value={Email} onChange={(e)=>{setEmail(e.target.value)}} />
            </div>
            <div className="border-2 border-white rounded">
              <input  type="Password" value={Password} onChange={(e)=>{setPassword(e.target.value)}} />
            </div>
          </div>
        </div>
        <div>
          <input 
            type="submit"
            className="w-40 px-3 py-1 bg-red-500 rounded cursor-pointer "
            name=""
            id=""
          />
        </div>
    <Link to={"/Signin"}>Signin Account</Link>
      </form>                                             
    </div>
  );
}

export default CreateAccount;
