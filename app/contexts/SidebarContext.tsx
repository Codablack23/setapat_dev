"use client";
import { ContextProvider } from "@/lib/interfaces";
import { createContext, useState } from "react";

interface SideBarContextObject{
    shown: boolean;
    openSidebar:()=>void;
    closeSidebar:()=>void;
}

export const SidebarContext = createContext<SideBarContextObject>({
    shown: false,
    openSidebar: ()=>{},
    closeSidebar: ()=>{}
})


export default function SidebarContextProvider(props:ContextProvider){
    const [shown,setShown] = useState(false)

    const openSidebar = () => setShown(true)
    const closeSidebar = () => setShown(false)

    return (
        <SidebarContext.Provider value={{openSidebar, closeSidebar,shown}}>
            {props.children}
        </SidebarContext.Provider>
    )
}