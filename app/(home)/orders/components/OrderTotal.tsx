/** @format */

interface Props {
	totalOrders: number;
	totalPrice: string;
}

export default function OrderTotal(props: Props) {
	return (
		<div className="bg-[#F0F0F0] px-8 flex my-1 sm:my-4 justify-between mx-auto p-2 lg:max-w-[770px]">
			<div className="text-center">
				<p className="text-sm leading-6  sm:text-2xl font-black">
					{props.totalOrders}
				</p>
				<p className="text-[9px] leading-3 sm:text-base">Total Designs</p>
			</div>
			<div className="text-center">
				<p className="text-sm leading-6 sm:text-2xl font-black">
					₦{props.totalPrice}
				</p>
				<p className="text-[9px] leading-3 sm:text-base">Total payment</p>
			</div>
		</div>
	);
}
