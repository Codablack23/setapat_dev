import Spinner from "@/app/(home)/components/Spinner"
import CheckIconFilled from "@/app/icons/check"
import DownloadIcon from "@/app/icons/download"
import MessageErrorIcon from "@/app/icons/error"
import { ChatMessageProps } from "@/lib/interfaces"
import { convertByte,parseJSON } from "@/utils/helpers"
import { Image } from "antd"
import { DateTime } from "luxon"

export default function AttachmentMessage(props:ChatMessageProps){
    if(!props.attachments) return null

    const jsDate = new Date(props.createdAt as string)
    const luxonDate = DateTime.fromJSDate(jsDate)

    const luxonHour = luxonDate.hour > 12 ? (luxonDate.hour - 12) : luxonDate.hour
    const hour = luxonHour > 10 ? `${luxonHour}` : `0${luxonHour}`

    const timestamp =  `${hour}:${luxonDate.minute}`
    const timeofDay:"am"| "pm" = luxonDate.hour > 12 ? "pm" : "am"

    const messageTime = timestamp + timeofDay

    const attachment = props.attachments[0]

    if(props.senderRole === "user"){
        return (
            <li key={props.chatId} className="relative flex justify-end my-2">
                <div className="chat-angle-right"></div>
                <div className={`bg-black items-center inline-block p-2 py-2 max-w-[400px] mr-2 rounded-md `}>
                    <div className="flex gap-5 mr-2">
                        <div className="flex-1">
                            <div className="h-full w-full relative">
                                <div className="absolute w-full h-full flex items-center justify-center z-[10] rounded-md bg-[rgba(0,0,0,0.3)] backdrop-blur-[2px]">
                                    <button>
                                        <DownloadIcon height={24} width={24} fillColor="#ffffff"/>
                                    </button>
                                </div>
                            <Image
                                className="rounded-md w-full object-cover"
                                src={attachment.fileURL}
                                height={"100%"}
                                alt={attachment.name}
                            />
                            </div>
                        </div>
                        <div className="flex-[2]">
                            <div className="text-white text-sm ml-auto">
                                    <p>{attachment.name}</p>
                                    <p className="text-xs">{convertByte(attachment.size)}</p>
                            </div>
                            <div className="flex justify-end mt-8 items-center">
                                { props.loading ? <Spinner height={12} width={12}/> : props.sent && (<p className="text-xs text-white ml-auto font-medium">{messageTime}</p>)}
                            </div>
                        </div>
                    </div>
                </div>
            {/*
                </div>
                <p className="text-white mt-2 text-sm">{props.message}</p>
            */}
        </li>
        )
    }
    return(
        <li key={props.chatId} className="relative my-4">
            <div className="chat-angle-left"></div>
            <div className={`bg-black items-center inline-block p-2 py-2 max-w-[400px] ml-2 rounded-md `}>
                <div className="flex gap-5 mr-2">
                    <div className="flex-1">
                        <div className="h-full w-full relative">
                            <div className="absolute w-full h-full flex items-center justify-center z-[10] rounded-md bg-[rgba(0,0,0,0.3)] backdrop-blur-[2px]">
                                <button>
                                    <DownloadIcon height={24} width={24} fillColor="#ffffff"/>
                                </button>
                            </div>
                        <Image
                            className="rounded-md w-full object-cover"
                            src={attachment.fileURL}
                            height={"100%"}
                            alt={attachment.name}
                        />
                        </div>
                    </div>
                    <div className="flex-[2]">
                        <div className="text-white text-sm ml-auto">
                                <p>{attachment.name}</p>
                                <p className="text-xs">{convertByte(attachment.size)}</p>
                        </div>
                        <div className="flex justify-end mt-8 items-center">
                            { props.loading ? <Spinner height={12} width={12}/> : props.sent && (<p className="text-xs text-white ml-auto font-medium">{messageTime}</p>)}
                        </div>
                    </div>
                </div>
            </div>
        </li>
    )
}