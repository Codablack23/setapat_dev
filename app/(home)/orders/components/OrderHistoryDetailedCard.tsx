/** @format */

import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";

interface OrderSubmissionNavigatorProps {
	format: string;
	page: string | number;
	nextPage: () => void;
	prevPage: () => void;
}

export function OrderSubmissionNavigator(props: OrderSubmissionNavigatorProps) {
	return (
		<section
			className={`px-2 lg:px-[16px] h-6 sm:h-11 text-gray-400 bg-[#F0F0F0] rounded-t-xl flex items-center justify-between gap-[1px]`}>
			<div className="flex gap-[1px]">
				<div className="h-4 flex w-[70px] lg:w-[150px] items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] lg:text-base">
					<p className="font-normal text-black">{props.format.toUpperCase()}</p>
				</div>
				<div className="h-4 flex w-[68px] lg:w-[110px] items-center sm:h-8 pl-[7px] sm:pl-[14px] bg-white text-[9px] sm:text-base">
					<p></p>
				</div>
			</div>

			<div className="flex items-center lg:pl-[6px] pr-2 lg:pr-[10px]">
				<div
					onClick={props.prevPage}
					className="flex items-end text-right cursor-pointer capitalize text-[9px] sm:text-base">
					<ArrowLeftIcon className="hidden lg:block" width={20} height={20} />
					<ArrowLeftIcon className="lg:hidden" />
				</div>
				<div className="w-[128px] lg:w-[200px] text-center">
					<p className="text-[10px] lg:text-[16px] text-black">
						Page {props.page}
					</p>
				</div>
				<div
					onClick={props.nextPage}
					className="flex items-center cursor-pointer capitalize text-[9px] sm:text-base">
					<ArrowRightIcon className="hidden lg:block" width={20} height={20} />
					<ArrowRightIcon className="lg:hidden" />
				</div>
			</div>
		</section>
	);
}
