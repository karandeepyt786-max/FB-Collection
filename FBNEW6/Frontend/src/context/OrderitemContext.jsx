import { createContext, useState } from "react";

export const OrderIn=createContext()

export const OrderOut=({children})=>{
    const[O,setO]=useState([])
    return(
        <OrderIn.Provider value={{O,setO}}>
            {children}
        </OrderIn.Provider>
    )
}