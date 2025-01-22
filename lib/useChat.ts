"use client";
import ChatService,{ ChatData } from "@/services/Chat";
import { useEffect, useMemo, useState } from "react";
import { Asset } from "./interfaces";
import { useParams } from "next/navigation";
import SocketProvider from "@/services/Socket";


export default function useChat(){
    const params = useParams()
    const orderId = params.order_id as string;
    const [asset,setAsset] = useState<Asset | null>(null);
    const [loadingChats,setLoadingChats] = useState(true);
    const [chats,setChats] = useState<ChatData[]>([]);
    const [message,setMessage] = useState("");

    const getChats = useMemo(()=>{
        return async function(){
            setLoadingChats(false);
            const res = await ChatService.getMessageByOrderId(orderId);
            setLoadingChats(false);
            if(res.status === "success"){
                const data =  res.data;
                const messages = (data?.messages as ChatData[]).map(message=>({
                    ...message,
                    sent:true,
                    loading:false
                }));
                const sortedMessage = messages.toSorted((a,b)=>{
                    const dateA = new Date(a.createdAt as string) as  any;
                    const dateB = new Date(b.createdAt as string) as any;
                    return dateA - dateB;
                })
                setChats(sortedMessage);
            }
        }
    },[orderId])

    useEffect(()=>{
        getChats();
    },[getChats])

    useEffect(()=>{
        SocketProvider.listenToMessage((data)=>{
            getChats();
        })
    },[getChats])

    const sendMessage = async(data:ChatData)=>{
        const chatId = (chats.length + 1).toString()
        const message:ChatData = {
            ...data,
            chatId
        }
        setChats(prev=>[...prev,message])
        setMessage("")
        const res = await ChatService.sendMessage(message);
        if(res.status === "success"){
            const getUpdatedChat = (prev:ChatData[])=>(
                prev.map(chat =>{
                    if(chat.chatId === chatId){
                        return {
                            ...chat,
                            sent:true,
                            loading:false
                        };
                    }
                    return chat
                })
            )
            setChats(getUpdatedChat);
            return;
        }
        setChats(prev=>prev.map(chat =>{
            if(chat.chatId === chatId){
                return {
                    ...chat,
                    loading:false
                };
            }
            return chat
        }));
    }

    return{
        message,
        chats,
        sendMessage,
        setAsset,
        asset,
        loadingChats,
        setMessage,
    }

}