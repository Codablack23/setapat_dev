"use client";
import { AuthContext } from "@/app/contexts/AuthContext";
import SocketProvider from "@/services/Socket";
import { ReactNode, useCallback, useEffect, useContext } from "react";
import useNotification from "@/hooks/useNotification";

interface Props {
    children: ReactNode
}

export default function AuthSocketProvider(props: Props) {
    const { user } = useContext(AuthContext);
    const { context, getMessageNotication, getNotification } = useNotification()

    const notifyUsers = useCallback(getNotification,[getNotification])
    const listenforMessage = useCallback(getMessageNotication,[getMessageNotication])

    useEffect(() => {
        if (user) {
            SocketProvider.connectUser(user.email, user.userId)
            SocketProvider.eventListener("connected user", (data) => console.log(data))
            const unsubscribeFromNotification = SocketProvider.eventListener("notify-user", notifyUsers)
            const unsubscribeFromMessageNotification = SocketProvider.eventListener("message", listenforMessage)

            return ()=>{
                unsubscribeFromNotification()
                unsubscribeFromMessageNotification()
            }
        }
    }, [notifyUsers,listenforMessage ,user])


    return (
        <>
            {context}
            {props.children}
        </>
    )
}