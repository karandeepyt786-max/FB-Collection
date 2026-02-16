import React from 'react'
import { GiRamProfile } from "react-icons/gi";
function Nav() {
  return (
    <div className='flex justify-between w-full h-10 overflow-hidden bg-black items-center-safe'>
      <div className='px-5'>
<GiRamProfile/>
      </div>
     <div className='flex flex-wrap items-center justify-around w-auto gap-10 p-2'>
       <span >Home</span>
      <span >About</span>
      <span >Services</span>
      <span >Contact</span>
      <span >Cart</span>
      <span >Menu</span>
     </div>
    </div>
  )
}

export default Nav
