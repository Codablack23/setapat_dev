import Spinner from "@/app/(home)/components/Spinner"
import CheckIconFilled from "@/app/icons/check"
import MessageErrorIcon from "@/app/icons/error"
import { ChatMessageProps } from "@/lib/interfaces"

export default function ChatMessage(props:ChatMessageProps){
    if(props.senderId === props.user?.user_id || props.senderId === props.user?.userId ){
        return (
            <li key={props.chatId} className="relative flex justify-end my-2">
            <div className="chat-angle-right"></div>
            <div className={`bg-black items-center inline-block p-2 py-2 max-w-[400px] mr-2 rounded-md `}>
                <p className="text-white text-sm pr-8 mb-1">{props.message}</p>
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
        <li key={props.chatId} className="relative my-2">
            <div className="chat-angle-left"></div>
            <div className={`bg-black items-center inline-block p-2 py-2 max-w-[400px] ml-1 rounded-md `}>
                <p className="text-white text-sm pr-8 mb-1">{props.message}</p>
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