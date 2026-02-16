import React, { useContext, useEffect, useState } from 'react'
import { AddtoInner } from '../../../../context/AddtoContext'

import { IoMdAddCircle } from "react-icons/io";
import { FaCircleMinus } from "react-icons/fa6";

function Grocery() {

  // const[hi,sethi]=useState(false)
  // const[hii,sethii]=useState([])
const itemss=[
{
name:"items1",
price:100,
cart:false,
buy:false,
qty:0,
update:false
},
{
name:"items2",
price:200,
cart:false,
buy:false,
qty:0  ,
update:false
},
{
name:"items3",
price:300,
cart:false,
buy:false,
qty:0  ,
update:false
},
{
name:"items4",
price:400,
cart:false,
buy:false,
qty:0  ,
update:false
},
{
name:"items5",
price:500,
cart:false,
buy:false,
qty:0  ,
update:false
},
]

const {setA}=useContext(AddtoInner)

const AddtoCart=(it,ii)=>{
 
setA(prev=>{
  const exist=prev.find(p=>p.name===it.name)
  // exist?sethi(true):""
 
if(exist){
 return  prev.map((m,mm)=>(
      m.name==it.name?{...m}:m
    ))
  }
  else{
  return  [...prev,{...it,qty:1}]
  }
})
  
  
  alert("add to cart")
  

}


const BuyItem=()=>{
  alert("buy soome")
}



  return (
    <>
    <div className='flex justify-around pt-5'>
     {itemss.map((ite,ind)=>(
       <div key={ind} className='flex flex-col items-center gap-1 bg-red-500 w-35'>
    <img src="http://localhost:5000/data/iconpics/1.jpg" className=' w-45' alt="" />
    <h1>{ite.name}</h1>
    <h1>price {ite.price}</h1>

   
      
  <button  onClick={()=>{AddtoCart(ite,ind)}}>click to cart </button>

    <div ><button  onClick={()=>{BuyItem()  }}>buy </button>  </div>
    </div>
     ))}  
    </div>
    </>
  )
}

export default Grocery
