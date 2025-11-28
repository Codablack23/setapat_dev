/** @format */

import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import { useContext } from "react";
import { designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import Link from "next/link";
import useModal from "@/hooks/useModal";
import PlansAndPricingPage from "@/app/(home)/plans-pricing/components/PlansAndPricingPage";

interface Props {
	pages: number;
	applySetup: () => void;
	seePreview: () => void;
}

export default function PageSetupTerms(props: Props) {
	const { newOrder, pageSetup } = useContext(OneOffOrderContext);
	const { pages, applySetup, seePreview } = props;
	const [pricingShown, openPricing, closePricing] = useModal(false);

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
					<p className="text-xs font-bold lg:text-lg">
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
			<div className="w-full mt-8">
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
			{pricingShown && (
				<div className="fixed pt-[80px] lg:pt-[100px] top-0 left-0 w-full h-full overflow-auto bg-white z-[10000000]">
					<PlansAndPricingPage onClose={closePricing} />
				</div>
			)}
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
					Design is one page (one-sided). Use the <b>Plus Icon</b> button to add
					more pages <b>(Charges Apply)</b> and specify in the corresponding
					contents in the <b>“Design Brief”</b> text field.
				</p>
				<p className="lg:mt-6 my-[14px]">
					<b>NB:</b> Every extra page will incur additional{" "}
					<b>six hours (6hrs)</b> to the default delivery time across packages.
					<br />
					That is <b>six hours 6 hours per extra page.</b>
				</p>

				<p className="text-[12px] lg:text-[20px] font-normal pb-[14px] lg:pb-[25px]">
					<b>Quick Delivery</b> charges apply per page at{" "}
					<b>four hours (4hrs) per extra page</b>.
				</p>
			</div>

			<div className="mx-auto text-center mt-8">
				<p className="font-light lg:text-[18px] text-sm text-[#707070]">
					See{" "}
					<span className="font-bold">
						<button onClick={openPricing}>Plans & Pricing</button>
					</span>{" "}
					{""}
					Here
				</p>
			</div>
		</div>
	);
}
