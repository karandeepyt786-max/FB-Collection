import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { FaCircleMinus } from "react-icons/fa6";
import { IoIosAddCircle } from 'react-icons/io'
import { InnerIsLogged } from '../../context/IsIoggedContext';




function Cars() {

  const{IsLogged}=useContext(InnerIsLogged)

const[data,setdata]=useState([])
console.log("isloged ",IsLogged.Email)
const getdta=async()=>{
    try{
await axios.get("http://localhost:5000/ProductsByCategory/Getdata/clothes")
.then((res)=>{
setdata(res.data)
})
.catch((err)=>{
    console.log(err)
})
    }
    catch(err){
        console.log(err)
    }
}

    useEffect(()=>{
getdta()
    },[])




    const minus=(i)=>{
setdata(
    data.map((ite,inde)=>(
    ite._id==i._id && ite.Productqty>1 ? {...ite,Productqty:ite.Productqty-1}:ite
)
))
console.log(data)
}
const plus=(i)=>{
  setdata(
    data.map((ite,inde)=>(
    ite._id==i._id ? {...ite,Productqty:ite.Productqty+1}:ite
)
))
  
}



const BuyProduct=async(us,pro)=>{
try{
    await axios.post("http://localhost:5000/UserProductOpeartion",{AddtocartEmail:IsLogged.Email,product:pro},{withCredentials:true})
    // .then((res)=>{
    //     console.log(setCart(res.data.Cart))
    // })
    // .catch((err)=>{console.log("getter error ",err)})
    console.log("addtocart send")
}
catch(err){
    console.log("addto cart error ",err)
}
    console.log(us.Email)
}

const AddtoCart=async(us,pro)=>{
try{
    await axios.post("http://localhost:5000/UserProductOpeartion/Addtocarts",{AddtocartEmail:IsLogged.Email,product:pro},{withCredentials:true})
    // .then((res)=>{
    //     console.log("carts is ", setCarts(res.data.Carts))
    // })
    // .catch((err)=>{console.log("getter error ",err)})
    // console.log("addtocarts send")
}
catch(err){
    console.log("addto cart error ",err)
}
    console.log(us.Email)
}


 return (
        <div className='flex flex-wrap gap-10 p-2'>
            {data &&
                data.map((ite, inde) => (
                    <div className='flex relative flex-col items-center justify-center gap-3 text-[12px] bg-black rounded w-51 h-70 overflow-hidden '>
                        <img className='h-20 w-30' src={`http://localhost:5000/uploads/${ite.Productfile}`} alt="productname" />

                        <div className='flex gap-2'>
                            <div><div>Product Name</div>
                                <div>Product Price</div>
                                <div>Product Rating</div>
                                <div>Product Category</div>
                                <div>Product Discount</div>
                                <div>Total payment</div>
                                <div>Quantity</div>
                                </div> 
                            <div><div>:- {ite.ProductName}</div>
                                <div>:- {ite.ProductPrice}</div>
                                <div>:- {ite.ProductRating}</div>
                                <div>:- {ite.Category}</div>
                                <div>:- {ite.ProductDiscount}</div>
                                <div>:- {(ite.ProductPrice*ite.Productqty)-(ite.ProductPrice*ite.Productqty)*ite.ProductDiscount/100}</div>
                                <div>:- {ite.Productqty}</div>
                                </div>
                        </div>
                  <div className='flex items-center gap-2'>
                      <FaCircleMinus onClick={()=>{minus(ite)}}  size={19}/>
                      <button className='w-20 border-white rounded-4xl border-1' onClick={()=>{BuyProduct(IsLogged.Email,ite)}} >Buy</button>
                      <IoIosAddCircle  onClick={()=>{plus(ite)}} size={23} />
                  </div>
<div onClick={()=>{AddtoCart(IsLogged.Email,ite)}}>Add to Cart</div>

                    </div>
                ))
            }
        </div>
    )
}

export default Cars
