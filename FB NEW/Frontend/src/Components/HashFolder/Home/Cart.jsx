import React, { useContext, useState } from 'react'
import { AddtoInner } from '../../../context/AddtoContext'
import { IoIosAddCircle } from 'react-icons/io'
import { FaCircleMinus } from "react-icons/fa6";
import { GiCancel } from "react-icons/gi";
import { REinner } from '../../../context/resu';
import { OrderIn } from '../../../context/OrderitemContext';
function Cart() {
  const {A,setA}=useContext(AddtoInner)
const[total,settotal]=useState(false)
const{setO,O} =useContext(OrderIn)
  const {r}=useContext(REinner)
  const addqty=(its)=>{
    setA(prev=>{
     return  prev.map((n,nn)=>(
      its.name==n.name ? {...n,qty:n.qty+1} : n
    ))})
  }

  const minusqty= (ite,iii)=>{
    
    if(ite.qty>1){
     setA((prev)=>(
     prev.map((c,cc)=>(
      ite.name==c.name?{...c, qty:c.qty-1}:c
      
     ))
    )
      
    )
    
   }
  }

  const cancelcart=(zz)=>{
    alert("cancelcart")
 
    setA((prev)=>(
      prev.filter((ites)=>(
        zz.name!==ites.name
      ))
    ))
    
  }

  const clears=(ite)=>{
    if(r=="logout"){
      // setO(prev=>[...prev,ite])
setO((prev)=>{
  const fin= prev.some((i)=>(i.name===ite.name))
  if(fin){
    return prev
  }
  else{
    return [...prev,ite]
  }
})
    }
    if(r=="logout"){
     alert("item-buy")
     setA((prev)=>(
       prev.map((c,cc)=>(
         ite.name==c.name?{...c, qty:1}:c
            
          ))
        )
        
      )
    }
    
  }
  console.log("Cart O ",O)
  
  console.log("A is ",A)
  return (
   <>
    <div className='flex justify-around'>
    
      {A.map((itemm,indee)=>(
        <div className='flex justify-around pt-5'>
      
        <div className='flex flex-col items-center gap-1 bg-red-500 w-35'>
     <div className='relative'>   <GiCancel onClick={()=>{cancelcart(itemm)}}  className='absolute right-0 z-10 m-1 mix-blend-difference'/>    <img src="http://localhost:5000/data/iconpics/1.jpg" className='relative w-45' alt="" /></div>
          <h1>{itemm.name}</h1>
          <h1>price {itemm.price}</h1>

          <button  className='flex items-center justify-center gap-2 '><FaCircleMinus onClick={()=>{minusqty(itemm,indee)}}/>  <div  onClick={()=>{clears(itemm)}}>buy</div>  <IoIosAddCircle onClick={()=>(addqty(itemm))}/>  </button>
        
      <div>total is {itemm.price*itemm.qty}</div>
        </div>
      </div>
      ))}
      <div>
      </div>
    </div>

   </>
       
  )
}

export default Cart
