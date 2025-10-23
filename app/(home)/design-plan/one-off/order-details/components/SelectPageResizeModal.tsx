/** @format */

import CustomModal from "@/app/(home)/components/shared/Modal";
import { useCallback, useContext } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import { A1_DESIGNS, designPlans, designTypes, UnitsType } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import {
	PageSetupSummaryItemProps,
	PageResizePreviewItemProps,
	ResizeExtra,
	ResizeExtraItem,
	Orientation,
} from "@/lib/interfaces";
import { DESIGN_EXTRAS_OPTIONS } from "@/lib/constants";
import { SetapatSelectDropdown } from "./SetapatSelectDropDown";
import { Data } from "../../interfaces";
import CircleCloseIcon from "@/app/icons/close-circle";
import PagePreviewDetailCard from "@/app/(home)/components/shared/PagePreviewDetailCard";
import { ResizeOptionCard } from "./SelectDesignExtra";
import { v4 } from "uuid";
import { DesignPackage } from "@/app/contexts/one-off-order/interface";

interface Props {
	handleSelect: (extra: ResizeExtraItem) => void;
	resizeExtras: ResizeExtraItem[];
	closeModal: () => void;
	handleDeleteExtra: (id: string) => void;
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
			className={`flex items-center text-sm lg:text-base bg-[#F0F0F0] justify-between font-medium h-[24px] lg:h-[44px] px-3 lg:px-6 ${props.border && "border-y sm:border border-gray-200"
				}`}>
			<div className="flex items-center ">
				<p className="text-xs font-medium lg:text-lg">
					{props.pageNumber}. {props.designType}
				</p>
				<p className="font-light ml-1 text-[10px] lg:text-base capitalize">
					- {props.designPackage}
				</p>
			</div>
			<p className="text-xs font-black lg:text-lg">
				₦{getPrice().toLocaleString(undefined, { maximumFractionDigits: 4 })}
			</p>
		</li>
	);
}

