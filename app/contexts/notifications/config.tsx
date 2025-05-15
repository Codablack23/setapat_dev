"use client"

import {ReactNode} from "react";
import NotificationProvider from "./NotificationContextProvider";

export const withNotifications = (children:ReactNode) => {
    return (
        <NotificationProvider>{children}</NotificationProvider>
    )
}