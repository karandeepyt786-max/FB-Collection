import React from 'react'

function Left() {
  return (
    <div className='w-[15%] h-full gap-1 pt-10 bg-black border-2 border-white flex items-center flex-col'>
      <div className='w-20 h-20 [@media(max-width:660px)]:bg-red-500 bg-white rounded-full'><img src="" alt="" /></div>
      <div>User Status</div>
      <div>Orders</div>
      <div>Cart</div>
      <div className='px-5 py-1 text-black bg-white rounded'><b>Login</b></div>
    </div>
  )
}

export default Left
