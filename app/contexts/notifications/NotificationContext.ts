"use client"

import { NotificationData } from "@/lib/interfaces";
import { createContext } from "react";


interface NotificationsContextObject{
    notifications: {
        dispute:NotificationData[],
        profile:NotificationData[],
        order:NotificationData[],
        others:NotificationData[],
        all:NotificationData[],
    }
    loading:boolean
}


const NotificationContext = createContext<NotificationsContextObject>({
    notifications: {
        profile:[],
        order:[],
        others:[],
        all:[],
        dispute:[],
    },
    loading:true,
})

export default NotificationContext