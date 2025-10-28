"use client";
import ChatService, { ChatData, ChatPayload, MessageType } from "@/services/Chat";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Asset } from "./interfaces";
import SocketProvider from "@/services/Socket";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { DateTime } from "luxon";
import { v4 } from "uuid";
import { AuthContext } from "@/app/contexts/AuthContext";


export default function useChat() {
    const { userDetail, user } = useContext(AuthContext)
    const { order } = useContext(OrderDetailContext)
    const [asset, setAsset] = useState<Asset | null>(null);
    const [loadingChats, setLoadingChats] = useState(true);
    const [chats, setChats] = useState<ChatData[]>([]);
    const [message, setMessage] = useState("");

    const updateMessages = useCallback(async () => {
        const res = await ChatService.getMessages(order?.conversation?.id.toString() as string);
        if (res.status === "success") {


            if (res.data?.messages) {

                const messages = res.data?.messages

                const sortedMessage = [...messages].sort((a, b) => {
                    const dateA = new Date(a.created_at as string) as any;
                    const dateB = new Date(b.created_at as string) as any;
                    return dateA - dateB;
                })

                setChats(sortedMessage.map(item => ({ ...item, sent: true })));
            }
        }
    }, [order?.conversation?.id])

    const getChats = useCallback(async () => {

        if (!order) return;

        setLoadingChats(true)
        try {
            const res = await ChatService.getMessages(order?.conversation?.id.toString() as string);
            if (res.status === "success") {


                if (res.data?.messages) {

                    const messages = res.data?.messages

                    const sortedMessage = [...messages].sort((a, b) => {
                        const dateA = new Date(a.created_at as string) as any;
                        const dateB = new Date(b.created_at as string) as any;
                        return dateA - dateB;
                    })

                    setChats(sortedMessage.map(item => ({ ...item, sent: true })));
                }
            }
        } finally {
            setLoadingChats(false)
        }
    }, [order])

    useEffect(() => {
        getChats();
    }, [getChats])

    useEffect(() => {
        SocketProvider.listenToMessage((data) => {
            updateMessages();
        })
        SocketProvider.eventListener("submission", (data) => {
            updateMessages()
        })
        SocketProvider.eventListener("commencement", (data) => {
            updateMessages()
        })

    }, [updateMessages])

    const sendMessage = async (data: ChatPayload) => {

        const isAttachmentValid = !!(data.attachments && data.attachments.length > 0)

        const chatId = v4()
        const message: ChatData = {
            content: data.content,
            attachments: data.attachments ?? [],
            sender: {
                id: user?.id ?? userDetail?.id ?? "",
            },
            created_at: DateTime.now().toString(),
            id: chatId,
            sent: false,
            loading: true,
            type: isAttachmentValid ? MessageType.ATTACHMENT : MessageType.TEXT
        }
        setChats(prev => [...prev, message])
        setMessage("")
        const res = await ChatService.sendMessage(order?.conversation.id ?? "", {
            content: message.content,
            attachments: message.attachments,
        });
        if (res.status === "success") {
            const getUpdatedChat = (prev: ChatData[]) => (
                prev.map(chat => {
                    if (chat.id === chatId) {
                        return {
                            ...chat,
                            sent: true,
                            loading: false
                        };
                    }
                    return chat as ChatData
                })
            )
            setChats(getUpdatedChat);
            return;
        }
        setChats(prev => prev.map(chat => {
            if (chat.id === chatId) {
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