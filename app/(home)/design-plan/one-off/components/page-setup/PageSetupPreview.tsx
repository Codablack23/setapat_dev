/** @format */

import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import { SetapatDropDown } from "@/app/(home)/components/shared/SetapatDropDown";
import { data } from "autoprefixer";
import {
	WidthField,
	HeightField,
	OrientationField,
	PagesField,
} from "./components";
import { NewOrderPageSetUp } from "@/lib/interfaces";
import { useContext } from "react";
import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import CircleCloseIcon from "@/app/icons/close-circle";
import { generateFullUnit } from "@/utils/helpers";
import { designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import Footer from "@/app/(home)/Footer";

interface Props {
	isOpen: boolean;
	appyChange: () => void;
	closeModal: () => void;
}

interface PageSetupPreviewItemProps {
	pageSetup: NewOrderPageSetUp;
	pageNumber: number;
}

interface PageSetupSummaryItemProps {
	designType: string;
	border?: true;
	bg?: boolean;
	designPackage: string;
	pageNumber: number;
}

function PageSetupSummaryItem(props: PageSetupSummaryItemProps) {
	const getPrice = () => {
		const designObjectType = designTypes.find(
			(designType) => designType.name === props.designType,
		);
		const packagePrices =
			designPlans[props.designPackage as DesignPlanKeys].price;
		if (designObjectType) return packagePrices[designObjectType.class];
		return packagePrices.A;
	};

	return (
		<>
			<li
				className={`flex lg:text-sm ${
					props.bg && "bg-[#F0F0F0]"
				} sm:text-base items-center justify-between font-medium h-[24px] lg:h-[44px] px-3 lg:px-6 ${
					props.border && "border-y sm:border border-gray-200"
				}`}>
				<div className="flex items-center ">
					<p className="font-normal text-[12px] lg:text-[18px]">
						{props.pageNumber}. {props.designType} Design
					</p>
					<p className="font-light ml-1 text-[10px] lg:text-[18px] capitalize">
						- {props.designPackage}
					</p>
				</div>
				<p className="font-black text-[12px] lg:text-[18px]">
					₦{getPrice().toLocaleString(undefined, { maximumFractionDigits: 4 })}
				</p>
			</li>
		</>
	);
}

function PageSetupSummary() {
	const { newOrder, pageSetup } = useContext(OneOffOrderContext);
	const getTotal = () =>
		pageSetup.reduce((total, page) => {
			const designObjectType = designTypes.find(
				(designType) => designType.name === page.designType,
			);
			const packagePrices =
				designPlans[newOrder.designPackage as DesignPlanKeys].price;
			if (designObjectType)
				return packagePrices[designObjectType.class] + total;
			return packagePrices.A + total;
		}, 0);

	return (
		<div>
			{pageSetup.map((page, pageNumber) => {
				return (
					<PageSetupSummaryItem
						border
						pageNumber={pageNumber + 1}
						key={Math.random()}
						designType={page.designType}
						designPackage={newOrder.designPackage}
					/>
				);
			})}
			<div className="flex lg:max-w-[630px] items-center uppercase lg:capitalize justify-between text-black lg:text-white bg-[#E3E3E3] lg:bg-[#333333]  h-[24px] lg:h-[44px] px-[10px] lg:px-6">
				<p className="uppercase text-[10px] lg:text-lg">Total Cost</p>
				<p className="font-black text-[12px] lg:text-[18px]">
					₦{getTotal().toLocaleString(undefined, { maximumFractionDigits: 4 })}
				</p>
			</div>
		</div>
	);
}

function PageSetupPreviewItem(props: PageSetupPreviewItemProps) {
	const { newOrder } = useContext(OneOffOrderContext);
	const { pageSetup, pageNumber } = props;
	return (
		<div className="lg:pt-14 pb-[30px] lg:pb-[0px] mx-auto">
			<header className="h-6 md:h-12 uppercase bg-[#333333] flex items-center px-4 rounded-t-[7px]  text-xs lg:text-lg  text-white">
				page {pageNumber}
			</header>
			<PageSetupSummaryItem
				pageNumber={pageNumber}
				key={Math.random()}
				bg
				designType={pageSetup.designType}
				designPackage={newOrder.designPackage}
			/>
			<PageSetupDetailCard pages={pageNumber} {...pageSetup} />
		</div>
	);
}

//===>====>PAGE PREVIEW
export default function PageSetupPreviewModal(props: Props) {
	const { pageSetup } = useContext(OneOffOrderContext);
	if (!props.isOpen) return null;
	return (
		<div>
			<div className="fixed pt-[60px] lg:pt-[80px] overflow-auto top-0 z-[900] h-full w-full bg-white left-0">
				<div className="main-container">
					<div className="pt-[13px] lg:pt-[5px] lg:mt-3  pr-[14px] lg:pr-0">
						<BackHeader2 title="Page Setup Preview" action={props.closeModal} />
					</div>
					<div className="px-[12px]">
						<section className="max-w-[622px] lg:pl-4 mx-auto">
							{pageSetup.map((page, pageIndex) => (
								<PageSetupPreviewItem
									key={""}
									pageSetup={page}
									pageNumber={pageIndex + 1}
								/>
							))}
							<section className="pt-[14px]">
								<PageSetupSummary />
							</section>
							<button
								onClick={props.appyChange}
								className="bg-setapat-black lg:mt-20 mt-[33px] flex items-center justify-center w-full rounded-md text-base lg:text-[24px]  h-12 text-white">
								Apply
							</button>
						</section>
					</div>
				</div>
				<Footer />
			</div>
		</div>
	);
}
