import MessageBox from "./order-chatroom/MessageBox";
import MessageBar from "./order-chatroom/MessageBar";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { useContext } from "react";


export default function OrderChatRoom(){
    const {order} = useContext(OrderDetailContext);

    return(
         <div className="mt-6 mb-2">
            <p className="text-xs px-4 mb-8 sm:text-base font-bold">Order Chat Room Here</p>
            <MessageBox/>
            {order && !order.completed && (<MessageBar/>)}
        </div>
    )
}