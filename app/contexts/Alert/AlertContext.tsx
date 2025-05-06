"use client";

import { createContext, ReactNode } from "react";


export type AlertType = "error" | "success" | "info"
export type AlertObject = {
    id:string,
    alertType:AlertType,
    seconds?:number,
    message?:ReactNode,
    start:number,
    closeAlert?:()=>void
}

export type AlertOptions = Omit<AlertObject, "id" | "start">

export type OpenAlertHandler = (options:AlertOptions) => void

interface AlertContextObject{
    alerts:AlertObject[]
    openAlert:OpenAlertHandler
}

export const AlertContext = createContext<AlertContextObject>({
    alerts: [],
    openAlert(alertType) {
        console.log(alertType)
    },
})