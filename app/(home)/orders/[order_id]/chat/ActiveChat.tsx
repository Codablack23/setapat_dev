"use client"
import SetapatLogo from "@/app/icons/setapat logo";
import { useOrderDetail } from "@/lib/hooks";
import {  useContext, } from "react";
import MessageBar from "./components/MessageBar";
import { Loader } from "@/app/(home)/components/Loader";
import ChatList from "./components/ChatList";
import { ChatContext } from "@/app/contexts/ChatContext";

interface Props {
    order_id: string;
}
export default function ActiveChat(props: Props) {
    const {loading:loadingOrder,order} = useOrderDetail()
    const {loadingChats} = useContext(ChatContext)


    return (
            <div className="lg:ml-[38%] relative  lg:w-[62%]">
                <header className="sticky top-0 bg-[#F0F0F0] mb-4 p-2 flex">
                    <div className="flex items-center gap-4">
                        <div className="bg-white h-20 rounded-full w-20 flex items-center justify-center">
                                <SetapatLogo
                                    height={120}
                                    width={120}
                                />
                        </div>
                        <div>
                            <p className="font-bold text-base">{props.order_id}</p>
                            <p className="flex items-center gap-1">
                                <span className="inline-block h-3 w-3 bg-[#A8A8A8] rounded-full"></span>
                                <span className="text-sm">Offline</span>
                            </p>
                        </div>
                    </div>
                </header>
                {loadingChats || loadingOrder ? <Loader/>:order ? <ChatList/> :null }
                <MessageBar/>
        </div>
    )
}