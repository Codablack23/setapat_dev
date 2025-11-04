/** @format */

"use client";
import { Image } from "antd";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import {
	Data,
	OrderDetailData,
	PageSetUp,
	ResizeExtraItem,
	RevisionCountObject,
} from "@/lib/interfaces";
import {
	PageSummaryItem,
	ResizeSummaryItem,
	TotalCard,
} from "@/app/setapat-components/SummaryComponents";
import { EDIT_FEE } from "@/lib/constants";
import { PaymentResizeSummaryItem } from "../../../../../setapat-components/SummaryComponents";
import { generateFullUnit } from "@/utils/helpers";
import SetapatLoader from "@/app/setapat-components/SetapatLoader";
import { designPlans } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import { getDesignTypeDetailsByName } from "@/app/constants/designTypes";
import { useCallback } from "react";

interface PaymentProps {
	revisions: RevisionCountObject;
	order: OrderDetailData;
	handleSubmit: () => void;
	closePaymentPage: () => void;
	submitting: boolean;
	total: number;
	editExtras: ResizeExtraItem[];
	selectedPage: number[];
}
export default function Payment({
	order,
	revisions,
	total,
	editExtras,
	closePaymentPage,
	handleSubmit,
	submitting,
	selectedPage,
}: PaymentProps) {
	const getEditFee = useCallback(
		(pageNumber: number) => {
			const pageSetup = order.pages.find(
				(page) => page.page_number == pageNumber,
			);
			const designType = getDesignTypeDetailsByName(
				pageSetup?.design_type ?? "Flyer",
			);

			if (!designType) return EDIT_FEE;
			const pricing =
				designPlans[
					(order.design_package?.toLowerCase() as DesignPlanKeys) ?? "basic"
				].price[designType._class] ?? designPlans.basic.price.A;
			return pricing * 0.25;
		},
		[order],
	);

	return (
		<>
			{submitting && <SetapatLoader />}
			<section className="lg:max-w-[1126px] min-h-[100vh] mx-auto px-4">
				<BackHeader2 action={closePaymentPage} title="ONE - TIME PLAN" />
				<div className="mt-[66px] lg:mt-[86px] lg:pl-8 grid lg:gap-32 lg:grid-cols-8">
					<div className="lg:col-span-4">
						<div className="max-w-[242px] md:max-w-[600px] lg:max-w-full mx-auto">
							<p className="text-xs md:text-xl">Use A Voucher</p>
							<form className="flex h-[34px] md:h-[51px] mt-3">
								<input
									type="text"
									placeholder="Enter Voucher Code"
									className="flex-1 px-4 text-xs border rounded-l-lg border-inactive md:border-black md:text-lg"
								/>
								<button
									type="button"
									className="bg-[#A8A8A8] text-[#FFFCFC] text-sm md:text-base px-5 lg:min-w-[185px] rounded-r-lg">
									Apply
								</button>
							</form>
						</div>

						<div className="hidden mx-auto lg:mt-12 lg:block">
							<div className="flex items-center w-full gap-4 mx-auto my-4">
								<div className="h-16 rounded-md flex items-center justify-center gap-[15px] mx-auto">
									<p className="text-[#A8A8A8] italic ml-auto text-base">
										Payment secured by
									</p>
									<div className="flex items-center justify-center mx-auto">
										<Image
											alt="paystack"
											height={"84px"}
											width={"138px"}
											preview={false}
											className="rounded-md"
											src="/icons/paystack.svg"
										/>
									</div>
								</div>
							</div>
						</div>
					</div>
					{/* <div className="hidden col-span-1 lg:block" /> */}
					<div className="lg:w-[469px]">
						<header className="bg-[#F0F0F0] border-b-[10px] border-setapat-black h-[69px] hidden lg:flex items-center justify-center">
							<p className="text-2xl font-bold">Order Items</p>
						</header>
						<ul className="mt-[38px]">
							{order.pages
								.filter((page) => selectedPage.includes(page.page_number))
								.map((page) => (
									<>
										<PageSummaryItem
											key={page.page_number}
											editIndex={order.order_edits.length + 1}
											revisions={revisions[page.page_number.toString()]}
											designPackage={order.design_package.toLowerCase()}
											pageNumber={page.page_number}
											designType={page.design_type}
											showEdit
											amount={
												getEditFee(page.page_number) *
												revisions[page.page_number.toString()]
											}
										/>
										{editExtras
											.filter(
												(extra) =>
													extra.order_page.page_number === page.page_number,
											)
											.map((extra, index) => (
												<PaymentResizeSummaryItem
													key={extra.id}
													resizeIndex={index + 1}
													title={`${extra.design_type} (${extra.height}x${
														extra.width
													}${generateFullUnit(extra.unit)})`}
													amount={extra.price}
												/>
											))}
									</>
								))}
						</ul>
						<div className="lg:hidden">
							<TotalCard amount={total} />
						</div>
						<div className="hidden mt-6 lg:block">
							<TotalCard isDark amount={total} />
						</div>
						<button
							onClick={handleSubmit}
							className="flex bg-primary h-12 md:h-[51px] justify-center items-center text-base md:text-xl rounded-[7px] w-full mt-[14px] text-black lg:text-setapat-black">
							Pay{" "}
							<span className="px-1 font-black ">
								₦{total.toLocaleString()}
							</span>
						</button>

						<div className="block mx-auto mt-2  lg:hidden">
							<div className="flex items-center w-full gap-4 mx-auto my-4">
								<div className="h-16 rounded-md flex items-center justify-center gap-[15px] mx-auto">
									<p className="text-[#A8A8A8] italic ml-auto text-[10px]">
										Payment secured by
									</p>
									<div className="flex items-center justify-center mx-auto">
										<Image
											alt="paystack"
											height={"34px"}
											width={"81px"}
											preview={false}
											className="rounded-md"
											src="/icons/paystack.svg"
										/>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
//
