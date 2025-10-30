"use client";

import { createContext, ReactNode } from "react";

export enum CopyAlertType {
    COPY = "COPY",
    BRIEF = "BRIEF"
}
export type CopyAlertObject = {
    id:string,
    seconds?:number,
    message?:ReactNode,
    start:number,
    closeAlert?:()=>void
    type?: CopyAlertType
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