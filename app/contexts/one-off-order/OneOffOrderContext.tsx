import { createContext, ReactNode } from "react"
import { OneOffOrderContextObject } from "./interface"
import { defaultValue } from "./context-default"
import useOneOffOrder from "./useOneOffOrder"

interface ContextProvider{
    children:ReactNode
}
export const OneOffOrderContext = createContext<OneOffOrderContextObject>(defaultValue)

export default function OneOffOrderContextProvider(props:ContextProvider){
    const data = useOneOffOrder()
    return (
        <OneOffOrderContext.Provider value={data}>
         {props.children}
        </OneOffOrderContext.Provider>
    )
}