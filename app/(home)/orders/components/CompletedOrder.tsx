"use client";

import Link from "next/link";
import { message,Image } from 'antd';
import { OrderDetailData } from "@/lib/interfaces";
import DownloadIcon from "@/app/icons/download";
import EditIcon from "@/app/icons/edit";
import ShareIcon from "@/app/icons/share";
import { parseJSON } from "@/utils/helpers";
import { useParams } from "next/navigation";


interface Props {
    order:OrderDetailData
}

interface DesignSubmissionsDesignObject{
    pageNumber:number,
    files:{
        [key:string]:{
            fileURL:string,
            format:string,
            name:string,
            size:number
        }
    }
}

export default function CompletedOrder(props: Props) {

    const params = useParams()

    console.log(params)

    const [messageApi,contextProvider] = message.useMessage()
    const {order} = props

    const copyOrderID = ()=>{
        navigator.clipboard.writeText(order.order_id)
        messageApi.success("order number copied to your clipboard")
    }

    const submissions:string[] = []

    // order.order_submissions.forEach((submission)=>{
        const acceptedSumission = order.order_submissions[order.order_submissions.length - 1]
        const designData = parseJSON<DesignSubmissionsDesignObject[]>(acceptedSumission && acceptedSumission.design,[])
        designData.forEach(item=>{
            const files = item.files
            const fileKeys = Object.keys(files)
            fileKeys.forEach(key=>{
                submissions.push(files[key].fileURL)
            })
        })

    // })

    console.log(submissions)

    return(
        <div className="w-full">
            {contextProvider}
            <section  className="bg-[#F0F0F0] rounded-t-lg">
            <header className="bg-[#333333] text-white flex items-center justify-center h-6 md:h-11 rounded-t-lg text-center uppercase text-xs sm:text-base">
                <p>COMPLETED</p>
            </header>
            <div className="flex p-3 gap-2 sm:gap-4">
                <div className="flex-[2]">
                    <Link href={`/orders/${order.order_id}`}>
                    <div className="relative border rounded-md bg-white border-[#A8A8A8] h-[156px] w-[156px] md:h-[340px] md:w-[340px]">
                        <Image className="object-contain max-w-full" height={"100%"} width={"100%"}  preview={false} src={submissions[1]} alt="order-image-placeholder"/>
                        <div className="absolute  bottom-2 left-2 bg-black rounded text-white w-[28px] h-[14px] sm:w-[53px] sm:h-[36px] flex items-center justify-center">
                            <span className="text-[10px] sm:text-base">1/{submissions.length}</span>
                        </div>
                    </div>
                    </Link>
                </div>
                <div className="flex-1 sm:flex-[3]">
                        <div className="w-full">
                        <p className="text-[#A8A8A8] font-bold text-[10px] sm:text-base">Order Number</p>
                        <div className="p-2 h-[34px] sm:h-12 mb-2 flex bg-[#E3E3E3] rounded-md items-center justify-between">
                            <div>
                                <p className="text-[10px] leading-4 sm:text-lg font-semibold">{order.order_id}</p>
                            </div>
                            <button onClick={copyOrderID} className="ml-[23px] h-6 w-6">
                                <Image preview={false} height={"100%"} width={"100%"} src="/icons/copy-active.png" alt="copy"/>
                            </button>
                        </div>
                        <p className="font-bold text-[#A8A8A8] text-[9px] leading-3 sm:text-xl sm:my-4">Design Brief</p>
                        <p className="text-[9px] leading-3 sm:text-xl" style={{wordBreak:"break-word"}}>{order.designBrief.slice(0,100)}...</p>
                        <div className="flex gap-3 my-3 sm:my-6 items-center">
                            <button className="h-6 w-6 sm:h-8 sm:w-8">
                                <DownloadIcon className="sm:hidden" height={16} width={16} />
                                <DownloadIcon className="hidden sm:inline-block" height={24} width={24}/>
                            </button>
                            <button className="h-6 w-6 sm:h-8 sm:w-8">
                                <ShareIcon className="sm:hidden" height={17} width={17} />
                                <ShareIcon className="hidden sm:inline-block" height={24} width={24} />
                            </button>
                            <Link href={`/orders/${order.order_id}/edit`}>
                                <button className="h-6 w-6 sm:h-8 sm:w-8">
                                    <EditIcon className="sm:hidden" height={17} width={17} />
                                    <EditIcon className="hidden sm:inline-block" height={24} width={24} />
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            </section>
        </div>
    )
}

