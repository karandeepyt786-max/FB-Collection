import react from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import {createContext}  from 'react'

export const InnerIsLogged=createContext()
export const OuterIsLogged=({children})=>{
    const[IsLogged,setIsLogged]=useState({})
    return(
      <InnerIsLogged.Provider value={{IsLogged,setIsLogged}}>
{children}
      </InnerIsLogged.Provider>
    )
}