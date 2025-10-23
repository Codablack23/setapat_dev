/** @format */

import {
	PageSummaryItem,
	ResizeSummaryItem,
	TotalCard,
} from "@/app/setapat-components/SummaryComponents";
import { EDIT_FEE } from "@/lib/constants";
import PageCard from "./PageCard";
import {
	Data,
	DesignPage,
	EditCountObject,
	OrderDetailData,
	OrderEdit,
	PageSetUp,
	ResizeExtra,
	ResizeExtraItem,
	RevisionCountObject,
} from "@/lib/interfaces";
import { getDesignTypeDetailsByName } from "@/app/constants/designTypes";
import { designPlans } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import { useCallback } from "react";

interface EditFormProps {
	allPages: DesignPage[];
	order: OrderDetailData;
	selectedPage: number[];
	revisions: RevisionCountObject;
	selectPage: (pageNumber: number) => void;
	increaseRevision: (pageNumber: string) => void;
	handleDeleteExtra: (id: string) => void;
	openPayment: () => void;
	handleSelectResize: (extra: ResizeExtraItem & { page: number }) => void;
	editExtras: ResizeExtraItem[];
	total: number;
}

export default function EditForm({
	allPages,
	order,
	selectedPage,
	selectPage,
	increaseRevision,
	handleDeleteExtra,
	handleSelectResize,
	openPayment,
	editExtras,
	revisions,
	total,
}: EditFormProps) {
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
				designPlans[(order.design_package.toLowerCase() as DesignPlanKeys) ?? "basic"].price[
					designType._class
				] ?? designPlans.basic.price.A;
			return pricing * 0.25;
		},
		[order],
	);

	return (
		<div className="lg:mt-[118px] max-w-[616px] flex flex-col gap-y-10 mx-auto">
			{allPages.map((page) => (
				<PageCard
					key={page.id}
					page={page}
					order={order}
					selectedPage={selectedPage}
					revisions={revisions}
					selectPage={selectPage}
					increaseRevision={increaseRevision}
					handleDeleteExtra={handleDeleteExtra}
					handleSelectResize={handleSelectResize}
					editExtras={editExtras}
				/>
			))}

			{selectedPage.length > 0 && (
				<div>
					<ul>
						{allPages
							.filter((page) => selectedPage.includes(page.page_number))
							.map((page, index) => (
								<>
									<PageSummaryItem
										key={page.page_number}
										designPackage={order.design_package.toLowerCase()}
										pageNumber={page.page_number}
										designType={page.design_type}
										showEdit
										editIndex={(order.order_edits?.length ?? 0) + 1}
										revisions={revisions[page.page_number.toString()]}
										amount={
											getEditFee(page.page_number) *
											revisions[page.page_number.toString()]
										}
									/>
									{editExtras
										.filter((extra) => extra.order_page.page_number == page.page_number)
										.map((extra, index) => (
											<ResizeSummaryItem
												extra={extra}
												key={extra.id}
												resizeIndex={index + 1}
												designType={extra.design_type}
												amount={extra.price}
											/>
										))}
								</>
							))}
					</ul>
					<TotalCard isDark amount={total} />
					<button
						onClick={openPayment}
						className="w-full text-white mt-[14px] h-12 md:h-[51px] rounded-lg bg-setapat-black text-base md:text-xl">
						Apply
					</button>
				</div>
			)}
		</div>
	);
}
