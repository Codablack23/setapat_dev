'use client'
import { useState, useEffect } from "react"
import Link from "next/link";
import { Image, message } from "antd"
import OrderSearch from "../orders/components/OrderSearch"
import OrdersTabHeader from "../orders/components/OrdersTabHeader"
// import grayclean from "../../../public/images/grayspringclean.jpg"
import EditIcon from "@/app/icons/edit";
import { bg } from "date-fns/locale";
import Receipt from "./components/Receipt";
import ArrowRightIcon from "@/app/icons/arrow-right";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import PageSetupDisplay from "../design-plan/one-off/components/PageSetupDisplay";





export default function Page () {
    const [activeTab,setActiveTab] = useState("pending")
    const [color,changeColor] = useState("setapat-black");
    const [messageApi,contextProvider] = message.useMessage()
    const [searchQuery,setSearchQuery] = useState("")
    const copyOrderID = ()=>{
      navigator.clipboard.writeText("")
      messageApi.success("order number copied to your clipboard")
    }

  return (
    <section>   
        <div className="order-container px-2">
            <OrdersTabHeader activeTab={activeTab} setActiveTab={setActiveTab}/>
            <OrderSearch searchOrder={setSearchQuery}/>
        </div>     
        
        <div className="flex-col px-2 md:flex md:flex-row w-full sm:gap-[130px]" >

            <div className="md:w-1/2 ">

                <div className="">
                    <div>
                        <Image preview= {false} height={"100%"} width={"100%"} src="/images/grayspringclean.jpg" alt="copy"/>
                        </div>
                            
                        <div className="hidden w-12 h-12 relative bottom-52 -mt-10 right-14 rounded-full bg-yellow-400 md:flex items-center justify-center" > <ArrowLeftIcon /> </div>
                        <div className="hidden w-12 h-12 relative bottom-52 -mt-10 ml-72 left-[202px] rounded-full bg-yellow-400 md:flex items-center justify-center" > <ArrowRightIcon /> </div>
                    </div>
                    <div className="-mt-2 text-xs" >
                        <PageSetupDisplay />
                    </div>
                
                <div className="mt-10 w-full md:text-base text-sm flex gap-2 ">
                    <button className="w-full bg-black p-2 rounded-md mt-4 mb-8 text-white">
                        Download
                    </button>
                    <button className="w-full bg-primary p-2 rounded-md mt-4 mb-8 text-black" >
                        Share
                    </button>
                </div>

            </div>


            <div className="md:w-1/2 " >

                    <div className="flex justify-between " >
                        <h1 className="md:text-2xl text-xl" >Flyer Design - Basic</h1>

                        <div className="flex gap-2 items-center" >
                            <p className="md:text-base text-sm" >Edit Order</p>
                            <EditIcon />    
                        </div>
                    </div>

                    <div className="p-2 w-full">
                        <div className="flex items-center gap-4">
                            <p className="w-[138px] text-[#A8A8A8] font-bold text-sm">Order Number</p>
                            
                            <div className="p-2 flex w-full bg-[#E3E3E3] rounded-md items-center justify-between">
                                <p className="text-sm sm:text-lg font-semibold">SAOPBS1707230001</p>
                                <button onClick={copyOrderID} className="w-4 h-4 sm:h-6 sm:w-6">
                                    <Image preview= {false} height={"100%"} width={"100%"} src="/icons/copy-active.png" alt="copy"/>
                                </button>
                            </div>
                        </div>
                        
                        <div className="w-full  bg-[#E3E3E3] rounded-md" >
                        <p className="font-bold pl-4 pt-4 text-[#A8A8A8] md:text-base text-sm my-4">Design Brief</p>
                        <div className="md:text-base text-sm -mt-2 pl-2  h-[160px] px-2" style={{wordBreak:"break-word"}}>
                            <p>I want a flyer design for a church programm,title &quot;Come Take You palce oh Lord, Date 23th Fe 2023, Time 5pm, venue&quot; Sars Rd by HappyBite, Rukpukpu.</p>
                        </div>
                        </div>
                        

                        <div className="text-white md:text-base text-sm mt-7 w-full rounded-t-md bg-black ">
                            <p className="p-2" >DESIGN DETAILS</p>
                        </div>
                        <div className="w-full flex items-center justify-between md:text-base text-sm bg-setapat-gray ">
                            <p className="p-2 " >TOTAL COST</p>
                            <p className="p-2 font-bold" >N5000</p>
                        </div>
                        <div className="w-full mt-4 flex items-center justify-between md:text-base text-sm ">
                        <p className="font-bold" >Delivery Time</p>
                        <p className="" >12 June 2022 | 09:45am</p>
                        </div>
                        <div className="w-full mt-4 flex items-center justify-between md:text-base text-sm ">
                        <p className="font-bold" >Order Time</p>
                        <p className="" >12 June 2022 | 09:45am</p>
                        </div>
                        
                        {/* <Link href="?modal:true"> */}

                        <Link href="./orderhistory/receipt">
                        <button onClick={ () => {
                            changeColor("#FFCC00")
                        } }
                        style= {{ backgroundColor: `${ color }`} }
                         className={`w-full bg-setapat-black p-2 rounded-md md:text-base text-sm mt-16 text-black`}>  
                             <span className="text-white" > Generate Receipt</span>
                            {/* <span className="text-black" >View Receipt</span> */}
                            <Receipt />
                        </button>
                        </Link>
                       



                    </div>


            </div>


        </div>

    </section>
  )
}
