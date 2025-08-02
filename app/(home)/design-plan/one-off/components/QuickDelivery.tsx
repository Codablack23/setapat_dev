/** @format */

interface QuickDeliveryCostProps {
	quickDelivery: boolean;
	quickDeliveryAmount: number | string;
	pages: number;
}

export function QuickDeliveryCost(props: QuickDeliveryCostProps) {
	const { pages } = props;
	if (!props.quickDelivery) return null;
	return (
		<li className="flex text-sm md:text-base justify-between font-medium h-6 lg:h-[44px] items-center pl-[14px] pr-3 md:px-6 border-y md:border border-gray-200">
			<p className="font-medium text-[10px] sm:text-base">
				Quick Delivery ({pages > 1 && <span>{pages}</span>})
			</p>
			<p className="text-xs font-black sm:text-base">
				₦{props.quickDeliveryAmount}
			</p>
		</li>
	);
}

export function QuickDelivery(props: QuickDeliveryCostProps) {
	if (!props.quickDelivery) return null;
	return (
		<div className="border-t pt-[14px] border-[#A8A8A8]">
			<li className="flex text-sm md:text-base justify-between font-medium h-6 md:h-[44px] items-center pl-[14px] lg:pl-4 pr-3 lg:pr-4  border-y bg-[#f0f0f0]">
				<p className="text-xs font-normal lg:text-lg lg:font-medium">
					Quick Delivery ({props.pages})
				</p>
				<p className="text-xs font-black sm:text-lg">
					₦
					{props.quickDeliveryAmount.toLocaleString(undefined, {
						maximumFractionDigits: 2,
					})}
				</p>
			</li>
		</div>
	);
}
