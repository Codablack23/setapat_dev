/** @format */

import CustomModal from "@/app/(home)/components/shared/Modal";
import { useContext } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import { A1_DESIGNS, designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import {
	PageSetupSummaryItemProps,
	PageResizePreviewItemProps,
} from "@/lib/interfaces";
import { DESIGN_EXTRAS_OPTIONS } from "@/lib/constants";
import { SetapatSelectDropdown } from "./SetapatSelectDropDown";
import { Data } from "../../interfaces";
import CircleCloseIcon from "@/app/icons/close-circle";
import PagePreviewDetailCard from "@/app/(home)/components/shared/PagePreviewDetailCard";

interface Props {
	handleSelect: (extra: Data) => void;
	closeModal: () => void;
}

interface PageResizePreviewModalProps extends Props {
	applyChanges: () => void;
}
function PageResizeSummaryItem(props: PageSetupSummaryItemProps) {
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
		<li
			className={`flex items-center text-sm sm:text-base bg-[#F0F0F0] justify-between font-medium h-[24px] lg:h-[44px] px-3 lg:px-6 ${
				props.border && "border-y sm:border border-gray-200"
			}`}>
			<div className="flex items-center ">
				<p className="font-medium text-xs sm:text-lg">
					{props.pageNumber}. {props.designType}
				</p>
				<p className="font-light ml-1 text-[10px] capitalize">
					- {props.designPackage}
				</p>
			</div>
			<p className="font-black text-xs lg:text-lg">
				₦{getPrice().toLocaleString(undefined, { maximumFractionDigits: 4 })}
			</p>
		</li>
	);
}

function PageResizePreviewItem(props: PageResizePreviewItemProps) {
	const { orderDetail } = useContext(OrderDetailsContext);
	const { pageSetup, pageNumber, handleSelect } = props;

	const selectDesignExtra = (value: string, record: Data) => {
		handleSelect({
			...record,
			page: pageNumber,
		});
	};

	return (
		<div className="lg:py-14 pb-[30px]  mx-auto">
			<header className="h-6 lg:h-[51px] bg-[#333333] flex items-center px-4 rounded-t-[7px] text-xs lg:text-lg text-white">
				PAGE {pageNumber}
			</header>
			<PageResizeSummaryItem
				pageNumber={pageNumber}
				key={Math.random()}
				designType={pageSetup.designType}
				designPackage={orderDetail?.designPackage}
			/>
			<PageSetupDetailCard {...pageSetup} pages={pageNumber} />
			<SetapatSelectDropdown
				value=""
				options={DESIGN_EXTRAS_OPTIONS.map((option) => {
					return {
						...option,
						render() {
							return (
								<div className="flex items-center justify-between">
									<p className="font-normal lg:font-bold">{option.label}</p>
									<p className="text-right">₦{option.price.toLocaleString()}</p>
								</div>
							);
						},
					};
				})}
				selectOption={selectDesignExtra}
			/>
		</div>
	);
}

export default function PageResizeModal(props: Props) {
	const { pageSetup, orderDetail } = useContext(OrderDetailsContext);

	return (
		<CustomModal
			title={<p className="lg:font-medium">RESIZE PAGE SETUP</p>}
			isOpen
			theme="light"
			closeModal={props.closeModal}>
			<section className="max-w-[615px] lg:pl-3 mx-auto">
				{A1_DESIGNS.includes(orderDetail?.designType.toLowerCase()) ? (
					<PageResizePreviewItem
						handleSelect={props.handleSelect}
						pageSetup={pageSetup[0]}
						pageNumber={1}
						border={""}
					/>
				) : (
					pageSetup.map((page, pageNumber) => (
						<PageResizePreviewItem
							handleSelect={props.handleSelect}
							key={pageNumber}
							pageSetup={page}
							pageNumber={pageNumber + 1}
							border={""}
						/>
					))
				)}
			</section>
		</CustomModal>
	);
}

// =================================================================
// ====>====>====>====> PAGE PREVIEW ITEMS ====>====>===>===>
// =================================================================
export function PageResizePreviewModal(props: PageResizePreviewModalProps) {
	const { pageSetup, orderDetail } = useContext(OrderDetailsContext);

	return (
		<CustomModal
			title={<p className="lg:font-medium">RESIZE PAGE PREVIEW</p>}
			isOpen
			theme="light"
			closeModal={props.closeModal}>
			<section className="max-w-[615px] lg:pl-3 mx-auto">
				{A1_DESIGNS.includes(orderDetail?.designType.toLowerCase()) ? (
					<PageResizePreviewItem
						handleSelect={props.handleSelect}
						pageSetup={pageSetup[0]}
						pageNumber={1}
						border={""}
					/>
				) : (
					pageSetup.map((page, pageNumber) => (
						<PageResizePreviewItem
							handleSelect={props.handleSelect}
							key={pageNumber}
							pageSetup={page}
							pageNumber={pageNumber + 1}
							border={""}
						/>
					))
				)}

				{/* ===>===>===>===>BANNER===>===>===> */}
				<div className="lg:py-[14px]">
					<li
						className={`flex items-center text-sm sm:text-base bg-[#E3E3E3] pl-[15px] pr-[12px] lg:px-[14px] lg:py-[10px] justify-between font-medium h-[24px] lg:h-[44px] ${"border-y sm:border border-gray-200"}`}>
						<div className="flex items-center ">
							<p className="font-medium text-xs lg:text-lg">Flex Banner</p>
						</div>
						<div className="flex items-center gap-[14px]">
							<p className="font-black text-xs lg:text-lg">N1,000</p>
							<CircleCloseIcon
								className="cursor-pointer hidden lg:block"
								width={26}
								height={26}
							/>
							<CircleCloseIcon
								className="cursor-pointer lg:hidden"
								width={20}
								height={20}
							/>
						</div>
					</li>
					<div className="mt-[1px] lg:mt-0">
						<PagePreviewDetailCard />
					</div>

					{/* ===>====>===> APPLY BUTTON ===>===>====>====> */}
					<div className="w-full pt-[14px]">
						<button className="w-full h-[44px] lg:h-[51px] bg-[#333333] text-[#ffff] text-[16px] lg:text-[20px] font-[400] rounded-[7px]">
							Apply
						</button>
					</div>
				</div>
			</section>
		</CustomModal>
	);
}
