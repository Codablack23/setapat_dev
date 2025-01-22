import Spinner from "@/app/(home)/components/Spinner"
import CheckIconFilled from "@/app/icons/check"
import DownloadIcon from "@/app/icons/download"
import MessageErrorIcon from "@/app/icons/error"
import { ChatMessageProps } from "@/lib/interfaces"
import { convertByte,parseJSON } from "@/utils/helpers"
import { Image } from "antd"

export default function AttachmentMessage(props:ChatMessageProps){
    const attachment = parseJSON(props.assets as string,{fileURL:"",size:0,name:""})
    if(props.senderId === props.user?.userId){
        return (
            <li key={props.chatId} className="relative flex justify-end my-2">
            <div className="chat-angle-right"></div>
            <div className={`bg-[#333333] items-center inline-block p-2 py-2 max-w-[400px] mr-2 rounded-md `}>
                <div className="flex gap-5 mr-2">
                    <div className="text-white text-sm">
                        <p>{attachment.name}</p>
                        <p className="text-xs">{convertByte(attachment.size)}</p>
                    </div>
                    <div className="ml-auto">
                        <div className="h-16 w-16 relative">
                            <div className="absolute w-full h-full flex items-center justify-center z-[10] rounded-md bg-[rgba(0,0,0,0.3)] backdrop-blur-[2px]">
                                <button>
                                    <DownloadIcon height={24} width={24} fillColor="#ffffff"/>
                                </button>
                            </div>
                           <Image
                            className="rounded-md w-full"
                            src={attachment.fileURL}
                            height={"100%"}
                            alt={attachment.name}
                           />
                        </div>
                    </div>
                </div>
                <p className="text-white mt-2 text-sm">{props.message}</p>
                <div className="flex justify-between items-center">
                    {props.sent && (<p className="text-xs text-white font-medium">9:45pm</p>)}
                    {props.loading
                    ? <Spinner height={12} width={12}/>
                    :props.sent
                    ?<div className="block ml-auto"><CheckIconFilled height={12} width={12}/></div>
                    :<div className="block ml-auto"><MessageErrorIcon height={12} width={12}/></div>
                    }
                </div>
            </div>
        </li>
        )
    }
    return(
        <li key={props.chatId} className="relative">
            <div className="chat-angle-left"></div>
            <div className="flex gap-5 mr-2">
                    <div className="text-white text-sm">
                        <p>{attachment.name}</p>
                        <p className="text-xs">{convertByte(attachment.size)}</p>
                    </div>
                    <div className="ml-auto">
                    <div className="h-16 w-16 relative">
                        <div className="absolute w-full h-full flex items-center justify-center z-[10] rounded-md bg-[rgba(0,0,0,0.3)] backdrop-blur-[2px]">
                            <button>
                                <DownloadIcon height={24} width={24} fillColor="#ffffff"/>
                            </button>
                        </div>
                        <Image
                        className="rounded-md w-full"
                        src={attachment.fileURL}
                        height={"100%"}
                        alt={attachment.name}
                        />
                    </div>
                    </div>
                </div>
                <p className="text-white mt-2 text-sm">{props.message}</p>
                <div className="flex justify-between items-center">
                    {props.sent && (<p className="text-xs text-white font-medium">9:45pm</p>)}
                    {props.loading
                    ? <Spinner height={12} width={12}/>
                    :props.sent
                    ?<div className="block ml-auto"><CheckIconFilled height={12} width={12}/></div>
                    :<div className="block ml-auto"><MessageErrorIcon height={12} width={12}/></div>
                    }
            </div>
        </li>
    )
}