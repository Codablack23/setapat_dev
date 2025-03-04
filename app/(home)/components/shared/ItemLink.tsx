/** @format */

import RightIcon from "@/app/icons/right-icon";
import { IconProps } from "@/lib/interfaces";
import link from "next/link";

interface Props {
	id: number;
	href: string;
	title: string;
	Icon: (props: IconProps) => JSX.Element;
}

export default function ItemLink(link: Props) {
	return (
		<li className="flex px-[14px]  gap-[7px] lg:gap-3 h-9 lg:h-[51px] mb-[7px] sm:hover:bg-[#333333] sm:hover:text-white transition-all text-sm md:text-lg items-center bg-[#F0F0F0] font-bold">
			<span className="inline-flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9">
				<link.Icon className="lg:hidden" height={"24px"} width={"24px"} />
				<link.Icon
					className="hidden lg:inline"
					height={"36px"}
					width={"36px"}
				/>
			</span>
			<p className="flex items-center font-medium lg:font-[400] text-[12px] lg:text-lg">
				{link.title}
			</p>
			<button className="ml-auto flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9 ">
				<RightIcon
					className="hidden lg:inline"
					height={"36px"}
					width={"36px"}
				/>
				<RightIcon className="lg:hidden" height={"24px"} width={"24px"} />
			</button>
		</li>
	);
}
