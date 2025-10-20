"use client";

import { Attachment, ChatData, ChatPayload } from "@/services/Chat";
import { createContext } from "react";
import { ContextProvider } from "../(home)/design-plan/one-off/interfaces";
import useChat from "@/lib/useChat";
import { Asset } from "@/lib/interfaces";


interface ChatContextObject{
    message: string;
    chats: ChatData[];
    sendMessage: (data: ChatPayload) => Promise<void>;
    setAsset: (asset: Asset | null) => void;
    asset: Asset | null;
    loadingChats: boolean;
    setMessage: (message:string) => void;
}

export const ChatContext = createContext<ChatContextObject>({
    message: "",
    chats: [],
    sendMessage: async(data: ChatPayload) => {},
    setAsset: (asset)=>{},
    asset: null,
    loadingChats: true,
    setMessage: (message:string) => {}
})

export default function ChatProvider(props:ContextProvider){
    const contextValues = useChat()

    return (
        <ChatContext.Provider value={contextValues}>
            {props.children}
        </ChatContext.Provider>
    )
}