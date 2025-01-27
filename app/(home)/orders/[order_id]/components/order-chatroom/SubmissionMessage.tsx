import DownloadIcon from "@/app/icons/download";
import { ChatMessageProps } from "@/lib/interfaces";
import { convertByte, parseJSON } from "@/utils/helpers";
import { Image } from "antd";
import { v4 } from "uuid";
import { DateTime } from 'luxon';


interface FileInfo{
    name:string,
    fileURL:string,
    size:number,
}

interface SubmissionAssetFormat{
   [pageNumber:string]:{
    pageNumber: number;
    files:{
        [key:string]:FileInfo
    }
   }
}

const defaultAsset:SubmissionAssetFormat = {
  1:{
    pageNumber:1,
    files:{}
  }
}

export default function SubmissionMessage(props:ChatMessageProps){

    const assets = parseJSON(props.assets as string,defaultAsset)

    console.log({assets})

    const submissions = Object.keys(assets).map(key => assets[key])


    const jsDate = new Date(props.createdAt as string)
    const luxonDate = DateTime.fromJSDate(jsDate)

    const timestamp =  luxonDate.toFormat("HH:mm")
    const timeofDay:"am"| "pm" = luxonDate.hour > 12 ? "pm" : "am"

    const messageTime = timestamp + timeofDay



    return (
        <li key={props.chatId} className="relative ml-2 my-2">
            <div className="chat-angle-left"></div>
            <div className={`bg-[#000] items-center inline-block w-10/12 md:w-9/12 mr-2 rounded-lg `}>
                <div className="bg-primary h-6 md:h-12 rounded-t-lg flex items-center px-4">
                    <p className="text-[#707070] text-sm font-medium md:text-lg">EXPORT FORMATS</p>
                </div>
                <div className="p-2 py-2">
                {submissions.map((submission)=>{
                    const formats = Object.keys(submission.files);
                    return formats.map((format)=>{
                        const fileInfo = submission.files[format as any];
                        return (
                            <div key={v4()} className="flex gap-5 my-1 mr-2">
                                <div className="">
                                    <div className="h-16 w-16 relative">
                                        <div className="absolute w-full h-full flex items-center justify-center z-[10] rounded-md bg-[rgba(0,0,0,0.3)] backdrop-blur-[2px]">
                                            <button>
                                                <DownloadIcon height={24} width={24} fillColor="#ffffff"/>
                                            </button>
                                        </div>
                                    <Image
                                        className="rounded-md w-full"
                                        src={fileInfo.fileURL}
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
                    
                })}
                {/* <p className="text-white mt-2 text-sm">{props.message}</p> */}
                <div className="flex justify-end items-center">
                    <p className="text-sm text-white font-light">{messageTime}</p>
                </div>
                </div>
            </div>
        </li>
    )
}