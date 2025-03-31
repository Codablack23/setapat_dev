"use client"

import { ButtonHTMLAttributes, MouseEventHandler, useState } from "react";
import { api } from "@/services/repo";
import OrdersService from "@/services/OrdersService";

interface DownloadReceiptButttonProps extends ButtonHTMLAttributes<HTMLButtonElement>{
    orderId: string
    onFail?:(err:unknown) => void;
    onSuccess?:() => void;
}

const downloadImage = async (order_id:string,receiptType:"image" | "pdf" = "image") => {

   const res = await OrdersService.downloadReceipt(order_id,receiptType)
    const blob = res?.blob;
    if(!blob){
        throw new Error("Invalid download assets");
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${order_id}-receipt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};


export default function useDownloadReceipt(props:DownloadReceiptButttonProps){
    const [loading,setLoading] = useState(false);
    const handleDownload = async()=>{
        try {
            setLoading(true);
            await downloadImage(props.orderId);
            props.onSuccess!()
        } catch (error) {
            console.log(error);
            if(!props.onFail)  return false;
            props.onFail!(error);
        }
        finally{
            setLoading(false);
        }
    }

    return {handleDownload,loading}

}