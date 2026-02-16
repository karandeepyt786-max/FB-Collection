import React, { useState } from 'react'
import axios from 'axios'



function CreateProducts() {
  const[ProductName,setProductName]=useState("")
  const[ProductPrice,setProductPrice]=useState("")
  const[ProductRating,setProductRating]=useState("")
  const[ProductDiscount,setProductDiscount]=useState("")
  const[Category,setCategory]=useState("")
  const[Productfile,setProductfile]=useState(null)

  const submithan=async(e)=>{
    e.preventDefault()

    
    try{

      const formdata=new FormData()
      formdata.append("ProductName",ProductName)
      formdata.append("ProductPrice",ProductPrice)
      formdata.append("ProductRating",ProductRating)
      formdata.append("ProductDiscount",ProductDiscount)
      formdata.append("Category",Category)
      formdata.append("image",Productfile)

await axios.post("http://localhost:5000/product/ProductCreate",formdata,{headers:{"Content-Type":"multipart/form-data"}})
 console.log("sending data ")
    }
    catch(err){
      console.log("sending error ",err)
    }
    
    console.log(name)
  }


  return (
    <div >
      <form onSubmit={submithan} encType='multipart/form-data' >
        <input type="text" value={ProductName} onChange={(e)=>{setProductName(e.target.value)}} />
        <input type="number" value={ProductPrice} onChange={(e)=>{setProductPrice(e.target.value)}} />
        <input type="number" value={ProductRating} onChange={(e)=>{setProductRating(e.target.value)}} />
        <input type="number" value={ProductDiscount} onChange={(e)=>{setProductDiscount(e.target.value)}} />
       <select className=''   value={Category} onChange={(e)=>{setCategory(e.target.value)}}>
        <option className='bg-black' value="default">default</option>
        <option className='bg-black' value="grocery">grocery</option>
        <option className='bg-black' value="mobile">mobile</option>
        <option className='bg-black' value="toys">toys</option>
        <option className='bg-black' value="laptops">laptops</option>
        <option className='bg-black' value="clothes">clothes</option>
        <option className='bg-black' value="shoes">shoes</option>
        <option className='bg-black' value="cars">cars</option>
       </select>
        <input type="file" name="image" id="image"  onChange={(e)=>{setProductfile(e.target.files[0] )}} />
        <input type="submit" />
      </form>
    </div>
  )
}

export default CreateProducts

//admin only not user
//only  authenticate users can have access
