"use client";

import {useContext} from "react";
import NotificationContext from "./NotificationContext";

export default  function useNotificationContext(){
    const contextObject = useContext(NotificationContext)

    if(!contextObject) throw  new Error("Notification Context can only used within Notification ContextProvider");
    return contextObject;

}