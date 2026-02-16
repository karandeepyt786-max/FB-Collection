import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useContext } from 'react'
import { InnerProfileContext } from '../../context/ProfileContext'

function CreateUser() {
const {setProfile,Profile}=useContext(InnerProfileContext)

    
const[Email,setEmail]=useState("")
const[Password,setPassword]=useState("")
const[ProfileImage,setProfileImage]=useState(null)
const[sendmess,setsendmess]=useState(null)

const submithandler=async(e)=>{
e.preventDefault()


 if(Email.trim() && Password.trim()){
  setsendmess("trim true")
  if(Email.endsWith("@gmail.com")){
 try{
const formdata=new FormData()
formdata.append("Email",Email)
formdata.append("Password",Password)
formdata.append("pimage",ProfileImage)

    await axios.post("http://localhost:5000/user",formdata,{ headers: { "Content-Type": "multipart/form-data" }, withCredentials: true })
    .then((res)=>{setProfile(res.data.ProfileImage),setsendmess(res.data)   })
    .catch((err)=>{console.log("backend res err ",err)})

    console.log("data send")
}
catch(err){
    console.log("error is ",err)
}
  }
}
else{
  setsendmess("enter")
}



}

  return (
    <div>
   <form encType='multipart/form-data' onSubmit={submithandler}>
   <input type="text" onChange={(e)=>{setEmail(e.target.value)}}  />
   <input type="text"  onChange={(e)=>{setPassword(e.target.value)}}/>
   <input type="file"  onChange={(e)=>{setProfileImage(e.target.files[0])}}/>
   <input type="submit" />
  

   </form>
  {sendmess=="already exist" ? <h1>already exist</h1>:""}
  {sendmess=="enter" ? <h1>first enter data</h1>:""}
    </div>
  )
}

export default CreateUser
