import React, { useEffect, useState } from 'react'
import axios from 'axios'

import Left from '../Main3/Left'
import Center from '../Main3/Center'
import Right from '../Main3/Right'

function Main() {

   useEffect(()=>{
axios.get("http://localhost:5000/Home/Logo")
.then((res)=>{
    console.log(res.data)
})
.catch((err)=>{
    console.log(err)
})
    },[])

  return (
    <div className='h-[90vh] bg-blue-500 flex'>
        <Left/>
        <Center/>
        <Right/>
    </div>
  )
}

export default Main
