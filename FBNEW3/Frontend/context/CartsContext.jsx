import react from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import {createContext}  from 'react'

export const InnerCarts=createContext()
export const OuterCarts=({children})=>{
    const[Carts,setCarts]=useState([])
    return(
      <InnerCarts.Provider value={{Carts,setCarts}}>
{children}
      </InnerCarts.Provider>
    )
}
