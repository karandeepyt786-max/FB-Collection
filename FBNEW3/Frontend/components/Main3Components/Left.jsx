import React, { useEffect } from 'react'
import axios from 'axios'
import { useContext } from 'react'
import {Link } from 'react-router-dom'

import { InnerProfileContext } from '../../context/ProfileContext'

import { GiPlagueDoctorProfile } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { InnerIsLogged } from '../../context/IsIoggedContext';
import { useState } from 'react'

function Left() {

const{Profile}=useContext(InnerProfileContext)
const{IsLogged,setIsLogged}=useContext(InnerIsLogged)



const[newProfile,setnewProfile]=useState(null)
// const[text,settext]=useState("")





console.log("Left profile ",Profile)

const LogoutClick=async()=>{
  await axios.post("http://localhost:5000/User/IsAuth",{op:"op"},{ withCredentials: true }).then((res)=>{
    setIsLogged(res.data)
    console.log("sending auth")
  })
  .catch((err)=>{
    console.log("auth error ",err)
  })
}

const Logout=async()=>{
  await axios.post("http://localhost:5000/User/IsAuth",{},{ withCredentials: true }).then((res)=>{
    setIsLogged(res.data)
    console.log("sending auth")
  })
  .catch((err)=>{
    console.log("auth error ",err)
  })
}

useEffect(()=>{
  Logout()
},[])



const formdata=new FormData()
formdata.append("pimage",newProfile)
// formdata.append("text",text)
formdata.append("user",Profile)
formdata.append("islogged",IsLogged.Email)

const submithan=async(e)=>{
  e.preventDefault()
try{
await axios.post("http://localhost:5000/User/NewProfile",formdata,{headers:{"Content-Type":"multipart/form-data"},withCredentials:true})
console.log("newprofile send")
}
catch(err){
  console.log("newprofile error ",err)
}

}



const chnageProfile=async(e)=>{
  // e.preventDefault()

 const file= e.target.files[0]
 if(!file)return


const formdata=new FormData()
formdata.append("pimage",file)
// formdata.append("text",text)
formdata.append("user",Profile)
formdata.append("islogged",IsLogged.Email)
try{
await axios.post("http://localhost:5000/User/NewProfile",formdata,{headers:{"Content-Type":"multipart/form-data"},withCredentials:true})
console.log("newprofile send")
}
catch(err){
  console.log("newprofile error ",err)
}
 

}



console.log("setIsLogged is ",IsLogged.Email)

const clickbtn=()=>{
  document.getElementById("inp").click()
}

  return (
    <div className='bg-gray-900 border-2 border-white w-2/20'>
<div className='flex items-center justify-center'>


{
  IsLogged.data?<img onClick={()=>{clickbtn()}} className='flex items-center justify-center w-12 h-12 my-1 bg-red-500 rounded-full' src={`http://localhost:5000/Profileuploads/${IsLogged.data}`} alt="" /> : < CgProfile className='flex items-center justify-center w-12 h-12 my-1 bg-gray-900 rounded-full'  />
}


   <input className='hidden' type="file" id='inp' onChange={chnageProfile}/>


</div>
<div className='flex-col '>
  <Link to={"/Order"}><div className='px-2 border-white cursor-pointer border-y-1'>Orders </div></Link>
    <Link to={"/Cart"}><div className='px-2 border-white cursor-pointer border-y-1'>Cart </div></Link>
    
    <div className='px-2 border-white cursor-pointer border-y-1'>history</div>
 {IsLogged.result=="Authenticated"?<Link to={"/Signing"}><div className='px-2 border-white cursor-pointer border-y-1' onClick={()=>{LogoutClick()}}> LogOut  </div></Link>:<Link to={"/Signing"}><div className='px-2 border-white cursor-pointer border-y-1'>Login </div></Link>}   
 <div >


  
  </div>
</div>
    </div>
    
  )
}

export default Left

{/* <form onSubmit={submithan} encType='multipart/form-data'>
 <input type="file" onChange={(e)=>{setnewProfile(e.target.files[0])}}/>
 <input type="text" value={text} onChange={(e)=>{settext(e.target.value)}} />
 <input type="submit"  />
</form>
*/}
  {/* <h1>{IsLogged.data.Email}</h1> */}