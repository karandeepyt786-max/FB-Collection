import React, { useContext } from 'react'
import {Link, Navigate} from 'react-router-dom'
import { FaCartShopping } from "react-icons/fa6";
import { FaHistory } from "react-icons/fa";
import { RiLoginCircleFill, RiLogoutCircleFill } from "react-icons/ri";
import { HiOutlineLogin } from "react-icons/hi";
import { GrFormPrevious } from "react-icons/gr";
import { MdOutlineNavigateNext } from "react-icons/md";
import { FaAngleUp } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import { IoMdAddCircle } from "react-icons/io";
import { FaCircleMinus } from "react-icons/fa6";
import { MdMenu } from "react-icons/md";
import { CgProfile } from "react-icons/cg";

import axios from 'axios'
import { useEffect } from 'react';
import { useState } from 'react';
import { ContextInner } from '../../../context/contextss';
import { REinner } from '../../../context/resu';


function Left() {

  const{setr,r}=useContext(REinner)
  const[result,setresult]=useState("")
  const{p}=useContext(ContextInner)
  let name="karandeepsingh@gmail.com"
  // let s=name.slice(0,-10)

  
 
 
useEffect(()=>{
  axios.get("http://localhost:5000/signin",{withCredentials:true})
  .then((res)=>{
    console.log("result is ",setresult(res.data) ,setr(res.data) )
  })
  .catch((err)=>{console.log("result is ",err)})

  
  console.log("setr is ",r)
},[])

const logout=async()=>{
 try{
  await axios.post("http://localhost:5000/signin",{resu:"logout"},{withCredentials:true})
   console.log("snd log")
  //  navigate("http://localhost:5173/")
  window.location.reload()
  
 }
 catch(err){
  console.log("send erroe")
 }
}


  const arr=["Cart","History"]
  const arr1=[<FaCartShopping></FaCartShopping>,<FaHistory></FaHistory>]
  return (
    <div className='[@media(min-width:  px)]:text-[20px] '>
      <ul className='flex flex-col gap-2 mt-2 [@media(max-width:550px)]:items-center  [@media(max-width:643px)]:pl-2 '>
   
      
        <>
         <li className={`  p-2 overflow-hidden cursor-pointer hover:bg-blue-500 [@media(max-width:550px)]:hidden `  }>{p?p:"user"}</li>
         {/* <li className={` [@media(min-width:1122px)]:hidden p-2 [@media(max-width:700px)]:hidden  cursor-pointer hover:bg-blue-500 `  }>{items.first}</li> */}
         <li className={` [@media(min-width:550px)]:hidden p-1 [@media(max-width:617px)]:p-1   [@media(min-width:550px)]:p-2 cursor-pointer hover:bg-blue-500`  }><CgProfile></CgProfile></li>
        
        </>
         
       
      
   
      {
       arr.map((items,index)=>(
          <li className={`[@media(max-width:550px)]:hidden p-2 [@media(max-width:617px)]:p-1 cursor-pointer hover:bg-blue-500` }>{items}</li>
      ))}
      {
       arr1.map((items,index)=>(
          <li className={`[@media(min-width:550px)]:hidden p-1 cursor-pointer hover:bg-blue-500` }>{items}</li>
      ))}
   {/* {result=="not token"?"no token":result=="login"?"login":result=="logout"?"logout":""} */}
 {result=="login"?<Link to={"/Signin"}>  <li className='cursor-pointer p-2 [@media(max-width:617px)]:p-1 [@media(max-width:550px)]:hidden hover:bg-red-500' >Sign In</li></Link>:
 <Link ><li onClick={logout} className='cursor-pointer p-2 [@media(max-width:617px)]:p-1 [@media(max-width:550px)]:hidden hover:bg-red-500' >logout</li></Link>} 
{/* {p} */}
  {result=="login"?<Link to={"/Signin"}>  <li className='cursor-pointer p-1 [@media(min-width:550px)]:hidden hover:bg-red-500' ><RiLoginCircleFill></RiLoginCircleFill></li></Link>:  <Link >  <li onClick={logout} className='cursor-pointer p-1 [@media(min-width:550px)]:hidden hover:bg-red-500' ><RiLogoutCircleFill></RiLogoutCircleFill></li></Link>}  
   
      </ul>
    </div>
  )
}

export default Left
{/* <AiFillAccountBook className='bg-blue-600' size={"200px" } color='red' ></AiFillAccountBook> */}