function PageResizePreviewItem(props: PageResizePreviewItemProps) {
	const { orderDetail } = useContext(OrderDetailsContext);
	const { pageSetup, pageNumber, designExtras = [], handleSelect } = props;

	const selectDesignExtra = (value: string) => {

		const currentOrderPageList = designExtras.filter(({ order_page }) => order_page.page_number == pageSetup.page_number)

		const currentResize = DESIGN_EXTRAS_OPTIONS.find((item) => item.value == value)

		const id = v4()

		console.log({ currentOrderPageList, currentResize })

		const resize: ResizeExtraItem = {
			design_type: currentResize?.value ?? "Custom",
			width: (currentResize?.width ?? 7),
			height: (currentResize?.height ?? 3),
			order_page: {
				page_number: pageNumber
			},
			page: currentOrderPageList.length + 1,
			unit: currentResize?.baseUnit ?? "ft",
			price: currentResize?.price ?? 1000,
			id,

		}

		handleSelect(resize);
	};

	return (
		<div className="mx-auto">
			<header className="h-6 lg:h-[51px] bg-[#333333] flex items-center px-4 rounded-t-[7px] text-xs lg:text-lg text-white">
				PAGE {pageNumber}
			</header>
			<PageResizeSummaryItem
				pageNumber={pageNumber}
				key={Math.random()}
				designType={pageSetup.design_type}
				designPackage={orderDetail?.design_package.toLowerCase() as DesignPackage}
			/>
			<PageSetupDetailCard
				width={pageSetup.width.toString()}
				height={pageSetup.height.toString()}
				paperType={pageSetup.paper_type}
				orientation={pageSetup.orientation.toLowerCase() as Orientation}
				unit={pageSetup.unit.toLowerCase() as UnitsType}
				pages={pageSetup.page_number}
			/>
			<SetapatSelectDropdown
				value=""
				options={DESIGN_EXTRAS_OPTIONS.map((option) => {
					return {
						...option,
						render() {
							return (
								<div className="flex items-center justify-between">
									<p className="font-normal lg:font-bold">{option.label}</p>
									<p className="font-black text-right">
										₦{option.price.toLocaleString()}
									</p>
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

	const getDesignExtraForPage = useCallback(
		(pageNumber: number) => {
			return props.resizeExtras.filter(({ order_page }) => order_page?.page_number == pageNumber);
		},
		[props.resizeExtras],
	);

	return (
		<section className="max-w-[615px] mx-auto">
			{orderDetail && A1_DESIGNS.includes(orderDetail?.design_type?.toLowerCase()) ? (
				<>
					<PageResizePreviewItem
						handleSelect={props.handleSelect}
						pageSetup={pageSetup[0]}
						pageNumber={1}
						designExtras={props.resizeExtras}
						border={""}
					/>
					{props.resizeExtras
						.sort((a, b) => a.page - b.page)
						.map(
							(extra, index) => (
								<ResizeOptionCard
									key={extra.design_type + "-resize-" + index}
									resizeIndex={extra.page}
									extra={extra}
									handleDeleteExtra={() => props.handleDeleteExtra(extra.id)}
								/>
							),
						)}
				</>
			) : (
				[...pageSetup]
					.sort((pageA, pageB) => pageA.page_number - pageB.page_number)
					.map((page) => (
						<div
							key={`${page.design_type}-${page.page_number}`}
							className="lg:py-14 space-y-[14px] pb-[30px]">
							<PageResizePreviewItem
								handleSelect={props.handleSelect}
								key={page.id}
								pageSetup={page}
								designExtras={props.resizeExtras}
								pageNumber={page.page_number}
								border={""}
							/>
							{[...getDesignExtraForPage(page.page_number)]
								.sort((a, b) => a.page - b.page)
								.map(
									(extra, index) => (
										<ResizeOptionCard
											key={page.design_type + "-resize-" + index}
											resizeIndex={extra.page}
											extra={extra}
											handleDeleteExtra={() => props.handleDeleteExtra(extra.id)}
										/>
									),
								)}
						</div>
					))
			)}
		</section>
	);
}

// =================================================================
// ====>====>====>====> PAGE PREVIEW ITEMS ====>====>===>===>
// =================================================================
export function PageResizePreviewModal(props: PageResizePreviewModalProps) {
	const { pageSetup, orderDetail } = useContext(OrderDetailsContext);

	return (
		<section className="max-w-[615px] lg:pl-3 mx-auto">
			{orderDetail && A1_DESIGNS.includes(orderDetail?.design_type.toLowerCase()) ? (
				<PageResizePreviewItem
					handleSelect={props.handleSelect}
					pageSetup={pageSetup[0]}
					pageNumber={1}
					designExtras={props.resizeExtras}
					border={""}
				/>
			) : (
				pageSetup.map((page, pageNumber) => (
					<PageResizePreviewItem
						handleSelect={props.handleSelect}
						key={pageNumber}
						pageSetup={page}
						pageNumber={pageNumber + 1}
						designExtras={props.resizeExtras}
						border={""}
					/>
				))
			)}

			{/* ===>===>===>===>BANNER===>===>===> */}
			<div className="lg:py-[14px]">
				<li
					className={`flex items-center text-sm sm:text-base bg-[#E3E3E3] pl-[15px] pr-[12px] lg:px-[14px] lg:py-[10px] justify-between font-medium h-[24px] lg:h-[44px] ${"border-y sm:border border-gray-200"}`}>
					<div className="flex items-center ">
						<p className="text-xs font-medium lg:text-lg">Flex Banner</p>
					</div>
					<div className="flex items-center gap-[14px]">
						<p className="text-xs font-black lg:text-lg">₦1,000</p>
						<CircleCloseIcon
							className="hidden cursor-pointer lg:block"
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
					{/* <PagePreviewDetailCard /> */}
				</div>

				{/* ===>====>===> APPLY BUTTON ===>===>====>====> */}
				<div onClick={props.applyChanges} className="w-full pt-[14px]">
					<button className="w-full h-[44px] lg:h-[51px] bg-[#333333] text-[#ffff] text-[16px] lg:text-[20px] font-[400] rounded-[7px]">
						Apply
					</button>
				</div>
			</div>
		</section>
	);
}
