/** @format */

import CircleCloseIcon from "@/app/icons/close-circle";
import SetapatLogo from "@/app/icons/setapat logo";
import { MessageType } from "@/services/Chat";
import { notification } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
							style={{ background: "#FFCC00", color: "#ffffff" }}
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
	const getMessageNotication = (data?: MessageNotificationData) => {
		const url = window?.location?.href;

		const notificationUrl = `orders/${data?.message.order_id}`;

		if (url.toLowerCase().includes(notificationUrl)) return;

		api.success({
			message: (
				<h4 className="font-bold lg:text-sm text-[10px]">
					Message from Setapat
				</h4>
			),
			description: (
				<div>
					<p className="my-4 text-[10px] lg:text-base">
						{data?.message?.content}
					</p>
					<div className="flex w-full items-center gap-2">
						<Link
							href={`/orders/${data?.message.order_id}`}
							className="mx-auto">
							<button
								style={{ background: "#333333", color: "#ffffff" }}
								className=" w-[108px] h-[24px] lg:w-[158px] lg:h-[48px]  flex items-center justify-center text-center text-sm font-norma; rounded-md">
								Reply
							</button>
						</Link>
						<Link href={`/orders/${data?.message?.order_id}`}>
							<button
								style={{ background: "#FFCC00", color: "#000000" }}
								className="w-[108px] h-[24px] lg:w-[158px] lg:h-[48px] flex items-center justify-center text-center text-sm font-normal rounded-md">
								View Order
							</button>
						</Link>
					</div>
				</div>
			),
			closeIcon: <CircleCloseIcon />,
			placement: "bottomRight",
			duration: 0,
			icon: <SetapatLogo />,
		});
	};
	return {
		context,
		getMessageNotication,
		getNotification,
	};
}
