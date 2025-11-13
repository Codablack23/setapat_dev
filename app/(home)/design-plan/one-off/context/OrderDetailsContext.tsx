"use client";
import { createContext } from "react";
import { ContextProvider, OrderDetailsObject } from "../interfaces";
import { useOrderDetails } from "../hooks/useOrderDetails";


const defaultContext:OrderDetailsObject  = {
    nextStep:()=>{},
    setNewOrderId(value) {},
    newOrderId:null,
    submitting:false,
    pageSetup:[],
    completedStep:[],
    voucher: null,
    setVoucher:(value)=>{},
    goToStep:(value)=>{},
    updateDesignExtras:(value)=>{},
    addDesignBrief:async(value)=>{},
    submitDesignReview:async(value)=>{},
    updateDesignPreference:(value)=>{},
    updateDesignUploads:(value)=>{},
    designBrief:"",
    setDesignBrief:(value)=>{},
    updateDesignSamples:(value)=>{},
    confidential:false,
    setConfidential:(value)=>{},
    step:1,
    loading:true,
    orderDetail:null,
    designExtras:[],
    designPreference:[],
    designSamples:[],
    designUploads:[],
    amount:5000,
    baseOrderAmount:5000,
    quickDeliveryAmount:5000,
    briefAttachment:[],
    setBriefAttachment:(value)=>{
        console.log(value)
    }
}

export const OrderDetailsContext = createContext<OrderDetailsObject>(defaultContext)

export function OrderDetailsContextProvider(props:ContextProvider){
    const data = useOrderDetails()
    return (
        <OrderDetailsContext.Provider value={data}>
            {props.children}
        </OrderDetailsContext.Provider>
    )
}