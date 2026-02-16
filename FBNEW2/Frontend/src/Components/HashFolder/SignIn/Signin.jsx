import React, { useContext, useEffect, useState } from "react";
import { useSearchParams, Link ,useNavigate} from "react-router-dom";
import axios from 'axios'
import { ContextInner } from "../../../context/contextss";


function Signin() {
    const navigate=useNavigate()
const {setp}=useContext(ContextInner)

    const [Email,setEmail]=useState("")
    const [Password,setPassword]=useState("")
 
// prompt("enter your name")

const submithandler=async(e)=>{
e.preventDefault()  

try{
if(Email.endsWith("@gmail.com")){
       await axios.post("http://localhost:5000/signin",{Email2:Email,Password2:Password},{withCredentials:true}) 
   
   navigate("http://localhost:5173/")
}
else{
    alert("End with @gmail.com")
}
   // setp(Email.slice(0,-10))
   // Email.endsWith("@gmail.com")
}
catch(err){
    console.log("error is ",err)    
}


}
    

    return (
        <div className=" w-full h-[93vh] flex justify-center items-center">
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
                            <input type="Password" value={Password} onChange={(e)=>{setPassword(e.target.value)}} />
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
                <Link to={"/createAccount"}>Create Account</Link>
            </form>
        </div>
    );
}

export default Signin;
