import { useContext } from "react"
import { InnerIsLogged } from "../../context/IsIoggedContext"
import axios from 'axios'
import { useEffect } from "react"
import { useState } from "react"

import { FaCircleMinus } from "react-icons/fa6";
import { IoIosAddCircle } from 'react-icons/io'
import { GiRamProfile } from "react-icons/gi";
import { GiCrossMark } from "react-icons/gi";
import { ImCross } from "react-icons/im";

function Cart() {
const{IsLogged}=useContext(InnerIsLogged)
const[Carts,setCarts]=useState([])

console.log(IsLogged.Email)
const GetCarts=async()=>{
  try{
await axios.post("http://localhost:5000/User/findOneUser",{Email:IsLogged.Email},{withCredentials:true})
.then((res)=>{console.log("Carts is ",setCarts(res.data))})
.catch((err)=>{console.log(err)})
console.log("user sended")
  }
  catch(err){
    console.log("err",err)
  }
}

useEffect(()=>{
  GetCarts()
},[])


const BuyProduct=async(us,pro)=>{
try{
    await axios.post("http://localhost:5000/UserProductOpeartion",{AddtocartEmail:IsLogged.Email,product:pro},{withCredentials:true})
   
    console.log("addtocart send")
}
catch(err){
    console.log("addto cart error ",err)
}
}

const minus=(i)=>{
setCarts(
    Carts.map((ite,inde)=>(
    ite._id==i._id && ite.Productqty>1 ? {...ite,Productqty:ite.Productqty-1}:ite
)
))
console.log(Carts)
}
const plus=(i)=>{
  setCarts(
    Carts.map((ite,inde)=>(
    ite._id==i._id ? {...ite,Productqty:ite.Productqty+1}:ite
)
))
  
}

const deleteCart=async(prode)=>{
    console.log(prode)
    try{
await axios.post(`http://localhost:5000/Delete/Cart/${prode}`,{user:IsLogged.Email},{withCredentials:true})
console.log("send del req")
    }
catch(err){
    console.log(err)
}

}

  return (
<>
 <div className='flex flex-wrap gap-10 p-2'>
            {
              Carts &&  Carts.map((ite, inde) => (
                    <div className='flex flex-col relative items-center justify-center gap-3 text-[12px] bg-black rounded w-51 h-70 overflow-hidden '>
                        <img className='h-20 w-30' src={`http://localhost:5000/uploads/${ite.Productfile}`} alt="productname" />
   <GiCrossMark size={15} color="red" className="absolute right-2 top-2" onClick={()=>{deleteCart(ite.ProductName)}} />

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
                                <div>:- {(ite.ProductPrice*ite.Productqty)-(ite.ProductPrice*ite.Productqty)*ite.ProductDiscount/100}</div>
                                <div>:- {ite.Productqty}</div>
                                </div>
                        </div>
                  
<div className='flex items-center gap-2'>
    <FaCircleMinus onClick={()=>{minus(ite)}}  size={19}/>
    <button className='w-20 border-white rounded-4xl border-1' onClick={()=>{BuyProduct(IsLogged.Email,ite)}}>Buy</button>
    <IoIosAddCircle  onClick={()=>{plus(ite)}}  size={23} />
</div>

                    </div>
                ))
            }
        </div>
</>

  )
}

export default Cart
