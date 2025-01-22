import Spinner from "@/app/(home)/components/Spinner"
import { AuthContext } from "@/app/contexts/AuthContext"
import {ChatContext} from "@/app/contexts/ChatContext"
import AttachmentPin from "@/app/icons/file-attachment"
import { fileFormats } from "@/lib/constants"
import { useOrderDetail } from "@/lib/hooks"
import { AttachmentButtonProps, AttachmentModalProps } from "@/lib/interfaces"
import Firebase from "@/services/Firebase"
import { Image, message } from "antd"
import { useParams } from "next/navigation"
import { useContext, useState } from "react"

export function AttachmentButton(props:AttachmentButtonProps){
    return (
        <>
            <label htmlFor="attachment" className="curson-pointer">
                <AttachmentPin className="hidden md:inline-block" height={26} width={26}/>
                <AttachmentPin className="md:hidden" height={24} width={20}/>
            </label>
            <input type="file" accept={fileFormats.join(",")} onInput={props.handleSelect} name="" id="attachment" className="hidden"/>
        </>
    )
}

export function AttachmentModal(props:AttachmentModalProps){
    const params = useParams()
    const orderId = params.order_id as string;
    const {user} = useContext(AuthContext)
    const {order} = useOrderDetail()
    const {setMessage,message:caption,sendMessage,asset} = useContext(ChatContext)

    const handleSubmit = (assets:string)=>{
        sendMessage({
            message:caption,
            assets,
            name:user?.firstName,
            reciever:order?.designer as string,
            sender:user?.email,
            senderId:user?.userId,
            orderId,
            sent:false,
            loading:true,
        })
    }

    const [uploading,setUploading] = useState(false)
    const handleAddAttachment = async()=>{
        setUploading(true)
        const assetURL = await Firebase.uploadFiles(asset?.file as File)
        setUploading(false)
        if(!assetURL){
            message.error("Sorry could not upload attachment")
            return;
        }
        props.closeModal()

        const fileType = asset?.file.type as string

        handleSubmit(JSON.stringify({
            name:asset?.name as string,
            size:asset?.size as number,
            type:fileType.slice(fileType.indexOf("/")+1),
            fileURL:assetURL
        }))

    }
    return (
        <div className="bg-[rgba(0,0,0,0.3)] flex items-center justify-center fixed top-0 left-0 w-full h-full">
            <div className="flex-1 max-w-[300px] p-6 py-4 bg-white card rounded-md">
                <header className="flex items-center justify-between">
                    <p className="text-lg font-semibold">Send Attachment</p>
                </header>
                <div className="bg-gray-200 h-[180px] flex items-center justify-center relative my-4">
                    {uploading && (
                        <div className="absolute h-full w-full bg-[rgba(250,250,250,0.4)] backdrop-blur-[2px] top-0 z-[10] flex items-center justify-center">
                            <Spinner/>
                        </div>
                    )}
                    <Image src={asset?.fileURL} preview={false} height={"100%"} className="h-[180px] w-full object-contain" alt={asset?.name} />
                </div>
                <div className="flex my-2">
                    <input onChange={(e)=>setMessage(e.target.value)} value={caption} style={{outline:"none"}} type="text" placeholder="Add Caption" className="border-b text-base py-1 px-2 w-full border-gray-300"  />
                </div>
                <div className="flex items-center font-bold justify-between">
                    <button onClick={props.closeModal}>Cancel</button>
                    <button onClick={handleAddAttachment}>Send</button>
                </div>
            </div>
        </div>
    )
}