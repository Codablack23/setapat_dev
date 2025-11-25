/** @format */

import { OrderDetailData } from "@/lib/interfaces";
import OrderCountDown from "./OrderCountdown";
import { DateTime } from "luxon";

interface Props {
	order: OrderDetailData;
}

interface EditDateDetailsProps {
	dateCreated: string;
	deliveryTime: number;
}

export default function OrderDateDetails(props: Props) {
	//getting date from server and output AM or PM using luxon
	const getMeridian = (rawDate: string) => {
		const time = DateTime.fromISO(rawDate);
		return time.hour < 12 ? "am" : "pm";
	};


	const { order } = props;
	const startedDate = DateTime.fromJSDate(new Date(order?.started_at))

	const orderTime = startedDate.toFormat(
		"dd LLL yyyy | hh:mma",
	);

	const delivery_date = startedDate.plus({hours:order.delivery_time})

	return (
		<>
			<div className="my-[6px] sm:mb-8">
				<header className="bg-[#333333] h-6 sm:h-11 flex items-center rounded-t-md p-2 px-4 text-white uppercase">
					<p className="text-xs lg:font-medium sm:text-base">
						Order Delivery Schedule
					</p>
				</header>
				<div className="mt-[7px] lg:mt-[15px] px-4 lg:px-0">
					<div className="flex items-center justify-between mb-1">
						<p className="text-xs lg:font-medium sm:text-base">
							Delivery Time
						</p>
						<p className="text-[10px] leading-3 sm:text-base">
							{order.delivery_time}hrs or Less
						</p>
					</div>
					<div className="flex items-center justify-between mb-1">
						<p className="text-xs lg:font-medium sm:text-base">Order Time</p>
						<p className="text-[10px] capitalize leading-3 sm:text-base">
							{orderTime.toLowerCase()}
						</p>
					</div>
				</div>
			</div>
			<div className="sm:my-4 sm:mb-8">
				<OrderCountDown deliveryDate={delivery_date.toString()} />
			</div>
		</>
	);
}

export function EditedOrderDateDetails(props: EditDateDetailsProps) {
	//getting date from server and output AM or PM using luxon
	const getMeridian = (rawDate: string) => {
		const time = DateTime.fromISO(rawDate);
		return time.hour < 12 ? "am" : "pm";
	};

	const deliveryDate = DateTime.fromJSDate(new Date(props.dateCreated)).plus({
		hours: props.deliveryTime,
	});

	console.log({ deliveryDate: deliveryDate.toString() });

	const orderTime = DateTime.fromJSDate(new Date(props.dateCreated)).toFormat(
		"dd LLL yyyy | hh:mma",
	);


	return (
		<>
			<div className="my-[6px] sm:mb-8">
				<header className="bg-[#333333] h-6 sm:h-11 flex items-center rounded-t-md p-2 px-4 text-white uppercase">
					<p className="text-xs lg:font-medium sm:text-base">
						Order Delivery Schedule
					</p>
				</header>
				<div className="mt-[7px] lg:mt-[15px] px-4 lg:px-0">
					<div className="flex items-center justify-between mb-1">
						<p className="text-xs lg:font-medium sm:text-base">
							Delivery Time
						</p>
						<p className="text-[10px] leading-3 sm:text-base">
							{props.deliveryTime}hrs or Less
						</p>
					</div>
					<div className="flex items-center justify-between mb-1">
						<p className="text-xs lg:font-medium sm:text-base">Order Time</p>
						<p className="text-[10px] capitalize leading-3 sm:text-base">
							{orderTime.toLowerCase()}
						</p>
					</div>
				</div>
			</div>
			<div className="sm:my-4 sm:mb-8">
				<OrderCountDown deliveryDate={deliveryDate.toString()} />
			</div>
		</>
	);
}
