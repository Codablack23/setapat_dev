import { ChatContext } from "@/app/contexts/ChatContext";
import { ChangeEventHandler, useContext } from "react";
import SendButton from "./SendButton";

export default function TextInput(){
    const {message,setMessage} = useContext(ChatContext)
    const handleText:ChangeEventHandler<HTMLInputElement> = (e)=>{
        setMessage(e.target.value)
    }
    return (
        <div className="flex items-center cursor-pointer bg-[#F0F0F0] gap-3 px-4 h-12 rounded">
        <div className="flex-[2]">
            <input
            value={message}
            onChange={handleText}
            className="text-xs bg-transparent w-full outline-0 placeholder:text-[#A8A8A8] sm:text-base"
            placeholder="Type your message here"
            />
        </div>
        <SendButton />
    </div>
    )
}