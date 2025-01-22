"use client";

import { ReactNode, createContext, useEffect, useState } from "react";
import OrdersService from "@/services/OrdersService";
import { OrderDetailData } from "@/lib/interfaces";



interface OrderContext{
    orders:OrderDetailData[],
    loading:boolean,
    fetchOrders:()=>Promise<void>
}

export const OrdersContext = createContext<OrderContext>({
    orders:[],
    loading:true,
    async fetchOrders() {},
})

export default function OrdersContextProvider(props:{children:ReactNode}){
    const [orders,setOrders] = useState<OrderDetailData[]>([])
    const [loading,setLoading] = useState(true)

    async function fetchOrders(){
        const res  = await OrdersService.getOrders()
        if(res.status !== "success") return;
        if(res.data !== null) return;
        if(res.data.orders){
            setOrders(res.data.orders)
        }
    }

    useEffect(()=>{
        async function getOrders(){
            const res  = await OrdersService.getOrders()
            setLoading(false)
            if(res.status !== "success") return;
            if(res.data === null) return;
            if(res.data.orders){
                setOrders(res.data.orders)
            }
        }
        getOrders()
    },[])
    return(
        <OrdersContext.Provider value={{orders,loading,fetchOrders}}>
            {props.children}
        </OrdersContext.Provider>
    )
}