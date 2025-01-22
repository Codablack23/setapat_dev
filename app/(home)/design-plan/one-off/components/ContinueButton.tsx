import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext"
import { useRouter } from "next/navigation"
import { ReactNode, useContext, useState } from "react"
import { notification, message } from 'antd';
import Spinner from '@/app/(home)/components/Spinner';
import { getOrderTotal } from "../lib/utils";


export default function ContinueButton(){
    const {submit,newOrder,pageSetup} = useContext(OneOffOrderContext)
    const router = useRouter()
    const [api, contextHolder] = notification.useNotification();

    const openNotification = (message:ReactNode,description:ReactNode) => {
        api.error({
            message,
            description,
            duration: 10,
        });
    };

    const [loading,setLoading] = useState(false)
    const handleSubmit=async()=>{
        setLoading(true)
        const res = await submit()
        if(res.status === "success"){
            return router.push(`/design-plan/one-off/order-details/${res.data.order_id}`)
        }
        setLoading(false)
        openNotification(res.error_code,res.message)
    }

    const orderTotal = getOrderTotal(newOrder,pageSetup.length);

    if(loading) {
        return (
            <>
                {contextHolder}
                <button className="bg-primary text-base border border-primary hover:shadow-md hover:border-setapat-black hover:bg-white flex items-center justify-center rounded-md text-center h-12 w-full text-medium">
                    <Spinner/>
                </button>
            </>
        )
    }


    return (
        <>
            {contextHolder}
            <button onClick={handleSubmit} className="bg-primary hover:shadow-md border border-primary hover:border-setapat-black hover:bg-white rounded-md text-center h-12 w-full text-base">
                Continue <b className="font-bold">₦{orderTotal}</b>
            </button>
        </>
    )
}