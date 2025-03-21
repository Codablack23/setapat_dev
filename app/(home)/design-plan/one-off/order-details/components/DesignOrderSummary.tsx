/** @format */

"use client";

import { useContext } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import ContinueButton from "./ContinueButton";
import PagesOrderSummary from "./PagesOrderSummary";

export default function DesignOrderSummary() {
	const {
		orderDetail: orderDetails,
		designExtras,
		designBrief,
		pageSetup,
	} = useContext(OrderDetailsContext);

	const designType = designTypes.find(
		(design) => design.name === orderDetails?.designType,
	);
	const designClass = designType?.class as string;
	const designPlan: DesignPlanKeys = orderDetails?.designPackage.toLowerCase();
	const price = designPlans[designPlan].price[designClass];

	const quickDeliveryAmount = price * 0.25 * pageSetup.length;
	const designExtrasTotal = designExtras.length * 1000;
	const total = orderDetails?.amount + designExtrasTotal;
	return (
		<div>
			<div className="w-full py-2 hidden md:flex bg-gray-300 font-meduim border-b-4 border-gray-500  items-center justify-center">
				<p className="text-2xl font-bold">Order Items</p>
			</div>
			<ul className="lg:mt-8 min-h-[100px]">
				<PagesOrderSummary />
				{orderDetails?.quickDelivery && (
					<div className="flex text-xs lg:text-base justify-between border-b sm:border border-gray-200  py-3 px-3 lg:px-[28px]">
						<p className="lg:font-medium font-normal">
							Quick Delivery Cost ({pageSetup.length > 1 && pageSetup.length})
						</p>
						<p className="font-bold">
							N
							{quickDeliveryAmount.toLocaleString(undefined, {
								maximumFractionDigits: 4,
							})}
						</p>
					</div>
				)}
			</ul>

			<div className="flex items-center uppercase md:capitalize justify-between mb-2 sm:mt-8 text-[#333333] lg:text-white bg-[#E3E3E3] lg:bg-[#333333] h-[24px] lg:h-[44px] border-2 border-gray-200 lg:px-[28px]">
				<p className="uppercase text-xs lg:text-lg">Total Cost</p>
				<p className="font-bold text-sm lg:text-lg">
					N{total.toLocaleString(undefined, { maximumFractionDigits: 4 })}
				</p>
			</div>
			<ContinueButton
				isValid={designBrief.trim().length > 1 && designBrief.length > 80}
			/>
		</div>
	);
}
