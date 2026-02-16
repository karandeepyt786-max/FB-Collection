import { createContext, useState } from "react";

export const AddtoInner=createContext()

export const AddtoOut=({children})=>{
    const[A,setA]=useState([])
    return(
        <AddtoInner.Provider value={{A,setA}}>
            {children}
        </AddtoInner.Provider>
    )
}