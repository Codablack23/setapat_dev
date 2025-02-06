"use client"

import { DesignAssets, OrderDetailData} from "@/lib/interfaces"
import ConfidentialButton from "./ConfidentialButton"
import OrderNumber from "./OrderNumber"
import OrderDateDetails from "./OrderDateDetails"
import OrderChatRoom from "./OrderChatRoom"
import { parseJSON } from "@/utils/helpers"
import CompleteOrderButton from "./CompleteOrderButton"
import ViewUploads, { UploadModal } from "./ViewUploads"
import { useContext, useState } from "react"
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard"
import ViewPageSetup from "./ViewPageSetup"
import { Data } from "../interfaces"
import { OrderDetailContext } from "@/app/contexts/OrderContext"


export default function OrderDetails(){
    const [open,setOpen] = useState(false)
    const {order:orderDetail} = useContext(OrderDetailContext)
    const order = orderDetail as OrderDetailData
    const pageSetup = order.pageSetup[0]
    const designAssets = parseJSON<DesignAssets>(order?.designAssets as string,{
        images:[],
        designSamples:[],
        preferences:[]
    })
    const designExtras = parseJSON<Data[]>(order.designExtras,[])

    async function copyId(){
        await navigator.clipboard.writeText(order.order_id)
    }

    return(
    <div className="grid md:grid-cols-2 sm:gap-20 mt-7">
         <UploadModal open={open} designAssets={designAssets} onClose={()=>{setOpen(false)}}/>
        <div>
            <header className="my-[10px] flex items-center justify-between">
                <div className="lg:min-w-[148px]">
                    <p className="sm:text-[#A8A8A8] text-[10px] sm:text-lg capitalize pt-6 sm:pt-0">{order.designType} Design - {order.designPackage}</p>
                </div>
                <div className="flex items-center md:hidden">
                    <OrderNumber order={order} copyId={copyId}/>
                </div>
            </header>
            <div className="mt-4 rounded-md ">
                <div className="sm:border border-[#A8A8A8] bg-[#F0F0F0] px-4 py-6 rounded-md">
                    <p className="text-xs leading-[18px] sm:text-base" style={{wordBreak:"break-all"}}>{order.designBrief}</p>
                </div>
            <PageSetupDetailCard
            {...pageSetup}
            />
            </div>
            <div className="mt-[7px] sm:mt-4 sm:my-4 px-[14px] bg-[#E3E3E3] h-6 sm:h-11 flex items-center justify-between">
                <p className="uppercase sm:font-bold text-[10px] sm:text-base text-[#333333]">total Cost</p>
                <p className="uppercase text-xs sm:text-base font-bold">₦{order.amount.toLocaleString()}</p>
             </div>
            <div className="h-[1px] bg-[#A8A8A8] my-2" />
            <ViewPageSetup/>
            <ViewUploads openModal={()=>setOpen(true)} designAssets={designAssets}/>
        </div>

        <div>
            <div className="md:hidden">
                {order.confidential && <ConfidentialButton confidential={order.confidential}/>}
            </div>
            <div className="hidden md:block">
                <OrderNumber order={order} copyId={copyId}/>
            </div>
            <div className="h-[1px] sm:hidden bg-[#A8A8A8] my-2"></div>
            <OrderDateDetails order={order}/>
            <div className="hidden md:block">
                {order.confidential && <ConfidentialButton confidential={order.confidential}/>}
            </div>
            <OrderChatRoom/>
            <CompleteOrderButton/>
        </div>
    </div>
    )
}