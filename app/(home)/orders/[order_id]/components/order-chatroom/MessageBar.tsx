import { AuthContext } from "@/app/contexts/AuthContext"
import { ChatContext } from "@/app/contexts/ChatContext"
import MicIcon from "@/app/icons/mic"
import SendIcon from "@/app/icons/send"
import { useAttachment, useOrderDetail } from "@/lib/hooks"
import { useParams } from "next/navigation"
import { FormEventHandler, useContext, useEffect, useState} from "react"
import { AttachmentButton, AttachmentModal } from "./AddAttachment"
import RecordButton from "../RecordButton"
import { useAudioRecord } from "@/hooks/useAudioRecord"
import { getformattedRecordingTime } from "@/utils/helpers"
import { ref } from "yup"

function useRecording(){
        const hookData = useAudioRecord()
        const {isRecording} = hookData
        const [recordingTime,setRecordingTime] = useState(0)
        const [audioLength,setAudioLength] = useState(0)

        const stopRecord = async()=>{
            const audio = await hookData.stop()
        }

        useEffect(() => {
            if(isRecording){
                const interval = setInterval(() => {
                    setRecordingTime(prev=>prev + 1000)
                },1000)
                setAudioLength(recordingTime)
                return ()=> clearInterval(interval)
            }
            return ()=> setRecordingTime(0)
        },[isRecording,recordingTime])
    
        const {minutes:recordingMinutes,seconds:recordingSeconds} = getformattedRecordingTime(recordingTime)

        return {
            hookData,
            stopRecord,
            recordingMinutes,
            recordingSeconds,
            audioLength,
        }
}

export default function MessageBar(){
    const {hookData,stopRecord,recordingMinutes,recordingSeconds} = useRecording()
    const params = useParams()
    const orderId = params.order_id as string;
    const {user} = useContext(AuthContext)
    const {order} = useOrderDetail()
    const {message,setMessage,sendMessage} = useContext(ChatContext)
    const {open,closeModal,handleSelect} = useAttachment()

    const handleSubmit = ()=>{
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
                <div className="flex items-center bg-[#F0F0F0] gap-3 p-4 rounded-sm">
                    {!hookData.isRecording
                        ?(
                            <div className="flex-[2]">
                                    <input
                                        value={message}
                                        onChange={(e)=>setMessage(e.target.value)}
                                        type="text"
                                        className="text-xs bg-transparent w-full outline-0 placeholder:text-[#A8A8A8] sm:text-base"
                                        placeholder="Type your message here"
                                    />
                            </div>
                        )
                        :<div className="flex-1">
                            <p>{recordingMinutes}:{recordingSeconds}</p>
                        </div>
                    }
                    <div className="flex justify-end gap-2">
                        {message.length > 0 ?(
                            <button type="submit" disabled={message.trim().length === 0} className="disabled:opacity-50">
                                    <SendIcon className="hidden md:inline-block" height={26} width={26}/>
                                    <SendIcon className="md:hidden" height={24} width={20}/>
                            </button>
                            )
                            :(
                            <>
                            {!hookData.isRecording && (<AttachmentButton handleSelect={handleSelect}/>)}
                            <RecordButton {...hookData} stop={stopRecord}/>
                            </>
                            )
                        }
                    </div>
                </div>
            </form>
        </>
    )
}