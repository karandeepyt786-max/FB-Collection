import react from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import {createContext}  from 'react'

export const InnerProfileContext=createContext()
export const OuterProfileContext=({children})=>{
    const[Profile,setProfile]=useState("")
    return(
      <InnerProfileContext.Provider value={{Profile,setProfile}}>
{children}
      </InnerProfileContext.Provider>
    )
}