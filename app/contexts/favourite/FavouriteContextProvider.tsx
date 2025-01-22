"use client";
import { ContextProvider } from "@/app/(home)/design-plan/one-off/interfaces";
import FavouriteContext from "./FavouriteContext";
import useValues from "./hooks/useValues";


export default function FavouriteContextProvider(props:ContextProvider){
    const data = useValues()
    return (
        <FavouriteContext.Provider value={data}>
            {props.children}
        </FavouriteContext.Provider>
    )
}