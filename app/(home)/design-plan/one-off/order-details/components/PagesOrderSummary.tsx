/** @format */

import { useContext, useMemo } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { A1_DESIGNS, designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import {
	PageSetupSummaryItemProps,
	PageSummaryItemProps,
	ResizeExtra,
	ResizeExtraItem,
} from "@/lib/interfaces";
import { Data } from "../../interfaces";
import { generateFullUnit } from "@/utils/helpers";
import { DesignPackage } from "@/app/contexts/one-off-order/interface";

interface ResizeSummaryItemProps {
	extra: ResizeExtraItem;
	resizeIndex:number
}

function ResizeSummaryItem({ extra,resizeIndex }: ResizeSummaryItemProps) {
	return (
		<li
			className="flex items-center justify-between h-[24px] lg:h-[44px] sm:text-base lg:py-2 px-[10px] lg:px-[28px] sm:border border-gray-200">
			<div className="flex-1">
				<p className="text-xs lg:text-lg font-normal lg:font-medium lg:leading-[16px]">
					Resize {resizeIndex} - <span className="font-light text-[10px] lg:text-base lg:leading-[16px]">
					{extra.design_type} ({extra.height}x{extra.width}
					<span className="lowercase">{generateFullUnit(extra.unit)}</span>)
				</span>
				</p>
			</div>
			<p className="text-xs font-black lg:text-lg">
				₦{extra.price.toLocaleString(undefined, { maximumFractionDigits: 4 })}
			</p>
		</li>
	);
}

function PageSummaryItem(props: PageSetupSummaryItemProps) {

	const {voucher} = useContext(OrderDetailsContext)

	const voucherPercentage = useMemo(()=>voucher?parseFloat(voucher.amount)/100:0,[voucher])

	const getPrice = () => {
		const designObjectType = designTypes.find(
			(designType) => designType.name === props.designType,
		);
		const packagePrices = designPlans[props.designPackage as DesignPlanKeys].price;
		if(!designObjectType) return packagePrices.A * (props.isA1 ? (props.pages ?? 1) : 1);
		if(props.isA1) {
			const price = packagePrices[designObjectType.class] * (props.pages ?? 1)
			return price - (price * voucherPercentage)
		} 
		const price = packagePrices[designObjectType.class]

		if(voucher?.type == "FLAT") return price;

		return price - (price * voucherPercentage)
		
	};

	return (
		<li
			className={`flex items-center text-sm sm:text-base justify-between font-medium h-[24px] lg:h-[44px] lg:py-3 px-[10px] lg:px-[28px] ${
				props.border && "border-y sm:border border-gray-200"
			}`}>
			<div className="flex items-center">
				<p className=" font-normal lg:font-medium text-xs lg:text-[18px]">
					{props.pageNumber}. {props.designType}
					{props.pages && <span> ({props.pages}) </span>}
				</p>
				<p className=" font-light text-[10px] lg:text-base ml-1 capitalize">
					- {props.designPackage}
				</p>
			</div>
			<p className="text-xs font-black lg:text-lg">
				₦{getPrice().toLocaleString(undefined, { maximumFractionDigits: 4 })}
			</p>
		</li>
	);
}

function SummaryItem(props: PageSummaryItemProps) {
	const { orderDetail, designExtras } = useContext(OrderDetailsContext);
	const { pageSetup, pageNumber } = props;


	function getDesignExtraByPage() {

		const selectedExtras = designExtras
			.filter((extra) => extra?.order_page?.page_number == pageNumber)

		return [...selectedExtras]
			.sort((a,b)=>a.page - b.page)
			.map((extra) => {
				return <ResizeSummaryItem resizeIndex={extra.page} extra={extra} key={extra.id} />;
			});
	}

	

	return (
		<div>
			<PageSummaryItem
				border
				pages={props.pages}
				pageNumber={pageNumber}
				isA1={props.isA1}
				designType={pageSetup.design_type}
				designPackage={orderDetail?.design_package.toLowerCase() as DesignPackage}
			/>
			{getDesignExtraByPage()}
		</div>
	);
}

export default function PagesOrderSummary() {
	const { pageSetup, orderDetail } = useContext(OrderDetailsContext);

	if (
		orderDetail &&
		A1_DESIGNS.includes(orderDetail.design_type.toLowerCase())
	) {
		return (
			<SummaryItem
				pages={pageSetup.length}
				pageSetup={pageSetup[0]}
				pageNumber={1}
				isA1={true}
			/>
		);
	}
	return [...pageSetup]
	.sort((pageA,pageB)=>pageA.page_number - pageB.page_number)
	.map((page, pageNumber) => {
		return (
			<SummaryItem
				key={Math.random() * pageNumber}
				pageSetup={page}
				pageNumber={page.page_number}
			/>
		);
	});
}
