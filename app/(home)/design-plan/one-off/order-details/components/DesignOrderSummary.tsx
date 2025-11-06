/** @format */

"use client";

import { useContext } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import ContinueButton from "./ContinueButton";
import PagesOrderSummary from "./PagesOrderSummary";
import { QuickDelivery } from "../../components/QuickDelivery";

interface QuickDeliveryCostProps {
	pages?: number;
}

export default function DesignOrderSummary(props: QuickDeliveryCostProps) {
	const {
		orderDetail: orderDetails,
		designExtras,
		designBrief,
		briefAttachment,
		amount,
		pageSetup,
		quickDeliveryAmount,
	} = useContext(OrderDetailsContext);

	const designType = designTypes.find(
		(design) => design.name === orderDetails?.design_type,
	);
	const designClass = designType?.class as string;
	const designPlan =
		orderDetails?.design_package.toLowerCase() as DesignPlanKeys;
	const price = designPlans[designPlan].price[designClass];

	const isValid = briefAttachment.length > 0 || designBrief.trim().length > 0;

	// const designExtrasTotal = designExtras.length * 1000;
	const total = amount;
	return (
		<div>
			<div className="items-center justify-center hidden w-full py-2 bg-gray-300 border-b-4 border-gray-500 md:flex font-meduim">
				<p className="text-2xl font-bold">Order Items</p>
			</div>
			<ul className="lg:mt-8 min-h-[100px]">
				<PagesOrderSummary />
				{orderDetails?.quick_delivery && (
					<>
						{/* <div className="flex text-xs lg:text-lg justify-between border-b sm:border border-gray-200  py-3 px-3 lg:px-[28px]">
						<p className="font-normal lg:font-medium">
							Quick Delivery {pageSetup.length > 1 && <span>({pageSetup.length})</span>}
						</p>
						<p className="font-bold">
							₦
							{quickDeliveryAmount.toLocaleString(undefined, {
								maximumFractionDigits: 4,
							})}
						</p>
					</div> */}

						<QuickDelivery
							type="outline"
							quickDelivery
							quickDeliveryAmount={quickDeliveryAmount}
							pages={pageSetup.length}
						/>
					</>
				)}
			</ul>

			<div className="flex items-center uppercase md:capitalize justify-between mb-2 text-[#333333] lg:text-white bg-[#E3E3E3] lg:bg-[#333333] h-[24px] lg:h-[44px] border-2 border-gray-200 lg:px-[28px]">
				<p className="uppercase text-[10px] lg:text-lg">Total Cost</p>
				<p className="text-sm font-bold lg:text-lg">
					₦{total.toLocaleString(undefined, { maximumFractionDigits: 4 })}
				</p>
			</div>
			<ContinueButton isValid={isValid} />
		</div>
	);
}
