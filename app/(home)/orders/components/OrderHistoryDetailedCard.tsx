/** @format */

import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";

interface OrderHistoryDetailProps {
	imageType: string;
	page: string | number;
}

export function OrderHistoryDetailedCard() {
	return (
		<section
			className={`px-2 h-6 sm:h-11 text-gray-400 bg-[#F0F0F0] flex items-center justify-between gap-[1px]`}>
			<div className="flex gap-[1px]">
				<div className="h-4 flex w-[70px] lg:w-[127px] items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] lg:text-base">
					<p className="font-normal text-black">JPEG</p>
				</div>
				<div className="h-4 flex w-[68px] lg:w-[110px] items-center sm:h-8 pl-[7px] sm:pl-[14px] bg-white text-[9px] sm:text-base">
					<p></p>
				</div>
			</div>

			<div className="flex items-center lg:pr-[10px]">
				<div className="flex items-end text-right cursor-pointer capitalize text-[9px] sm:text-base">
					<ArrowLeftIcon className="hidden lg:block" width={20} height={20} />
					<ArrowLeftIcon className="lg:hidden" />
				</div>
				<div className="w-[68px] lg:w-[140px] text-center">
					<p className="text-[10px] lg:text-[18px] text-[#0000]">Page 1</p>
				</div>
				<div className="flex items-center cursor-pointer capitalize text-[9px] sm:text-base">
					<ArrowRightIcon className="hidden lg:block" width={20} height={20} />
					<ArrowRightIcon className="lg:hidden" />
				</div>
			</div>
		</section>
		// <section
		// 	className={`px-2 h-6 lg:h-11 bg-[#F0F0F0] flex items-center justify-between  rounded-t-[7px]`}>
		// 	<div className="flex items-center gap-[1px]">
		// 		<div className="h-4 flex w-[95px] items-center lg:h-8 pl-[7px] lg:pl-[14px] bg-white capitalize text-[9px] lg:text-base">
		// 			<p>JPEG</p>
		// 		</div>
		// 		<div className="h-4 lg:h-8 w-[68px] lg:w-[100px] flex gap-2 items-center pl-[7px] lg:pl-14px bg-white capitalize text-[9px]">
		// 			<p></p>
		// 		</div>
		// 	</div>

		// 	<div className="flex items-center justify-end mr-3">
		// 		<div>
		// 			<ArrowLeftIcon />
		// 		</div>

		// 		<div className="w-[68px] text-center">
		// 			<p className="text-[9px]">Page 1</p>
		// 		</div>

		// 		<div className="">
		// 			<ArrowRightIcon />
		// 		</div>
		// 	</div>
		// </section>
	);
}
