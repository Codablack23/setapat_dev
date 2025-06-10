"use client";

import TrashIcon from "@/app/icons/trash";
import { OrderDetailData } from "@/lib/interfaces";
import { useContext, useState } from "react";
import { Loader } from "../../components/Loader";
import Spinner from "../../components/Spinner";
import OrdersService from "@/services/OrdersService";
import { message } from "antd";
import { OrdersContext } from "@/app/contexts/OrdersContext";

interface Props {
    order:OrderDetailData
    fetchOrders:()=>void
}

export default function DeleteOrderButton(props:Props){
    const {fetchOrders} = props
    const [loading,setLoading] = useState(false);
    const [open,setOpen] = useState(false);
    const [messageApi,contextHolder] = message.useMessage()

    const openModal = ()=>setOpen(true);
    const closeModal = ()=>setOpen(false);


    async function handleSubmit(){
        setLoading(true);
        const data = await OrdersService.deleteOrder(props.order.order_id);
        setLoading(false)
        if(data.status !== "success"){
            return messageApi.error(data.message);
        }
        await fetchOrders()
        message.success("Draft Deleted Successfully")
        closeModal();
    }

    return (
        <>
            {contextHolder}
           {
            open && (
                <div className="flex px-[14px] items-center justify-center w-full h-full bg-white top-0 left-0 fixed z-[1000]">
                    <div className="flex-1 max-w-[500px] mx-auto">
                        <div className="px-16 text-center text-white rounded-lg bg-setapat-black py-9">
                            <p className="pb-4 border-b border-white sm:text-xl">
                                {props.order.order_id}
                            </p>
                            <p className="my-2 mb-5 text-sm sm:text-xl">Are you sure you want <br /> to delete this order?</p>
                            <button onClick={closeModal} className="bg-white w-full h-12 flex items-center justify-center sm:text-xl text-black rounded-[7px]">Cancel</button>
                        </div>
                        <div className="mt-7">
                            <button disabled={loading} onClick={handleSubmit} className="flex items-center justify-center w-full h-12 rounded-md disabled:opacity-50 sm:h-14 bg-primary">
                               {
                                loading ? (
                                    <>
                                      <Spinner clasName="hidden lg:inline block" height={28} width={28}/>
                                      <Spinner clasName="lg:hidden" height={24} width={24}/>
                                    </>
                                ) : <span>Continue</span>
                               }
                            </button>
                        </div>
                    </div>
                </div>
            )
           }
            <button onClick={openModal} className="w-6 h-6 sm:h-8 sm:w-8">
                <TrashIcon className="sm:hidden" height={17} width={17} />
                <TrashIcon className="hidden sm:inline-block" height={24} width={24} />
            </button>
        </>
    )
}