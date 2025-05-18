"use client";

import { createContext, ReactNode } from "react";


export type CopyAlertObject = {
    id:string,
    seconds?:number,
    message?:ReactNode,
    start:number,
    closeAlert?:()=>void
}

export type AlertOptions = Omit<CopyAlertObject, "id" | "start">

export type OpenAlertHandler = (options?:AlertOptions) => void

interface CopyAlertContextObject{
    alerts:CopyAlertObject[]
    openCopyAlert:OpenAlertHandler
}

export const CopyContext = createContext<CopyAlertContextObject>({
    alerts: [],
    openCopyAlert(alertType) {
        console.log(alertType)
    },
})