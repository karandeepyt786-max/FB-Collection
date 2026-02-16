import { createContext, useState } from "react";

export const REinner=createContext()

export const REouter=({children})=>{
    const [r,setr]=useState("")
    return(
        <REinner.Provider value={{r,setr}}>
            {children}
        </REinner.Provider>
    )
}