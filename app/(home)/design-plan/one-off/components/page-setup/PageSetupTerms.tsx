/** @format */

import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import { useContext } from "react";
import { designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";

interface Props {
	pages: number;
	applySetup: () => void;
	seePreview: () => void;
}

export default function PageSetupTerms(props: Props) {
	const { newOrder, pageSetup } = useContext(OneOffOrderContext);
	const { pages, applySetup, seePreview } = props;

	const getPrice = () => {
		const designObjectType = designTypes.find(
			(designType) => designType.name === newOrder.designType,
		);
		const packagePrices =
			designPlans[newOrder.designPackage as DesignPlanKeys].price;
		if (designObjectType)
			return packagePrices[designObjectType.class] * pageSetup.length;
		return packagePrices.A * pageSetup.length;
	};

	if (newOrder.class === "A1") {
		return (
			<div className="my-4">
				{/* <li
					className={`flex text-sm sm:text-base justify-between font-medium h-6 sm:h-12 px-3 lg:px-6 border-y border-b-[0.5px] border-gray-200`}></li> */}
				<li
					className={`flex items-center text-sm sm:text-base justify-between h-[24px] lg:h-[44px] px-[12px] lg:px-6 border-y border-t-[0.5px] border-gray-200`}>
					<div className="flex items-center">
						<p className=" font-normal lg:font-medium text-[12px] lg:text-base">
							1. {newOrder.designType} ({pageSetup.length})
						</p>
						<p className="font-normal text-[10px] lg:text-base ml-1 capitalize">
							- {newOrder.designPackage}
						</p>
					</div>
					<p className="font-bold text-xs lg:text-lg">
						₦
						{getPrice().toLocaleString(undefined, { maximumFractionDigits: 4 })}
					</p>
				</li>
				<div className="flex items-center uppercase md:capitalize justify-between mb-2 text-black lg:text-white bg-[#E3E3E3] h-[24px] lg:h-[44px] lg:bg-[#333333]  px-[10px] lg:px-[20px] border-2 border-gray-200">
					<p className="uppercase text-[10px] lg:text-lg">Total Cost</p>
					<p className="font-bold text-xs sm:text-lg lg:pr-[3px]">
						₦
						{getPrice().toLocaleString(undefined, { maximumFractionDigits: 4 })}
					</p>
				</div>
				<button
					onClick={applySetup}
					className="bg-setapat-black flex items-center justify-center w-full rounded-md text-base lg:text-[20px] mt-4 sm:mt-16  h-12 text-white">
					Apply
				</button>
			</div>
		);
	}

	if (pages > 1) {
		return (
			<div className="mt-8 w-full">
				<button
					onClick={seePreview}
					className="bg-setapat-black h-12 lg:h-[51px] flex items-center justify-center mt-8 w-full rounded-md text-base lg:text-[20px] py-[11px] text-white">
					Preview
				</button>
			</div>
		);
	}
	return (
		<div className="">
			<button
				onClick={applySetup}
				className="bg-setapat-black flex items-center mt-[14px] lg:mt-6 justify-center w-full rounded-md text-base lg:text-[18px]  h-12 lg:h-[51px] text-white">
				Apply
			</button>
			<header className="lg:h-[51px] h-[24px] mt-[14px] lg:mt-6 bg-setapat-black rounded-t-[7px] flex items-center lg:px-[12.74px] px-[15px]">
				<p className="text-white font-[400] text-[12px] lg:text-lg">
					EXTRA PAGE TERMS
				</p>
			</header>
			<div className="lg:my-0 pt-[7px] text-black text-xs sm:text-xl">
				<p>
					<span className="capitalize">{newOrder.designType}</span> Design is
					exclusive to one page (one sided design). Were more than one design
					under the same order, use the <b>plus</b> icon button to add more
					design pages <b>(Charges Apply)</b> and specify in the “Design Brief”
					field.
				</p>
				<p className="lg:mt-6 my-[14px]">
					<b>NB:</b> Every extra page will add an six hour (6hrs) to the default
					delivery time across this plan&apos;s packages. That is 6 hours per
					page.
				</p>

				<p className="text-[12px] lg:text-[20px] font-normal pb-[14px] lg:pb-[25px]">
					<b>Quick Delivery</b> charges apply per page.
				</p>
			</div>
		</div>
	);
}
