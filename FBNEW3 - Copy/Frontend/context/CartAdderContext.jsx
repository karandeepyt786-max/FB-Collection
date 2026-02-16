import react from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import {createContext}  from 'react'

export const InnerCart=createContext()
export const OuterCart=({children})=>{
    const[Cart,setCart]=useState({})
    return(
      <InnerCart.Provider value={{Cart,setCart}}>
{children}
      </InnerCart.Provider>
    )
}
