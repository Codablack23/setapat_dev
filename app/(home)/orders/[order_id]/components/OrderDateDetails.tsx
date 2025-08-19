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
	const orderTime = DateTime.fromJSDate(new Date(order.dateAssigned)).toFormat(
		"dd LLL yyyy | hh:mm",
	);
	const getReadyDate = (date: string) =>
		DateTime.fromJSDate(new Date(date)).toFormat("dd LLL yyyy | hh:mm");

	return (
		<>
			<div className="my-[6px] sm:mb-8">
				<header className="bg-[#333333] h-6 sm:h-11 flex items-center rounded-t-md p-2 px-4 text-white uppercase">
					<p className="text-xs lg:font-medium sm:text-base">
						design delivery Time
					</p>
				</header>
				<div className="mt-[7px] lg:mt-[15px] px-4 lg:px-0">
					<div className="flex items-center justify-between mb-1">
						<p className="text-xs lg:font-medium sm:text-base">
							Design Delivery Time
						</p>
						<p className="text-[10px] leading-3 sm:text-base">
							{order.deliveryTime}hrs or Less
						</p>
					</div>
					<div className="flex items-center justify-between mb-1">
						<p className="text-xs lg:font-medium sm:text-base">Order Time</p>
						<p className="text-[10px] leading-3 sm:text-base">
							{orderTime}{getMeridian(order.dateAssigned)}
						</p>
					</div>
				</div>
			</div>
			<div className="sm:my-4 sm:mb-8">
				<OrderCountDown deliveryDate={order.deliveryDate} />
				<div className="">
					{order.deliveryDate ? (
						<div className="flex items-center px-4 lg:px-0  lg:mt-[13px] justify-between">
							<p className="text-xs sm:text-base sm:font-medium">Ready Time</p>
							<p className="text-[10px] sm:text-base">
								{getReadyDate(order.deliveryDate)}
								{getMeridian(order.deliveryDate)}
							</p>
						</div>
					) : (
						<div className="text-center">
							<p className="font-medium text-gray-600">
								You have not started your order please complete your order
								details and make payment to start your order
							</p>
							<button className="px-6 py-2 my-2 text-sm text-white bg-black rounded-md">
								Complete Order Details
							</button>
						</div>
					)}
				</div>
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
		"dd LLL yyyy | hh:mm",
	);
	const getReadyDate = (date: string) =>
		DateTime.fromJSDate(new Date(date)).toFormat("dd LLL yyyy | hh:mm");

	return (
		<>
			<div className="my-[6px] sm:mb-8">
				<header className="bg-[#333333] h-6 sm:h-11 flex items-center rounded-t-md p-2 px-4 text-white uppercase">
					<p className="text-xs lg:font-medium sm:text-base">
						design delivery Time
					</p>
				</header>
				<div className="mt-[7px] lg:mt-[15px] px-4 lg:px-0">
					<div className="flex items-center justify-between mb-1">
						<p className="text-xs lg:font-medium sm:text-base">
							Design Delivery Time
						</p>
						<p className="text-[10px] leading-3 sm:text-base">
							{props.deliveryTime}hrs or Less
						</p>
					</div>
					<div className="flex items-center justify-between mb-1">
						<p className="text-xs lg:font-medium sm:text-base">Order Time</p>
						<p className="text-[10px] leading-3 sm:text-base">
							{orderTime} {getMeridian(props.dateCreated)}
						</p>
					</div>
				</div>
			</div>
			<div className="sm:my-4 sm:mb-8">
				<OrderCountDown deliveryDate={deliveryDate.toString()} />
				<div className="">
					{deliveryDate ? (
						<div className="flex items-center px-4 lg:px-0  lg:mt-[13px] justify-between">
							<p className="text-xs sm:text-base sm:font-medium">Ready Time</p>
							<p className="text-[10px] sm:text-base">
								{getReadyDate(deliveryDate.toString())}
								{getMeridian(deliveryDate.toString())}
							</p>
						</div>
					) : (
						<div className="text-center">
							<p className="font-medium text-gray-600">
								You have not started your order please complete your order
								details and make payment to start your order
							</p>
							<button className="px-6 py-2 my-2 text-sm text-white bg-black rounded-md">
								Complete Order Details
							</button>
						</div>
					)}
				</div>
			</div>
		</>
	);
}
