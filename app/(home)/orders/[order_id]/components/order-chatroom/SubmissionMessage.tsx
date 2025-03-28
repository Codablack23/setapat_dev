import DownloadIcon from "@/app/icons/download";
import { ChatMessageProps } from "@/lib/interfaces";
import { convertByte, parseJSON } from "@/utils/helpers";
import { Image } from "antd";
import { v4 } from "uuid";
import { DateTime } from 'luxon';
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";
import { useContext, useState } from "react";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { DownloadContext } from "@/app/contexts/DownloadsContext";
import DownloadButtton from "@/app/setapat-components/DownloadBtn";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";


interface FileInfo {
    name: string,
    fileURL: string,
    size: number,
}

interface SubmissionAssetFormat {
    [pageNumber: string]: {
        pageNumber: number;
        files: {
            [key: string]: FileInfo
        }
    }
}

const defaultAsset: SubmissionAssetFormat = {
    1: {
        pageNumber: 1,
        files: {}
    }
}
interface ImageHolderProps {
    fileInfo:{
        url: string;
        name: string;
        size: number;
    }
}
export function ImageHolder({fileInfo}:ImageHolderProps){
    const [fullscreenOpen,setFullscreenOpen] = useState(false)
    const { downloadedFiles } = useContext(DownloadContext)

    if(!downloadedFiles.includes(fileInfo.url)){
        return(<div className="h-16 w-16 relative">
            <div className="absolute w-full h-full flex items-center justify-center z-[10] rounded-md bg-[rgba(0,0,0,0.3)] backdrop-blur-[2px]">
                <DownloadButtton fileName={fileInfo.name} url={fileInfo.url}>
                    <DownloadIcon height={24} width={24} fillColor="#ffffff" />
                </DownloadButtton>
            </div>
            <Image
                className="rounded-md w-full"
                src={fileInfo.url}
                height={"100%"}
                alt={fileInfo.name}
            />
        </div>)
        }
        return(
            <>
           {fullscreenOpen && (
             <div onClick={()=>setFullscreenOpen(false)} className="h-full w-full fixed  flex items-center justify-center top-0 left-0 bg-[rgba(240,240,240,0.75)] z-[10000] p-4">
             <div className="max-w-[90vw] md:h-[80vh] relative max-h-[90vh] md:max-w-[80vw] flex items-center justify-center flex-1">
                 <div className="relative max-w-[70vw] max-h-[70vh]">
                    <Image src={fileInfo.url} className="w-full max-h-[70vh] object-contain" preview={false} alt={fileInfo.url}/>
                    <button className="absolute -bottom-2 -right-10">
                        <DownloadButtton fileName={fileInfo.name} url={fileInfo.url}>
                            <DownloadIcon height={24} width={24}/>
                        </DownloadButtton>
                    </button>
                 </div>
                 <button className="absolute top-[50%] bg-[#A8A8A8] left-0 h-10 w-10 rounded-full flex items-center justify-center">
                    <ArrowLeftIcon/>
                </button>
                <button className="absolute top-[50%] bg-primary right-0 h-10 w-10 rounded-full flex items-center justify-center">
                    <ArrowRightIcon/>
                </button>
             </div>
             
         </div>
           )}
            <div onClick={()=>setFullscreenOpen(true)} className="h-16 w-16 cursor-pointer relative">
                    <Image
                        className="rounded-md w-full"
                        src={fileInfo.url}
                        height={"100%"}
                        alt={fileInfo.name}
                        preview={false}
                    />
            </div>
        </>
        )
}

export default function SubmissionMessage(props: ChatMessageProps) {
    const { submissionAttachments } = props

    if (!submissionAttachments) {
        return null
    }

    const submissionAttachment = submissionAttachments[0]
    const files = submissionAttachment.files

    const formats = Object.keys(submissionAttachment.files)


    const jsDate = new Date(props.createdAt as string)
    const luxonDate = DateTime.fromJSDate(jsDate)

    const timestamp = luxonDate.toFormat("HH:mm")
    const timeofDay: "am" | "pm" = luxonDate.hour > 12 ? "pm" : "am"

    const messageTime = timestamp + timeofDay



    return (
        <li key={props.chatId} className="relative ml-2 my-2">
            <div className="chat-angle-left"></div>
            <div className={`bg-[#000] items-center inline-block w-10/12 md:w-9/12 mr-2 rounded-lg `}>
                <div className="bg-primary h-6 md:h-12 rounded-t-lg flex items-center px-4">
                    <p className="text-setapat-black text-sm font-medium md:text-base">EXPORT FORMATS</p>
                    <p className="text-sm ml-auto text-setapat-black">Revisions 1/2</p>
                </div>
                <div className="p-2 py-2 relative">
                    <button className="rotate-90 absolute right-2 top-4">
                        <ThreeDotsHorizontalIcon width={18} height={18} fillColor="white" />
                    </button>
                    {formats.map((format, index) => {
                        const fileInfo = files[format];
                        return (
                            <div key={v4()} className="flex gap-5 relative my-1 mr-2">
                                <div className="">
                                    <ImageHolder fileInfo={fileInfo}/>
                                </div>
                                <div className="text-white text-sm">
                                    <p>{fileInfo.name}</p>
                                    <p className="text-xs">{convertByte(fileInfo.size)} {format.toUpperCase()}</p>
                                </div>
                            </div>
                        )
                    })
                    }
                    {/* <p className="text-white mt-2 text-sm">{props.message}</p> */}
                    <div className="flex justify-end items-center">
                        <p className="text-sm text-white font-light">{messageTime}</p>
                    </div>
                </div>
            </div>
        </li>
    )
}