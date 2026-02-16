import React, { useContext, useEffect, useState } from 'react'
import { InnerIsLogged } from '../../context/IsIoggedContext'
import axios from 'axios'
import { GiRamProfile } from "react-icons/gi";
import { GiCrossMark } from "react-icons/gi";
function Order() {

  const { IsLogged } = useContext(InnerIsLogged)
  const [Orders, setOrders] = useState([])

  const getdata = async () => {

    axios.post("http://localhost:5000/User/findAllUsers", { data: IsLogged }, { withCredentials: true }).then((res) => {
      console.log(setOrders(res.data.Cart))
      console.log(res.data.Cart)
    })
      .then((res) => {
        console.log("res is ", res)
      })
      .catch((err) => {
        console.log("error is ", err)
      })

  }

  const deleteCart=async(prode)=>{
      console.log(prode)
      try{
  await axios.post(`http://localhost:5000/Delete/Order/${prode}`,{user:IsLogged.Email},{withCredentials:true})
  console.log("send del req")
      }
  catch(err){
      console.log(err)
  }
  
  }

  useEffect(() => {
    getdata()
  }, [])

  console.log("Orders is ", Orders)
  return (
    <div className='flex flex-wrap gap-4 m-2'>
      {/* <div className='flex flex-wrap gap-10 p-2'></div> */}
      {Orders && Orders.map((ite, inde) => (
        <>
          <div className='flex relative flex-col items-center justify-center gap-3 text-[12px] bg-black rounded w-51 h-70 '>
            <div>order in 3 days</div>
            <img className='h-20 w-30' src={`http://localhost:5000/uploads/${ite.Productfile}`} alt="productname" />
               <GiCrossMark size={15} color="red" className="absolute right-1 top-1" onClick={()=>{deleteCart(ite.ProductName)}} />
            
            <div className='flex gap-2'>
              <div><div>Product Name</div>
                <div>Product Price</div>
                <div>Product Rating</div>
                <div>Product Discount</div>
                <div>Total payment</div>
                <div>Quantity</div>
              </div>
              <div><div>:- {ite.ProductName}</div>
                <div>:- {ite.ProductPrice}</div>
                <div>:- {ite.ProductRating}</div>
                <div>:- {ite.ProductDiscount}</div>
                <div>:- {ite.ProductPrice - ite.ProductPrice * ite.ProductDiscount / 100}</div>
                <div>:- {ite.Productqty}</div>

              </div>
            </div>
          </div>
        </>

      ))}
    </div>
  )
}

export default Order
