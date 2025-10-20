/** @format */

import { generateFullUnit } from "@/utils/helpers";
import { useContext } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import PagesOrderSummary from "./PagesOrderSummary";
import { QuickDelivery } from "../../components/QuickDelivery";

export default function OrderSummary() {
	const {
		orderDetail: orderDetails,
		designExtras,
		amount,
		quickDeliveryAmount,
		pageSetup,
	} = useContext(OrderDetailsContext);


	if(!orderDetails){
		return null;
	}

	const designType = designTypes.find(
		(design) => design.name === orderDetails?.design_type,
	);
	const designClass = designType?.class as string;
	const designPlan = orderDetails?.design_package.toLowerCase() as DesignPlanKeys;
	const price = designPlans[designPlan].price[designClass];

	const designExtrasTotal = designExtras.length * 1000;
	const total = amount;

	return (
		<div>
			<div className="items-center justify-center hidden w-full py-2 bg-gray-300 border-b-4 border-gray-500 md:flex font-meduim">
				<p className="text-2xl font-bold">Order Items</p>
			</div>
			<ul className="sm:mt-8 lg:min-h-[100px]">
				<PagesOrderSummary />
				{orderDetails?.quick_delivery && (
					<>
						{/* <div className="flex items-center text-xs lg:text-base justify-between border-t sm:border border-gray-200 h-[24px] lg:h-[44px] lg:px-[28px] px-[10px]">
						<p className="font-normal lg:font-medium text-xs lg:text-[18px]">
							Quick Delivery {pageSetup.length > 1 && <span>({pageSetup.length})</span>}
						</p>
						<p className="text-xs font-black lg:text-lg">
							₦
							{(quickDeliveryAmount).toLocaleString(undefined, {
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

			<div className="flex items-center uppercase md:capitalize justify-between mb-2 text-[#000] lg:text-white bg-[#E3E3E3] lg:bg-[#333333] h-[24px] lg:h-[44px] border-2 border-gray-200 px-[8px] lg:px-[28px]">
				<p className="uppercase text-[10px] lg:text-lg">Total Cost</p>
				<p className="text-xs font-black lg:text-lg">
					₦{total.toLocaleString(undefined, { maximumFractionDigits: 4 })}
				</p>
			</div>
		</div>
	);
}
