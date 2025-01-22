import {AuthContext} from "@/app/contexts/AuthContext"
import { ChatData } from "@/services/Chat"
import { useContext, useEffect, useRef } from "react"
import AttachmentMessage from "./AttachmentMessage"
import ChatMessage from "./ChatMessage"
import { ChatContext } from "@/app/contexts/ChatContext"

interface ChatListProps{
    chats:ChatData[]
}

export default function ChatList(){
    const {user} = useContext(AuthContext)
    const {chats} = useContext(ChatContext)
    const chatListRef = useRef<HTMLUListElement | null>(null)

    useEffect(()=>{
        const scrollHeight = chatListRef.current?.scrollHeight as number
        chatListRef.current?.scrollBy(0,scrollHeight )
    },[chats])

    return (
        <ul ref={chatListRef} className="h-[55vh] pb-10 bg-[#F0F0F0]  max-h-[55vh] justify-end p-4 overflow-y-scroll">
            {chats.map((chat)=>{
                if(chat.assets){
                    return <AttachmentMessage key={chat.chatId} user={user} {...chat}/>
                }
                return <ChatMessage key={chat.chatId} user={user} {...chat}/>
            })}
        </ul>
    )
}
