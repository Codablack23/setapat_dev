/** @format */

import React from "react";
import { UnitsType } from "@/app/constants";
import { Orientation } from "@/lib/interfaces";
import { generateFullUnit } from "@/utils/helpers";
import { number } from "yup";

interface PagePreviewProps {
	width: number | string;
	height: number | string;
	paperType: string;
	orientation: Orientation;
	unit: UnitsType;
	pages: string | number;
	rounded?: boolean;
}
export default function PagePreviewDetailCard() {
	return (
		<section
			className={`px-2 h-6 sm:h-11 text-gray-400 bg-[#F0F0F0] flex items-center gap-[1px] ${"rounded-b-md"} `}>
			<div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
				<p>RollUp Banner</p>
			</div>
			<div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white text-[9px] sm:text-base">
				<p>3 x 7</p>
			</div>
			<div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
				<p>Feet</p>
			</div>
			<div className="px-[5px] h-4 sm:h-8 flex items-center">
				<div className="flex items-center h-[16px] w-[11px] sm:h-[30px] sm:w-[22px] bg-[#A8A8A8]"></div>

				{/* <div className="flex items-center h-[11px] w-[16px] sm:h-[30px] sm:w-[40px] bg-[#A8A8A8]"></div> */}
			</div>
			<div className="flex items-center h-4 sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
				<p>page 1 </p>
			</div>
		</section>
	);
}
