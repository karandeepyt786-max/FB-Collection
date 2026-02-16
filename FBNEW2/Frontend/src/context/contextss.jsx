import { useState } from "react"
import { createContext } from "react"

export const ContextInner=createContext()

export const Contextout=({children})=>{
const[p,setp]=useState("")
return(
    <ContextInner.Provider value={{p,setp}}>
        {children}
    </ContextInner.Provider>
)
}