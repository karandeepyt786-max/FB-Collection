import react from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import {createContext}  from 'react'

export const InnerCartsUser=createContext()
export const OuterCartsUser=({children})=>{
    const[CartsUser,setCartsUser]=useState({})
    return(
      <InnerCartsUser.Provider value={{CartsUser,setCartsUser}}>
{children}
      </InnerCartsUser.Provider>
    )
}
