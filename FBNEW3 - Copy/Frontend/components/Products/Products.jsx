import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'

import { FaCircleMinus } from "react-icons/fa6";
import { IoIosAddCircle } from 'react-icons/io'
import { InnerCart } from '../../context/CartAdderContext';
import { InnerCarts } from '../../context/CartsContext';
import { GiRamProfile } from "react-icons/gi";
import { GiCrossMark } from "react-icons/gi";


function Products() {
    const [Products, setProducts] = useState([])
    const [getEmail, setgetEmail] = useState({})
    const [quantity, setquantity] = useState(1)
    const{setCart}=useContext(InnerCart)
    const{setCarts}=useContext(InnerCarts)
    
    
const Logout=async()=>{
  await axios.post("http://localhost:5000/User/IsAuth",{},{ withCredentials: true }).then((res)=>{
    setgetEmail(res.data)
    console.log("sending auth")
  })
  .catch((err)=>{
    console.log("auth error ",err)
  })
}

useEffect(()=>{
Logout()
},[])


    useEffect(() => {
        axios.get("http://localhost:5000/ProductOperations")
            .then((res) => { setProducts(res.data) })
            .catch((err) => { console.log("error is ", err) })
    }, [])


    const getresponse=async()=>{
       
    await axios.post("http://localhost:5000/UserProductOpeartion",{},{withCredentials:true})
    .then((res)=>{
        console.log(res)
    })
    .catch((err)=>{console.log("getter error ",err)})
   

    }

useEffect(()=>{
    getresponse()
},[])


const BuyProduct=async(us,pro)=>{
try{
    await axios.post("http://localhost:5000/UserProductOpeartion",{AddtocartEmail:us.Email,product:pro},{withCredentials:true})
    .then((res)=>{
        console.log(setCart(res.data.Cart))
    })
    .catch((err)=>{console.log("getter error ",err)})
    console.log("addtocart send")
}
catch(err){
    console.log("addto cart error ",err)
}
    console.log(us.Email)
}

const AddtoCart=async(us,pro)=>{
try{
    await axios.post("http://localhost:5000/UserProductOpeartion/Addtocarts",{AddtocartEmail:us.Email,product:pro},{withCredentials:true})
    .then((res)=>{
        console.log("carts is ", setCarts(res.data.Carts))
    })
    .catch((err)=>{console.log("getter error ",err)})
    console.log("addtocarts send")
}
catch(err){
    console.log("addto cart error ",err)
}
    console.log(us.Email)
}





let qty=1
// const minus=()=>{
//   quantity>1?setquantity(quantity-1):""

// }
// const plus=()=>{
//   setquantity(quantity+1)
  
// }
const minus=(i)=>{
setProducts(
    Products.map((ite,inde)=>(
    ite._id==i._id && ite.Productqty>1 ? {...ite,Productqty:ite.Productqty-1}:ite
)
))
console.log(Products)
}
const plus=(i)=>{
  setProducts(
    Products.map((ite,inde)=>(
    ite._id==i._id ? {...ite,Productqty:ite.Productqty+1}:ite
)
))
  
}


const deleteProduct=async(prode)=>{
    console.log(prode)
    try{
await axios.post(`http://localhost:5000/Delete/Product/${prode}`)
console.log("send del req")
    }
catch(err){
    console.log(err)
}

}

    return (
        <div className='flex flex-wrap gap-10 p-2'>
            {
                Products.map((ite, inde) => (
                    <div className='flex relative flex-col items-center justify-center gap-3 text-[12px] bg-black rounded w-51 h-70 overflow-hidden '>
                        <GiCrossMark size={15} color="red" onClick={()=>{deleteProduct(ite.ProductName)}} className='absolute top-1 right-1 '/>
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
                                {/* <div>:- {ite.ProductPrice-ite.ProductPrice*ite.ProductDiscount/100}</div> */}
                                <div>:- {(ite.ProductPrice*ite.Productqty)-(ite.ProductPrice*ite.Productqty)*ite.ProductDiscount/100}</div>
                                {/* <div>:- {ite.ProductPrice*ite.Productqty}</div> */}
                                <div>:- {ite.Productqty}</div>
                                </div>
                        </div>
                  
<div className='flex items-center gap-2'>
    <FaCircleMinus onClick={()=>{minus(ite)}}  size={19}/>
    <button className='w-20 border-white rounded-4xl border-1' onClick={()=>{BuyProduct(getEmail,ite)}}>Buy</button>
    <IoIosAddCircle  onClick={()=>{plus(ite)}}  size={23} />
</div>

<div onClick={()=>{AddtoCart(getEmail,ite)}}>Add to Cart</div>
                    </div>
                ))
            }
        </div>
    )
}

export default Products
