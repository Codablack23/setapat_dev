/** @format */

import CheckIconFilled from "@/app/icons/check";
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";

interface Props {
	confidential: boolean;
}

export default function ConfidentialButton(props: Props) {
	if (props.confidential) {
		return (
			<div className="bg-[#FC0101] px-4  my-[7px] flex gap-3 items-center h-6 sm:h-12 text-white capitalize sm:font-semibold">
				<button className="flex items-center justify-center rounded">
					<CheckIconFilled className="hidden lg:block" />
					<CheckIconFilled className="lg:hidden" width={24} height={24} />
				</button>
				<p className="text-xs leading-6 sm:text-base">Marked as Confidential</p>
				<button className="ml-auto">
					<ThreeDotsHorizontalIcon
						width={"20"}
						className="lg:hidden"
						fillColor="#ffffff"
					/>
					<ThreeDotsHorizontalIcon
						width={"26"}
						className="lg:block hidden"
						fillColor="#ffffff"
					/>
				</button>
			</div>
		);
	}
	return (
		<div className="bg-[#E3E3E3] px-4 sm:px-8 my-4 mb-[7px] sm:mb-8 flex gap-4 items-center h-6 sm:h-12 text-[#333333] capitalize font-semibold">
			<button className="h-[18px] w-[18px] sm:h-6 sm:w-6 rounded-[5px] border-2 border-black"></button>
			<p className="text-xs sm:text-base">Marked as Confidential</p>
			<button className="ml-auto">
				<ThreeDotsHorizontalIcon />
			</button>
		</div>
	);
}
