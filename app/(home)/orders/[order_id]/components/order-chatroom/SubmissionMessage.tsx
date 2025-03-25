import DownloadIcon from "@/app/icons/download";
import { ChatMessageProps } from "@/lib/interfaces";
import { convertByte, parseJSON } from "@/utils/helpers";
import { Image } from "antd";
import { v4 } from "uuid";
import { DateTime } from 'luxon';
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";
import { useContext } from "react";
import { OrderDetailContext } from "@/app/contexts/OrderContext";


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
                                    <div className="h-16 w-16 relative">
                                        <div className="absolute w-full h-full flex items-center justify-center z-[10] rounded-md bg-[rgba(0,0,0,0.3)] backdrop-blur-[2px]">
                                            <button>
                                                <DownloadIcon height={24} width={24} fillColor="#ffffff" />
                                            </button>
                                        </div>
                                        <Image
                                            className="rounded-md w-full"
                                            src={fileInfo.url}
                                            height={"100%"}
                                            alt={fileInfo.name}
                                        />
                                    </div>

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