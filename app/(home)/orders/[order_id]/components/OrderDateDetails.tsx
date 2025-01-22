import { OrderDetailData } from "@/lib/interfaces";
import OrderCountDown from "./OrderCountdown";
import {DateTime} from "luxon"

interface Props{
    order:OrderDetailData
}
export default function OrderDateDetails(props: Props){

    //getting date from server and output AM or PM using luxon
    const getMeridian=(rawDate:string)=>{
        const time = DateTime.fromISO(rawDate)
        return time.hour < 12?"am":"pm"
    }

    const { order } = props;
    const orderTime = DateTime.fromJSDate(new Date(order.dateAssigned)).toFormat("dd LLL yyyy | hh:mm")
    const getReadyDate = (date:string) =>DateTime.fromJSDate(new Date(date)).toFormat("dd LLL yyyy | hh:mm",)

    return (
        <>
        <div className="my-[6px] sm:mb-8">
                <header className="bg-[#333333] h-6 sm:h-11 flex items-center rounded-t-md p-2 px-4 text-white uppercase">
                  <p className="text-xs lg:font-medium sm:text-base">design delivery Time</p>
                </header>
                <div className="px-4 mt-[7px]">
                    <div className="flex items-center mb-1 lg:my-4 justify-between">
                        <p className="text-xs lg:font-medium sm:text-base">Design Delivery Time</p>
                        <p className="text-[10px] leading-3 sm:text-base">{order.deliveryTime}hrs or less</p>
                    </div>
                    <div className="flex items-center mb-1 justify-between">
                        <p className="text-xs lg:font-medium sm:text-base">Order Time</p>
                        <p className="text-[10px] leading-3 sm:text-base">{orderTime}  {getMeridian(order.dateAssigned)}</p>
                    </div>
                </div>
            </div>
            <div className="sm:my-4 sm:mb-8">
                <OrderCountDown deliveryDate={order.deliveryDate}/>
                <div className="">
                    {order.deliveryDate
                    ?(
                    <div className="flex items-center px-4 my-1 justify-between">
                        <p className="text-xs sm:text-base sm:font-medium">Ready Time</p>
                        <p className="text-[10px] sm:text-base">{getReadyDate(order.deliveryDate)} {getMeridian(order.deliveryDate)}</p>
                    </div>
                    )
                    :<div className="text-center">
                        <p className="font-medium text-gray-600">You have not started your order please complete your order details and make payment to start your order</p>
                        <button className="py-2 px-6 my-2 bg-black text-white rounded-md text-sm">Complete Order Details</button>
                    </div>
                    }
                </div>
            </div>
        </>
    )
}