/** @format */

import Link from "next/link";
import { useContext } from "react";
import { OrderDetailsContext } from "../context/OrderDetailsContext";

export default function OrderCompleted() {
	const { orderDetail } = useContext(OrderDetailsContext);
	console.log(orderDetail);
	return (
		<div className="my-12">
			<div className="max-w-sm mx-auto">
				<div className="p-2 text-center text-white rounded-md h-[274px] lg:h-0 bg-[#333333] px-12">
					<p className="text-base sm:text-2xl py-2 border-b border-gray-500">
						{orderDetail?.order_id}
					</p>
					<p className="lg:my-4 my-[8px] text-sm sm:text-base">
						Hi, your order has been confirmed and is been forwarded for
						processing. Click on the button to view your order in the order
						summary section of your cart.
					</p>
					<p className="my-4 text-sm sm:text-base mt-4">
						Thank you for choosing us!
					</p>
					<Link href={`/orders/${orderDetail?.order_id}`}>
						<button className="w-full text-black bg-white rounded-md lg:my-4 h-[48px] text-base sm:text-lg">
							View Order
						</button>
					</Link>
				</div>
				<Link href={`/design-plan/one-off`}>
					<button className="w-full text-white bg-setapat-black rounded-md my-4 p-2 py-3 text-base sm:text-lg">
						Order another <span className="font-bold">Design</span>
					</button>
				</Link>
			</div>
		</div>
	);
}
