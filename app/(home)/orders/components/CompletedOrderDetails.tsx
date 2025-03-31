/* eslint-disable react/no-unescaped-entities */
"use client";
import OrdersTabHeader from "./OrdersTabHeader";
import UploadContainer from "./Uploads";
import EditIcon from "@/app/icons/edit";
import CopyIcon from "@/app/icons/copy";
import OrderReciept from "./OrderReciept";
import { useContext, useEffect, useState } from "react";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { DateTime } from "luxon";
import RateOrderForm from "../[order_id]/components/RateOrderForm";
import { BackHeader2 } from "../../components/shared/BackHeader";
import Spinner from "../../components/Spinner";
import OrdersService from "@/services/OrdersService";
import { notification } from "antd";
// import { useRouter } from "next/navigation";


interface ReceiptButtonProps {
    isReceiptGenerated: boolean,
    orderId: string,
    openReceiptPage: () => void
}
function ReceiptButton(props: ReceiptButtonProps) {
    const { refetch } = useContext(OrderDetailContext)

    const [api,context] = notification.useNotification()

    const [generated,setGenerated] = useState(false);

    const [generating,setGenerating] = useState(false);

    const generateReceipt = async()=>{
        setGenerating(true);
        try {
            const response = await OrdersService.generateReceipt(props.orderId);
            if(response.status !== "success"){
                api.error({
                    message: "Could not generate Receipt",
                    description: response.message,
                })
                return;
            }
            setGenerated(true);
            refetch()
        } finally{
            setGenerating(false);
        }
    }

    if (props.isReceiptGenerated) {
        return (
            <div className="mt-20 sm:mt-34 text-center">
                <button onClick={props.openReceiptPage} className="bg-primary flex items-center justify-center min-w-[156px] h-6 sm:h-[51px] sm:w-full text-sm sm:text-xl px-6 rounded-[7px] text-setapat-black">View Reciept</button>
            </div>
        )
    }
    return (
        <>
        {context}
        <div className="mt-20 sm:mt-34 text-center">
            <button onClick={generateReceipt} disabled={generating} className="bg-setapat-black flex items-center justify-center min-w-[156px] disabled:opacity-60 h-6 sm:h-[51px] sm:w-full text-sm sm:text-xl px-6 rounded-[7px] text-white">
                {generating
                ?<Spinner/>
                :<span>Generate Receipt</span>
                }
            </button>
        </div>
        </>
    )
}

export default function CompletedOrderDetails() {
    const [uploads,setUploads] = useState<string[]>([])
    const { order } = useContext(OrderDetailContext)
    const [open, setOpen] = useState(false)

    useEffect(()=>{
        if(order){
            const orderDesigns = order?.order_submissions[1].design
            const designs = orderDesigns.reduce((acc,design)=>{
                const allFormats = [...acc]
                const formats = Object.keys(design.files).map(format => design.files[format])

                return [...allFormats, ...formats]

            },[] as any[])

            setUploads(designs.map(item=>item.url))
        }
    },[order])

    if (!order) {
        return null
    }


   


    const closeModal = () => {
        setOpen(false)
    }
    const openModal = () => {
        window.scrollTo(0, 0)
        setOpen(true)
    }
  
    const getMeridian = (rawDate: string) => {
        const time = DateTime.fromISO(rawDate)
        return time.hour < 12 ? "am" : "pm"
    }


    const orderTime = DateTime.fromJSDate(new Date(order?.dateAssigned as string)).toFormat("dd LLL yyyy | hh:mm")
    const getReadyDate = (date: string) => DateTime.fromJSDate(new Date(date)).toFormat("dd LLL yyyy | hh:mm",)

    if (open) {
        return (
            <OrderReciept closeModal={closeModal} />
        )
    }

    return (
        <>
            <BackHeader2 title="Order History" />
            <section className="px-4">
                <header className="max-w-[800px] mx-auto">
                    <OrdersTabHeader
                        setActiveTab={() => { }}
                        activeTab="design history"
                    />
                </header>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-12 mt-[60px] sm:mt-7">
                    <div className="sm:col-span-3">
                        <UploadContainer uploads={uploads} />
                    </div>
                    <div className="sm:col-span-2 mt-[38px] sm:mt-0">
                        <header className="flex sm:block justify-between">
                            <header className="sm:flex items-center sm:font-light justify-between sm:mb-10">
                                <p className="text-[10px] sm:text-3xl leading-3">{order?.designType} Design - <span className="capitalize">{order?.designPackage}</span></p>
                                <button className="text-[10px] sm:text-lg inline-flex items-center leading-6">
                                    <span>Edit Order</span>
                                    <EditIcon className="ml-4 sm:hidden" height={"18px"} width={"18px"} />
                                    <EditIcon className="ml-4 hidden sm:inline" height={"24px"} width={"24px"} />
                                </button>
                            </header>
                            <header className="sm:flex items-center justify-between">
                                <p className="text-[10px] sm:text-lg sm:font-bold leading-3 text-end sm:text-left">Order Number</p>
                                <div className="h-[34px] sm:h-12 flex bg-[#E3E3E3] rounded-md items-center px-[7px] sm:px-4">
                                    <p className="text-[10px] text-black sm:text-xl leading-3">{order?.order_id}</p>
                                    <CopyIcon className="ml-8" height={"24px"} width={"24px"} />
                                </div>
                            </header>
                        </header>
                        <div className="mt-[7px] bg-[#F0F0F0] rounded-md p-[14px] py-[29px] sm:py-8">
                            <p className="text-xs leading-[18px] sm:text-xl sm:font-light">{order?.designBrief}</p>
                        </div>
                        <div className="mt-12 sm:mt-8">
                            <header className="h-6 sm:h-[45px] px-[15px] bg-setapat-black text-white flex items-center rounded-t-[7px]">
                                <p className="text-xs sm:text-lg">DESIGN DELIVERY TIME</p>
                            </header>
                            <header className="h-6 sm:h-11 px-[15px] bg-[#E3E3E3] text-setapat-black flex items-center justify-between">
                                <p className="text-[10px] leading-3 sm:text-lg font-light">TOTAL COST</p>
                                <p className="text-xs font-black leading-3 sm:text-lg">₦{order?.amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
                            </header>
                            <div className="px-[14px] py-[7px]">
                                <div className="flex justify-between">
                                    <p className="text-xs sm:text-lg sm:font-medium">Delivery Time</p>
                                    <p className="text-[10px] leading-3 sm:text-lg">{getReadyDate(order?.deliveryDate as string)} {getMeridian(order?.deliveryDate as string)}</p>
                                </div>
                                <div className="flex justify-between mt-[7px]">
                                    <p className="text-xs sm:text-lg sm:font-medium">Order Time</p>
                                    <p className="text-[10px] leading-3 sm:text-lg">{orderTime} {getMeridian(order?.dateAssigned as string)}</p>
                                </div>
                            </div>
                        </div>
                        <ReceiptButton
                            isReceiptGenerated={order?.order_receipts?.length > 0}
                            openReceiptPage={openModal}
                            orderId={order.order_id}
                        />
                        {
                            (order?.order_reviews?.length as number) === 0 && (
                                <RateOrderForm />
                            )
                        }
                    </div>
                </div>
            </section>
        </>
    )
}