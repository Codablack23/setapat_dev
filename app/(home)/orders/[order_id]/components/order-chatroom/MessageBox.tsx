import ChevronDown from "@/app/icons/chevron-down";
import ChatList from "./ChatList";
import { useContext } from "react";
import { ChatContext } from "@/app/contexts/ChatContext";

export default function MessageBox(){
    const {chats} = useContext(ChatContext)
    if(chats.length === 0) return null;
    return (
        <section className="bg-[#F0F0F0] w-full">
            <header className="bg-black text-white flex items-center px-4 justify-between rounded-t-lg h-6 lg:h-[45px]">
                <p className="text-sm sm:text-xl uppercase">MESSAGING</p>
                <button>
                    <ChevronDown fillColor="#fff" className="hidden md:inline-block"/>
                    <ChevronDown fillColor="#fff" width={14} height={12} className="md:hidden"/>
                </button>
            </header>
            <ChatList/>
        </section>
    )
}