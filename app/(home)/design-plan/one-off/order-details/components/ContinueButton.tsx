import { useContext, useState } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext"
import { notification } from "antd";
import Spinner from "@/app/(home)/components/Spinner";
import usePayment from "../hooks/usePayment";
import OrdersService from "@/services/OrdersService";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/app/contexts/AuthContext";
import { FlutterWaveResponse } from "flutterwave-react-v3/dist/types";

interface Props{
    isValid:boolean,
}

export default function ContinueButton(props:Props){
    const [api,contextHolder] = notification.useNotification()
    const {isValid} = props
    const {addDesignBrief,orderDetail,designExtras} = useContext(OrderDetailsContext)
    const handleSubmit = () =>{
        addDesignBrief((error)=>{
            api.error({
                message:error.error_code,
                description:error.error_message || error.error
            })
        })
    }
    const total = orderDetail?.amount + designExtras.length * 1000
    return (
        <>
        {contextHolder}
        <button
        onClick={handleSubmit}
        disabled={!isValid} className={"mt-[9px] sm:mt-4 sm:my-4 flex items-center justify-center w-full bg-[#FFCC00] disabled:bg-[#A8A8A8] disabled:text-white disabled:cursor-not-allowed sm:text-xl text-base h-[48px] rounded-md"}>
            <span className={`${isValid?"text-black font-normal":"text-white"}`}>Continue</span>
            {!isValid
            ?null
            :<span className="font-black pl-1 text-black"> ₦{total.toLocaleString(undefined,{maximumFractionDigits:4})} </span>
            }
        </button>
        </>
    )
}
export function DesignReviewContinueBtn(){
    const [api,contextHolder] = notification.useNotification()
    const {submitDesignReview,submitting,orderDetail,designExtras} = useContext(OrderDetailsContext)
    const handleSubmit = () =>{
        submitDesignReview((error)=>{
            api.error({
                message:error.error_code || "An Error Occurred",
                description:error.error_message || error.error
            })
        })
    }
    const total = orderDetail?.amount + designExtras.length * 1000
    return (
        <>
        {contextHolder}
        <button
        onClick={handleSubmit}
        disabled={submitting} className={"flex items-center justify-center my-4 w-full bg-[#FFCC00] disabled:cursor-not-allowed lg:text-xl text-base py-[15px] rounded-md"}>
            {submitting
            ?<Spinner height={24} width={24}/>
            :<span className="">
                <span className="">Proceed to Pay</span>
                <span className="pl-2 font-black">₦{total.toLocaleString(undefined,{maximumFractionDigits:4})}</span>
            </span>
            }
        </button>
        </>
    )
}
export function PaymentContinueBtn(){
    const router = useRouter()
    const [loading,setLoading] = useState(false)
    const [api,contextHolder] = notification.useNotification()
    const {orderDetail,designExtras} = useContext(OrderDetailsContext)
    const {user} = useContext(AuthContext)
    const total = orderDetail?.amount + designExtras.length * 1000

    const onFlutterWave = async(res:FlutterWaveResponse) =>{
        if(res.status === "error"){
            setLoading(false)
            api.error({
                message:"An Error Occurred",
                description:"Sorry an error occured could not process your payment please try again later"
            })
            return;
        }
        const response = await OrdersService.startOrder(orderDetail?.order_id)
        if(response.status !== "success"){
            setLoading(false)
            api.error({
                message:"An Error Occured",
                description:response.message
            })
            return;
        }
        router.push(`/design-plan/one-off/order-details/${orderDetail?.order_id}?step=4`)
    }

    const makPayment = usePayment({
        amount:total,
        orderID:orderDetail?.order_id,
        userDetails:{
            email:user?.email,
            name:user?.name
        },
        onClose:()=>{},
        callBack:onFlutterWave,
    })

    const handleSubmit = ()=>{
        setLoading(true)
        makPayment()
    }

    return (
        <>
        {contextHolder}
        <button
        onClick={handleSubmit}
        disabled={loading} className={" my-4 flex items-center justify-center w-full bg-[#FFCC00] disabled:cursor-not-allowed sm:text-xl text-sm py-[15px] rounded-md"}>
            {loading
            ?<Spinner/>
            :<span className="">
                <span>Pay</span>
                <span className="font-black pl-2">₦{total.toLocaleString(undefined,{maximumFractionDigits:4})} </span>
            </span>
            }
        </button>
        </>
    )
}