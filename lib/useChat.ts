"use client";
import ChatService, { ChatData } from "@/services/Chat";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Asset } from "./interfaces";
import { useParams } from "next/navigation";
import SocketProvider from "@/services/Socket";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { message as Message } from "antd";
import { DateTime } from "luxon";
import { v4 } from "uuid";


export default function useChat() {
    const params = useParams()
    const { order } = useContext(OrderDetailContext)
    const [asset, setAsset] = useState<Asset | null>(null);
    const [loadingChats, setLoadingChats] = useState(true);
    const [chats, setChats] = useState<ChatData[]>([]);
    const [message, setMessage] = useState("");

    const getChats = useCallback(async () => {
        try {
            const res = await ChatService.getMessageByOrderId(order?.id.toString() as string);
            if (res.status === "success") {
                const data = res.data;
                const messages = (data?.messages as ChatData[]).map(message => ({
                    ...message,
                    sent: true,
                    loading: false
                }));
                const sortedMessage = messages.sort((a, b) => {
                    const dateA = new Date(a.createdAt as string) as any;
                    const dateB = new Date(b.createdAt as string) as any;
                    return dateA - dateB;
                })
                setChats(sortedMessage);
                setLoadingChats(false)

            }
        } finally {
            // setLoadingChats(false)
        }
    }
        , [order])

    useEffect(() => {
        getChats();
    }, [getChats])

    useEffect(() => {
        SocketProvider.listenToMessage((data) => {
            getChats();
        })
        SocketProvider.eventListener("submission", (data) => {
            getChats()
        })
        SocketProvider.eventListener("commencement", (data) => {
            getChats()
        })
        
    }, [getChats])

    const sendMessage = async (data: ChatData) => {
        const chatId = v4()
        const message: ChatData = {
            ...data,
            senderRole: "user",
            createdAt: DateTime.now().toString(),
            chatId,
            id: chatId
        }
        setChats(prev => [...prev, message])
        setMessage("")
        const res = await ChatService.sendMessage(message);
        if (res.status === "success") {
            const getUpdatedChat = (prev: ChatData[]) => (
                prev.map(chat => {
                    if (chat.chatId === chatId) {
                        return {
                            ...chat,
                            sent: true,
                            loading: false
                        };
                    }
                    return chat
                })
            )
            setChats(getUpdatedChat);
            return;
        }
        setChats(prev => prev.map(chat => {
            if (chat.chatId === chatId) {
                return {
                    ...chat,
                    loading: false
                };
            }
            return chat
        }));
    }

    return {
        message,
        chats,
        sendMessage,
        setAsset,
        asset,
        loadingChats,
        setMessage,
    }

}