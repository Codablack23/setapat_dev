"use client";

import { ReactNode, createContext } from "react";
import { Data, OrderDetailData } from "@/lib/interfaces";
import { useOrderDetail } from "@/lib/hooks";

interface OrderDetailContext{
    order:OrderDetailData | null,
    loading:boolean,
    voucher:Data|null,
    amount:number,
    completeOrder:()=>void,
    quickDeliveryAmount:number,
    orderEditTotal:number,
    refetch:()=>void,
}

export const OrderDetailContext = createContext<OrderDetailContext>({
    order:null,
    voucher:null,
    loading:true,
    amount:0,
    completeOrder:()=>{},
    quickDeliveryAmount:1250,
    orderEditTotal:0,
    refetch:()=>{}
})

export default function OrderDetailContextProvider(props:{children:ReactNode}){
    const contextData = useOrderDetail()
    return(
        <OrderDetailContext.Provider value={contextData}>
            {props.children}
        </OrderDetailContext.Provider>
    )
}