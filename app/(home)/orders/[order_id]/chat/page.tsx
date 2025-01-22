import  ChatContextProvider from "@/app/contexts/ChatContext"
import ActiveChat from "./ActiveChat"
import AllChats from "./AllChats"

interface PageProps{
    params:{
        order_id:string
    }
}

export default function Page({params}:PageProps){
    return (
        <div className="relative sm:py-6 min-h-[65vh]">
            <ChatContextProvider>
                <AllChats/>
                <ActiveChat order_id={params.order_id}/>
            </ChatContextProvider>
        </div>
    )
}