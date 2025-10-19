/** @format */

import { UnitsType } from "@/app/constants";
import { Orientation } from "@/lib/interfaces";
import { generateFullUnit } from "@/utils/helpers";
import { number } from "yup";

interface PageSetupProps {
	width: number | string;
	height: number | string;
	paperType: string;
	orientation: Orientation;
	unit: UnitsType;
	pages: string | number;
	rounded?: boolean;
	isEdit?: boolean;
}

export function PageSetupDetailCard({
	width,
	height,
	rounded = true,
	unit,
	paperType,
	orientation,
	isEdit,
	pages,
}: PageSetupProps) {
	const bgColor = isEdit ? "bg-[#ffcc00]" : "bg-[#F0F0F0]";

	return (
		<section
			className={`px-2 h-6 sm:h-11 w-full text-gray-400 ${bgColor} flex items-center gap-[1px] ${
				rounded ? "rounded-b-xl" : ""
			} `}>
			<div className="h-4 flex flex-1 grow min-w-fit items-center sm:h-8 px-[7px] sm:px-[14px] max-content bg-white capitalize text-[9px] sm:text-base">
				<p>{paperType}</p>
			</div>
			<div className="h-4 flex grow min-w-fit break-words items-center sm:h-8 px-[7px] sm:px-[14px] bg-white text-[9px] sm:text-base">
				<p>
					{width} x {height}
				</p>
			</div>
			<div className="h-4 flex items-center flex-1 min-w-0 break-words lg:flex-none sm:h-8 px-[7px] sm:px-[14px] bg-white capitalize text-[9px] sm:text-base">
				<p>{generateFullUnit(unit)}</p>
			</div>
			<div className="px-[5px] h-4 sm:h-8 flex items-center">
				<div
					className={`flex ${
						orientation === "portrait" ? "" : "rotate-90"
					} items-center justify-center h-[16px] w-[11px] lg:h-[30px] lg:w-[40px]`}>
					<div className="bg-[#A8A8A8] h-4 w-4 lg:h-[28px]  lg:w-[22px]"></div>
				</div>
			</div>
			<div className="flex flex-1 min-w-0 break-words lg:flex-none items-center h-4 sm:h-8 px-[7px] sm:px-[14px] bg-white capitalize text-[9px] sm:text-base">
				<p>page {pages} </p>
			</div>
		</section>
	);
}
