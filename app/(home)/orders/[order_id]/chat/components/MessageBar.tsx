import { AuthContext } from "@/app/contexts/AuthContext"
import { ChatContext } from "@/app/contexts/ChatContext"
import MicIcon from "@/app/icons/mic"
import SendIcon from "@/app/icons/send"
import { useAttachment, useOrderDetail } from "@/lib/hooks"
import { useParams } from "next/navigation"
import { FormEventHandler, useContext} from "react"
import { AttachmentButton, AttachmentModal } from "./AddAttachment"


export default function MessageBar(){
    const params = useParams()
    const orderId = params.order_id as string;
    const {user} = useContext(AuthContext)
    const {order} = useOrderDetail()
    const {message,setMessage,sendMessage} = useContext(ChatContext)
    const {open,closeModal,handleSelect} = useAttachment()

    const handleSubmit = ()=>{
        if(!order?.designer){
            return;
         }
        sendMessage({
            message,
            name:user?.firstName,
            reciever:order?.designer as string,
            sender:user?.email,
            senderId:user?.userId,
            orderId,
            sent:false,
            loading:true,
          })
    }
    const handleSendMessage:FormEventHandler<HTMLFormElement> = (e)=>{
        e.preventDefault()
        handleSubmit()
    }

    return (
        <>
            {open && <AttachmentModal closeModal={closeModal} />}
            <form onSubmit={handleSendMessage} className="h-[70px] w-full left-0">
                <div className="flex items-center bg-[#F0F0F0] border-t border-[#d9d9d9] gap-3 p-4 rounded-sm">
                    <div className="flex-[2]">
                        <input className="w-full" value={message} onChange={(e)=>setMessage(e.target.value)} type="text" placeholder="Type your text here" style={{background:"none",outline:"none"}} />
                    </div>
                    <div className="flex justify-end gap-2">
                        {message.length > 0 ?(
                                <button type="submit" disabled={order?.designer?false:true} className="disabled:opacity-50"><SendIcon/></button>
                            )
                            :(
                            <>
                            <AttachmentButton handleSelect={handleSelect}/>
                            <button type="button" >
                                <MicIcon/>
                            </button>
                            </>
                            )
                        }
                    </div>
                </div>
            </form>
        </>
    )
}