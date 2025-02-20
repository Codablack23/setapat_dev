/** @format */

import MessageBox from "./order-chatroom/MessageBox";
import MessageBar from "./order-chatroom/MessageBar";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { useContext } from "react";

export default function OrderChatRoom() {
	const { order } = useContext(OrderDetailContext);

	return (
		<div className="lg:mt-6 mt-[49px] mb-2">
			<p className="text-[18px] mb-[10px] sm:text-base font-bold">
				Order Chat Room Here
			</p>
			<MessageBox />
			{order && !order.completed && <MessageBar />}
		</div>
	);
}
