import { ChatContext } from "@/app/contexts/ChatContext"
import AttachmentPin from "@/app/icons/file-attachment"
import MicIcon from "@/app/icons/mic"
import SendIcon from "@/app/icons/send"
import { useContext } from "react"


export default function SendButton(){
    const {message} = useContext(ChatContext)
    if(message.length > 0){
        return (
            <div className="flex flex-1 justify-end gap-2">
                <button className="h-6 w-6 md:w-9 items-center justify-center  md:h-9">
                    <SendIcon className="hidden md:inline-block" height={26} width={26}/>
                    <SendIcon className="md:hidden" height={24} width={20}/>
                </button>
            </div>
        )
    }
    return (
        <div className="flex flex-1 justify-end gap-2">
            <button className="h-6 w-6 md:w-9 items-center justify-center  md:h-9">
                <AttachmentPin className="hidden md:inline-block" height={26} width={26}/>
                <AttachmentPin className="md:hidden" height={24} width={20}/>
            </button>
            <button className="h-6 w-6 md:w-9 items-center justify-center  md:h-9">
                <MicIcon className="md:hidden" height={20} width={16} />
                <MicIcon className="md:inline-block hidden"/>
            </button>
        </div>
    )
}