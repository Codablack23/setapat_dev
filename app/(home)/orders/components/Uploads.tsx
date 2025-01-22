"use client";
import ArrowLeftIcon from "@/app/icons/arrow-left"
import ArrowRightIcon from "@/app/icons/arrow-right"
import {Image} from "antd"
import { useState, } from "react"
import { PageSetupDetailCard } from "../../components/PageSetupDetailCard";

interface UploadsContainerProps{
    uploads:string[]
}

interface UploadProps{
    src:string,
    total:number,
    index:number
}

const UploadItem = (props:UploadProps)=>{
    return (
        <div className="w-full">
            <div className="min-h-[308px] card p-1 flex bg-white relative">
                <Image
                    height={"100%"}
                    width={"100%"}
                    className="object-cover rounded-md h-[341px] sm:h-[700px]"
                    src={props.src}
                    alt="empty-upload"
                    preview={false}
                />
                <div className="bg-black card flex items-center justify-center w-6 h-[14px] sm:w-[53px] sm:h-9  text-white absolute bottom-2 rounded-[4px] sm:rounded-md left-2 text-[10px] leading-3 sm:text-lg">{props.index}/{props.total}</div>
            </div>
            <PageSetupDetailCard
             width={240}
             height={640}
             orientation="landscape"
             unit="mm"
             pages={1}
             paperType="A5"
            />
            <div className="flex items-center gap-4">
                <button className="bg-setapat-black text-white inline-flex justify-center items-center my-4 px-2 py-1 font-normal text-sm sm:text-2xl h-6 sm:h-[51px] w-full rounded-md">Download</button>
                <button className="bg-primary text-setapat-black inline-flex justify-center items-center my-4 px-2 py-1 font-normal text-sm sm:text-2xl h-6 sm:h-[51px] w-full rounded-md">Share</button>
            </div>
        </div>
    )
}

export default function UploadContainer(props:UploadsContainerProps){
    const [currentItem,setCurrentItem] = useState(0)
    const uploads = props.uploads
  
    const next = ()=>{
      if(currentItem < uploads.length - 1 ){
          setCurrentItem(currentItem + 1)
      }
    } 
    const prev = ()=>{
      if(currentItem > 0 ){
          setCurrentItem(currentItem - 1)
      }
    }
    return (
        <div className="mt-8 relative">
            <button onClick={prev} className="absolute flex items-center justify-center h-10 w-10 rounded-full top-40 left-0 bg-[#ffcc00]">
                <ArrowLeftIcon iconColor={currentItem > 0?"#000000":"#A8A8A8"} />
            </button>
            <button onClick={next} className="absolute flex items-center justify-center h-10 w-10 rounded-full top-40 right-0 bg-[#ffcc00]">
                <ArrowRightIcon iconColor={currentItem < uploads.length - 1?"#000000":"#A8A8A8"}/>
            </button>
            <div className="sm:w-[80%] mx-auto">
                <UploadItem
                    src={uploads[currentItem]}
                    index={currentItem + 1}
                    total={uploads.length}
                />
            </div>
        </div>
    )
}