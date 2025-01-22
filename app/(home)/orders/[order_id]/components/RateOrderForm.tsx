import { OrderDetailContext } from "@/app/contexts/OrderContext";
import SetapatLogo from "@/app/icons/logo";
import StarIcon from "@/app/icons/star";
import StarIconOutlined from "@/app/icons/star-outline";
import OrdersService from "@/services/OrdersService";
import { message, notification } from "antd";
import { useRouter } from "next/navigation";
import { ChangeEventHandler, FormEventHandler, useContext, useState } from "react";
import { v4 } from "uuid";

interface RatingFormData{
    rating: number;
    message?: string;
}

interface StarsForm{
    rating: number;
    setRating: (rating: number) => void;
}

function Stars(props:StarsForm){

    const starsArray = new Array(5).fill("").map((_,index)=>index + 1);

    const handleSetRating = (rating:number)=>{
        return ()=>props.setRating(rating);
    }


    return (
        <div className="flex items-center">
            {starsArray.map((star)=>{
                if(props.rating >= star){
                    return (
                    <button onClick={handleSetRating(star)} key={v4()} className="w-9 h-12">
                        <StarIcon fillColor="#ffcc00"/>
                    </button>
                    )
                }
                return (
                    <button onClick={handleSetRating(star)} key={v4()} className="w-9 h-12">
                        <StarIconOutlined/>
                    </button>
                )
            })}
        </div>
    )
}


export default function RateOrderForm(){

    const [notificationAPI,contextHolder] = notification.useNotification()
    const router = useRouter()
    const {order} = useContext(OrderDetailContext)

    const [loading,setLoading] = useState(false)

    const [formData,setFormData] = useState<RatingFormData>({
        rating: 1,
    });

    const handleSetRating = (rating:number)=>{
        setFormData(prev=>({
            ...prev,
            rating,
        }));
    }

    const handleMessageInput:ChangeEventHandler<HTMLTextAreaElement> = (e)=>{
        setFormData({
            ...formData,
            message:e.target.value,
        })
    }

    const handleSubmit:FormEventHandler<HTMLFormElement> = async(e)=>{
        e.preventDefault()
        if(order){
            try {
                setLoading(true)
                const res = await OrdersService.rateOrder(
                    order.order_id,
                    formData,
                )
                if(res.status !== "success"){
                    notificationAPI.error({
                        message:"Could not add Review",
                        description:res.error_message || res.message || (res.error as string),
                    })
                    return;
                }
                router.push(`/orders/completed/${order.order_id}`)

            } finally {
                setLoading(false)
            }
        }
    }

    if(!order?.completed){
        return null
    }
    if(order.orderReviews.length > 0){
        return null;
    }

    return (
        <>
        {contextHolder}
        {loading && (
            <div className="h-full fixed top-0 left-0 w-full z-[1000] flex items-center justify-center bg-[rgba(0,0,0,0.2)]">
                <div className="flex-1 rounded-full relative bg-[rgba(0,0,0,0.4)] flex items-center justify-center text-center h-[90px]  max-w-[90px] mx-auto">
                    <SetapatLogo width={50} height={50}/>
                    <div className="w-full h-full absolute border-[3px] rounded-full border-gray-400"></div>
                    <div className="w-full h-full absolute rotating-animation border-[3px] rounded-full border-l-primary border-t-primary"></div>
                </div>
            </div>
        )}
        <form className="px-4 mt-[60px]" onSubmit={handleSubmit}>
            <p className="sm:text-lg font-bold">Please review our design service</p>
            <Stars rating={formData.rating} setRating={handleSetRating}/>
            <textarea onChange={handleMessageInput} value={formData.message} placeholder="Write us a message (Optional)" className="h-[181px] placeholder:text-[#707070] rounded-[7px] w-full resize-none p-4  border border-[#6C6B6B]"/>
            <button type="submit" className="h-[51px] w-full rounded-lg text-white bg-setapat-black text-lg">
                <span>Submit</span>
            </button>
        </form>
        </>
    )
}