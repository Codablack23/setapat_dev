/* eslint-disable react/no-unescaped-entities */
"use client";

import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import OrdersTabHeader from "../../components/OrdersTabHeader";
// import UploadContainer from "../../components/Uploads";
import EditIcon from "@/app/icons/edit";
import CopyIcon from "@/app/icons/copy";
import OrderReciept from "../../components/OrderReciept";
import { useState } from "react";
// import { useRouter } from "next/navigation";

export default function Page(){
    const [open,setOpen] = useState(false)

    const closeModal = ()=>{
        setOpen(false)
    }
    const openModal = ()=>{
        setOpen(true)
    }
    const uploads = [
        "/images/grayspringclean.jpg",
        "/images/grayspringclean.jpg",
        "/images/grayspringclean.jpg"
    ]
    return (
        <>
        {open &&  <OrderReciept closeModal={closeModal}/>}
         <section className="px-4">
            <BackHeader2
            title="Design History"
            />
            <header className="max-w-[909px] mx-auto">
                <OrdersTabHeader
                setActiveTab={()=>{}}
                activeTab="design history"
                />
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-12 mt-[60px] sm:mt-7">
                {/* <div className="sm:col-span-3">
                    <UploadContainer uploads={uploads}/>
                </div> */}
                <div className="sm:col-span-2 mt-[38px] sm:mt-0">
                   <header className="flex sm:block justify-between">
                        <header className="sm:flex items-center sm:font-light justify-between sm:mb-10">
                            <p className="text-[10px] sm:text-3xl leading-3">Flyer Design - Basic</p>
                            <button className="text-[10px] sm:text-lg inline-flex items-center leading-6">
                                <span>Edit Order</span>
                                <EditIcon className="ml-4 sm:hidden" height={"18px"} width={"18px"}/>
                                <EditIcon className="ml-4 hidden sm:inline" height={"24px"} width={"24px"}/>
                            </button>
                        </header>
                        <header className="sm:flex items-center justify-between">
                            <p className="text-[10px] sm:text-lg sm:font-bold leading-3 text-end sm:text-left">Order Number</p>
                            <div className="h-[34px] sm:h-12 flex bg-[#E3E3E3] rounded-md items-center px-[7px] sm:px-4">
                                <p className="text-[10px] text-black sm:text-xl leading-3">SAOPBS1707230001</p>
                                <CopyIcon className="ml-8" height={"24px"} width={"24px"}/>
                            </div>
                        </header>
                   </header>
                   <div className="mt-[7px] bg-[#F0F0F0] rounded-md p-[14px] py-[29px] sm:py-8">
                        <p className="text-xs leading-[18px] sm:text-xl sm:font-light">I want a flyer design for a church programm,
                            tittle" Come Take You palce oh Lord, Date 23th Fe
                            2023, Time 5pm,  Take You palce oh Lord, Date 23th Fe
                            2023, Time 5pm, design for a church programm, tittle"
                            Come Take You palce oh Lord, Date 23th Feb 2023,
                            Time 5pm, venue" Sars Rd by happy bite, Rukpukpu.
                        </p>
                   </div>
                   <div className="mt-12 sm:mt-8">
                        <header className="h-6 sm:h-[45px] px-[15px] bg-setapat-black text-white flex items-center rounded-t-[7px]">
                            <p className="text-xs sm:text-lg">DESIGN DELIVERY TIME</p>
                        </header>
                        <header className="h-6 sm:h-11 px-[15px] bg-[#E3E3E3] text-setapat-black flex items-center justify-between">
                            <p className="text-[10px] leading-3 sm:text-lg font-light">TOTAL COST</p>
                            <p className="text-xs font-black leading-3 sm:text-lg">₦5,000</p>
                        </header>
                        <div className="px-[14px] py-[7px]">
                            <div className="flex justify-between">
                                <p className="text-xs sm:text-lg sm:font-medium">Delivery Time</p>
                                <p className="text-[10px] leading-3 sm:text-lg">12 June 2022 | 09:45am</p>
                            </div> 
                            <div className="flex justify-between mt-[7px]">
                                <p className="text-xs sm:text-lg sm:font-medium">Order Time</p>
                                <p className="text-[10px] leading-3 sm:text-lg">12 June 2022 | 09:45am</p>
                            </div>
                        </div>
                   </div>
                   <div className="mt-20 sm:mt-34 text-center">
                        <button onClick={openModal} className="bg-primary min-w-[156px] h-6 sm:h-[51px] sm:w-full text-sm sm:text-xl px-6 rounded-[7px] text-setapat-black">View Reciept</button>
                   </div>
                </div>
            </div>
            <div className="border-b mt-[107px] sm:mt-[214px] border-[#A8A8A8] mb-6"></div>
        </section>
        </>
    )
}