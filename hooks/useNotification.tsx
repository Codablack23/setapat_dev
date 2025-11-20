/** @format */
"use client";
import CircleCloseIcon from "@/app/icons/close-circle";
import SetapatLogo from "@/app/icons/setapat logo";
import { MessageType } from "@/services/Chat";
import { notification } from "antd";
import { data } from "autoprefixer";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

interface Data {
	[key: string]: any;
}

export interface MessageNotificationData {
	message: {
		from: string;
		content: string;
		order_id?: string;
		messageType: MessageType;
		target: string;
	};
}

export default function useNotification() {
	const [api, context] = notification.useNotification();

	const getNotification = (data?: Data) => {
		api.success({
			message: <h4 className="font-medium">{data?.title}</h4>,
			description: (
				<div>
					<p className="my-4">{data?.message}</p>
					<Link href={`/orders/${data?.order_id}`}>
						<button
							style={{ background: "#FFCC00", color: "#000000" }}
							className="px-6 py-2 text-sm font-medium rounded-md">
							View Order
						</button>
					</Link>
				</div>
			),
			closeIcon: <CircleCloseIcon />,
			placement: "bottomRight",
			duration: 0,
			icon: <SetapatLogo />,
		});
	};

	// useEffect(() => {
	// 	getNotification()
	// }, [])

	const getMessageNotication = (data?: MessageNotificationData) => {
		const url = window?.location?.href;

		const notificationUrl = `orders/${data?.message.order_id}`;

		if (url.toLowerCase().includes(notificationUrl)) return;

		api.success({
			message: (
				<h4 className="font-bold lg:text-lg text-xs">Message from Setapat</h4>
			),
			description: (
				<div>
					<p className="my-4 text-xs lg:text-lg">{data?.message?.content}</p>
					<div className="flex items-center gap-2">
						<div className="w-[180px] text-[#ffffff]">
							<Link
								href={`/orders/${data?.message.order_id}`}
								className="text-[#ffffff] w-full">
								<button
									style={{ background: "#333333", color: "#ffffff" }}
									className="px-8 py-1 lg:py-2 w-[180px] text-sm font-medium rounded-lg lg:rounded-md">
									Reply
								</button>
							</Link>
						</div>

						<div>
							<Link href={`/orders/${data?.message?.order_id}`}>
								<button
									style={{ background: "#FFCC00", color: "#000000" }}
									className="lg:px-6 px-5 py-1 lg:py-2 text-sm lg:w-[160px] font-medium rounded-lg lg:rounded-md">
									View Order
								</button>
							</Link>
						</div>
					</div>
				</div>
				// <div>
				// 	<p className="my-4 text-[10px] lg:text-base">
				// 		{data?.message?.content}
				// 	</p>
				// 	<div className="flex bg-red-200 w-full  gap-2">
				// 		<Link href={`/orders/${data?.message.order_id}`} className="">
				// 			<button
				// 				style={{ background: "#333333", color: "#ffffff" }}
				// 				className=" h-[24px] w-full lg:h-[48px]   text-sm font-normal rounded-md">
				// 				Reply
				// 			</button>
				// 		</Link>
				// 		<Link href={`/orders/${data?.message?.order_id}`}>
				// 			<button
				// 				style={{ background: "#FFCC00", color: "#000000" }}
				// 				className="h-[24px] w-full lg:h-[48px] flex items-center text-center text-sm font-normal rounded-md">
				// 				View Order
				// 			</button>
				// 		</Link>
				// 	</div>
				// </div>
			),
			closeIcon: <CircleCloseIcon />,
			placement: "bottomRight",
			duration: 0,
			icon: <SetapatLogo />,
		});
	};

	// useEffect(() => {
	// 	getMessageNotication()
	// }, [])

	return {
		context,
		getMessageNotication,
		getNotification,
	};
}
