/** @format */

"use client";
import { useContext } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { SampleCard } from "./SampleCard";
import { DesignSamplesPickerProps } from "../../interfaces";
import { getDesignPlan } from "@/utils/helpers";
import { DesignPackage } from "@/app/contexts/one-off-order/interface";

export default function DesignSamplesPicker(props: DesignSamplesPickerProps) {
	const { orderDetail: orderDetails } = useContext(OrderDetailsContext);
	const { designSamples } = props;
	const designSamplesByTypes =
		designSamples[getDesignPlan(orderDetails?.design_package.toLowerCase() as DesignPackage)];
	return (
		<div className="main-container">
			<header className="flex items-center justify-between">
				<p className="text-base sm:text-2xl my-4 capitalize sm:font-semibold text-setapat-black">
					{orderDetails?.design_package.toLowerCase()} Design Samples
				</p>
				<button
					onClick={props.closeModal}
					className="h-7 lg:h-9 flex items-center px-7 lg:px-[100px] text-xs sm:text-base text-white bg-[#333333] rounded-md">
					Select Marked
				</button>
			</header>
			<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 my-4">
				{designSamplesByTypes.map((sample, i) => (
					<SampleCard
						key={`${orderDetails?.design_package.toLowerCase()}-${i}`}
						sample={sample}
					/>
				))}
			</div>
		</div>
	);
}
