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
}

export function PageSetupDetailCard({
	width,
	height,
	rounded = true,
	unit,
	paperType,
	orientation,
	pages,
}: PageSetupProps) {
	return (
		<section
			className={`px-2 h-6 sm:h-11 text-gray-400 bg-[#F0F0F0] flex items-center gap-[1px] ${
				rounded ? "rounded-b-md" : ""
			} `}>
			<div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
				<p>{paperType}</p>
			</div>
			<div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white text-[9px] sm:text-base">
				<p>
					{width} x {height}
				</p>
			</div>
			<div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
				<p>{generateFullUnit(unit)}</p>
			</div>
			<div className="px-[5px] h-4 sm:h-8 flex items-center">
				{orientation === "portrait" ? (
					<div className="flex items-center h-[16px] w-[11px] sm:h-[30px] sm:w-[22px] bg-[#A8A8A8]"></div>
				) : (
					<div className="flex items-center h-[11px] w-[16px] sm:h-[30px] sm:w-[40px] bg-[#A8A8A8]"></div>
				)}
			</div>
			<div className="flex items-center h-4 sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
				<p>page {pages} </p>
			</div>
		</section>
	);
}
