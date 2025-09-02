/** @format */

interface QuickDeliveryCostProps {
	quickDelivery: boolean;
	quickDeliveryAmount: number | string;
	pages: number;
	isQuickdeliveryFill?: boolean;
	type?: "outline" | "fill";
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

	const getButtonStyle = () => {
		if (props.type === "outline") return "border-b sm:border border-gray-200 ";

		return "bg-[#f0f0f0]";
	};

	const buttonStyle = getButtonStyle;
	return (
		<div className="border-t pt-[14px] lg:pt-0 border-[#A8A8A8]">
			<li
				className={`flex text-sm md:text-base ${buttonStyle} ${
					props.type === "fill" ? "bg-[#f0f0f0]" : ""
				} justify-between font-medium h-6 md:h-[44px] items-center pl-[14px] ${
					props.type === "outline"
						? "lg:px-[28px] px-[10px]"
						: "lg:pl-4 pr-3 lg:pr-4"
				}  `}>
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
