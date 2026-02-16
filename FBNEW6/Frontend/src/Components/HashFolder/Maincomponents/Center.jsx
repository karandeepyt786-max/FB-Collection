import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router-dom'
function Center() {
  const arr = ["Grocery", "Mobile", "Toys", "Laptops", "Clothes", "Shoes", "Cars"]
  const [iconpics, seticonpics] = useState([])

  const arr1 = ["item1", "item2", "item3", "item4", "item5"]
  const arr2 = ["item11", "item12", "item13", "item14", "item15"]

  useEffect(() => {
    axios.get("http://localhost:5000/iconpics")
      .then((res) => { console.log("name is ", seticonpics(res.data)) })
      .catch((err) => { console.log("name is ", err) })
  }, [])

  return (
    <div className=''>

      {/* <ul className='flex w-auto justify-around mt-2 [@media(min-width:765px)]:text-[20px]'>
        {arr.map((items, index) => (
          <li className={items == "Cars" ? "[@media(max-width:800px)]:hidden" : items == "Toys" ? "[@media(max-width:700px)]:hidden" : items == "Mobile" ? "[@media(max-width:600px)]:hidden" : items == "Laptops" ? "[@media(max-width:500px)]:hidden" : ""}>{items}</li>
        ))}
      </ul>
      <ul className='flex justify-around w-auto mt-2 ml-2 overflow-hidden '>
        {
          iconpics.map((items, indx) => (
            <img className={`w-15 [@media(max-width:500px)]:w-12 rounded-2xl items-center-safe ${items == "7.jpg" ? "[@media(max-width:800px)]:hidden" : items == "3.jpg" ? "[@media(max-width:700px)]:hidden" : items == "2.jpg" ? "[@media(max-width:600px)]:hidden" : items == "4.jpg" ? "[@media(max-width:500px)]:hidden" : ""}  `} src={`http://localhost:5000/data/iconpics/${items}`} alt="" />
          ))
        }
      </ul> */}

     <ul className='flex flex-wrap items-center justify-around h-20 gap-2 p-2 overflow-hidden'>
      {
          iconpics.map((items, index) => (
            <Link to={`/${arr[index]}`}><div className='flex flex-col items-center justify-center gap-2'>
              {arr[index]}
              <img className='rounded w-15' src={`http://localhost:5000/data/iconpics/${items}`} alt="" />
            </div></Link>
          ))
        }
     </ul>
      <ul >




      </ul>
      <div className='flex justify-center p-8'>
        <img className='w-200 items-center-safe' src="http://localhost:5000/data/main/Capture.PNG" alt="" />
      </div>



    </div>
  )
}

export default Center
