import React from 'react'
import Left from '../Maincomponents/Left'
import Center from '../Maincomponents/Center'
import Right from '../Maincomponents/Right'

function Main() {
  return (
    <div className='flex '>
    <div className="left w-1/8 h-[600px] bg-black border-r-2 border-r-white-700"><Left/></div>
    <div className="center w-6/8 h-[600px] bg-black"><Center/></div>
    <div className="right w-1/8 h-[600px] bg-blue-500"><Right/></div>
    </div>
  )
}

export default Main
