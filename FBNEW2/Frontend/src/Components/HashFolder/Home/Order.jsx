import React, { useContext } from 'react'
import { OrderIn } from '../../../context/OrderitemContext'

import { IoIosAddCircle } from 'react-icons/io'
import { FaCircleMinus } from "react-icons/fa6";
     
 {/* <thead >
         <tr >
          <th>S.no</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Total Price</th>
          <th>Date Of Order</th>
        </tr>
 </thead> */}
function Order() {
  const { O ,setO} = useContext(OrderIn)
  console.log("O is ", O)

 const cancelOrder=(y)=>{

  setO((prev)=>(
    prev.filter((b)=>(
      b.name!==y.name
    ))
  ))
 }
 const updateOrder=(y)=>{

  setO((prev)=>(
    prev.map((h,hh)=>(
      y.name==h.name?{...h,update:!h.update}:h
    ))
  ))
}

const addqty=(v)=>{

setO(
  (prev)=>(
    prev.map((g,gg)=>(
      v.name==g.name?{...g,qty:g.qty+1}:g
    ))
  )
)
}

const minusqty=(v)=>{

 if(v.qty>1){
   setO(
  (prev)=>(
    prev.map((g,gg)=>(
      v.name==g.name?{...g,qty:g.qty-1}:g
    ))
  )
)
 }
}
  return (


    
      
         <>
    <thead >
         <tr >
          <th className='p-2 border-white border-1' >S.no</th>
          <th className='p-2 border-white border-1' >item name</th>
          <th className='p-2 border-white border-1'>Price</th>
          <th className='p-2 border-white border-1'>Quantity</th>
          <th className='p-2 border-white border-1'>Total Price</th>
          <th className='p-2 border-white border-1'>Date Of Order</th>
        </tr>
 </thead>
          <tbody>
            {
            O.map((a, aa) => (
      
             
                <tr>
                    <td className='p-2 border-white border-1'> {aa+1}</td>
                <td className='p-2 border-white border-1'> {a.name}</td>
                <td className='p-2 border-white border-1'> {a.price}</td> 
                <td className='p-2 border-white border-1'> {a.qty}</td>
                <td className='p-2 border-white border-1'> {a.qty * a.price}</td>
               
                <td className='p-2 border-white border-1'>{new Date().toLocaleDateString()}</td>
               <div className='flex gap-2'> <button onClick={()=>{cancelOrder(a)}} className='p-1 ml-2 bg-red-600 rounded '>Cancel</button>
                <button onClick={()=>{updateOrder(a)}} className='p-1 bg-red-600 rounded '>update</button>
              {a.update && <div className='flex gap-2 mt-1'>
                 <IoIosAddCircle  onClick={()=>{addqty(a)}} size={20}/>
                <FaCircleMinus onClick={()=>{minusqty(a)}} className=' mt-[2px]'/>
                </div>}</div>
                
                </tr>
             
              
            ))
          }
          </tbody>
          {/* <table>
            <thead>
<tr >
  <th className='p-2 border-white border-1'>name</th>
  <th className='p-2 border-white border-1'>class</th>
  <th className='p-2 border-white border-1'>rollno</th>
  <th className='p-2 border-white border-1'>year</th>
</tr>
            </thead>
            <tbody>
<td className='p-2 border-white border-1'>karandeep singssssh</td>
<td className='p-2 border-white border-1'>12th B</td>
<td className='p-2 border-white border-1'>20224657</td>
<td className='p-2 border-white border-1'>2026</td>
            </tbody>

          </table> */}
          </>
       
    
    
  )
}

export default Order
