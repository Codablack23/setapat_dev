/** @format */

import SetapatModal from "@/app/(home)/components/shared/Modal";
import { OrderDetailData, PageSetUp } from "@/lib/interfaces";
import { useContext, useEffect, useState } from "react";
import { Data } from "../interfaces";
import { designTypes, designPlans, A1_DESIGNS } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { generateFullUnit, parseJSON } from "@/utils/helpers";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import { QuickDelivery } from "@/app/(home)/design-plan/one-off/components/QuickDelivery";
import { EDIT_FEE } from "@/lib/constants";

interface PageSetupViewModalProps {
	isOpen: boolean;
	closeModal: () => void;
}
interface PageSetupViewItemProps {
	pageSetup: PageSetUp;
	isA1?: boolean;
	isEdit?:boolean,
	pageNumber: number;
}

function PageSummaryItem(props: PageSetupViewItemProps) {
	const { order } = useContext(OrderDetailContext);

	const { designPackage, designType: orderDesignType } =
		order as OrderDetailData;

	const getPrice = () => {

		if(props.isEdit) return EDIT_FEE

		const designObjectType = designTypes.find(
			(designType) => designType.name == orderDesignType,
		);
		const packagePrices = designPlans[designPackage as DesignPlanKeys].price;
		if (designObjectType)
			return (
				packagePrices[designObjectType.class] *
				(props.isA1 ? (order?.pageSetup.length as number) : 1)
			);
		return (
			packagePrices.A * (props.isA1 ? (order?.pageSetup.length as number) : 1)
		);
	};

	const themeColor = props.isEdit ? "bg-primary":"lg:bg-[#f0f0f0]"

	return (
		<li
			className={`flex items-center justify-between  font-medium ${themeColor} h-[24px] lg:h-[44px] px-3 lg:px-4`}>
			<div className="flex items-center text-sm sm:text-base">
				<p className="text-xs font-medium lg:text-lg">
					{props.pageNumber}. {props.pageSetup.designType} {props.isEdit && ' (Edit) '}
				</p>
				<p className="font-light text-[10px] lg:text-base ml-1 capitalize">
					- {designPackage}
				</p>
			</div>
			<p className="text-xs font-black lg:text-lg">
				₦{getPrice().toLocaleString(undefined, { maximumFractionDigits: 4 })}
			</p>
		</li>
	);
}


function PageSetupViewItem(props: PageSetupViewItemProps) {
	const { order } = useContext(OrderDetailContext);
	const { designExtras } = order as OrderDetailData;
	const extras = parseJSON<Data[]>(designExtras, []);

	const designExtraList = extras.filter(
		(extra) => extra.page === props.pageNumber,
	);
	const isA1Design = A1_DESIGNS.includes(
		order?.designType.toLowerCase() as string,
	);

	const getHeader = () => {
		if (isA1Design) {
			return (
				<header className="h-6 lg:h-12 flex uppercase items-center bg-setapat-black rounded-t-[7px] px-4 text-xs lg:text-lg text-white">
					Page {props.pageSetup.pageNumber} - {order?.pageSetup.length}
				</header>
			);
		}
		return (
			<header className="h-6 lg:h-12 flex uppercase items-center bg-setapat-black rounded-t-[7px] px-4 text-xs lg:text-lg text-white">
				Page {props.pageSetup.pageNumber}
			</header>
		);
	};

	return (
		<div className="mb-[14px]">
			{getHeader()}
			<div className="my-[1px]">
				<PageSummaryItem
					isA1={props.isA1}
					isEdit={props.isEdit}
					pageNumber={props.pageSetup.pageNumber}
					pageSetup={props.pageSetup}
				/>
			</div>
			<PageSetupDetailCard isEdit={props.isEdit} {...props.pageSetup} pages={props.pageNumber} />
			{designExtraList.map((extra) => (
				<DesignExtraItem
					extra={extra}
					key={`${Math.random() * props.pageNumber}`}
				/>
			))}
		</div>
	);
}
function EditPageSetupViewItem(props: PageSetupViewItemProps) {
	const { order } = useContext(OrderDetailContext);
	const { designExtras } = order as OrderDetailData;
	const extras = parseJSON<Data[]>(designExtras, []);

	const designExtraList = extras.filter(
		(extra) => extra.page === props.pageNumber,
	);

	return (
		<div className="mb-[14px]">
			<div className="my-[1px]">
				<PageSummaryItem
					isA1={props.isA1}
					isEdit={props.isEdit}
					pageNumber={props.pageNumber}
					pageSetup={props.pageSetup}
				/>
			</div>
			<PageSetupDetailCard isEdit={props.isEdit} {...props.pageSetup} pages={props.pageNumber} />
			{order?.activeEdit?.resizeExtras.map((extra) =>{
				if(extra.page !== props.pageNumber) return null;
				return (
					<DesignExtraItem
						isEdit
						extra={extra}
						key={`${Math.random() * props.pageNumber}`}
					/>
				)
			})}
		</div>
	);
}

interface ExtraItemProps {
	extra: Data;
	isEdit?:boolean
}

function DesignExtraItem({ extra,isEdit }: ExtraItemProps) {

	const bgColor = isEdit?"bg-primary":"bg-[#f0f0f0]"

	return (
		<div className="my-2 ">
			<header className={`mb-[1px] flex ${bgColor} justify-between items-center text-sm sm:text-base pl-[14px] pr-3 lg:pr-4 h-6 sm:h-11`}>
				<p className="text-xs sm:font-medium sm:text-base">
					{extra.label} {isEdit && '(Edit)'} -{" "}
					<span className="text-xs font-light lg:text-sm">Resize</span>
				</p>
				<p className="ml-auto text-xs font-black lg:text-lg">
					₦
					{parseFloat(extra.price).toLocaleString(undefined, {
						maximumFractionDigits: 4,
					})}
				</p>
			</header>
			<section
				className={`px-2 h-6 sm:h-11 text-gray-400 ${bgColor} flex items-center gap-[1px] `}>
				<div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
					<p>{extra.label}</p>
				</div>
				<div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white text-[9px] sm:text-base">
					<p>
						{extra.width} x {extra.height}
					</p>
				</div>
				<div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
					<p>{generateFullUnit(extra.unit)}</p>
				</div>
				<div className="px-[5px] h-4 sm:h-8 flex items-center">
					{extra.orientation === "portrait" ? (
						<div className="flex items-center h-[16px] w-[11px] sm:h-[30px] sm:w-[22px] bg-[#A8A8A8]"></div>
					) : (
						<div className="flex items-center h-[11px] w-[16px] sm:h-[30px] sm:w-[40px] bg-[#A8A8A8]"></div>
					)}
				</div>
				<div className="flex items-center h-4 sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
					<p>page {extra.page} </p>
				</div>
			</section>
		</div>
	);
}

function Total() {
	const { order } = useContext(OrderDetailContext);
	const { amount } = order as OrderDetailData;

	return (
		<div className="flex uppercase md:capitalize justify-between mt-2 mb-2 text-[#333333] bg-[#f0f0f0] text-sm sm:text-lg items-center h-6 lg:h-11  pl-[14px] pr-3 lg:px-4 border-2 border-gray-200">
			<p className="uppercase leading-tight text-[10px] lg:text-lg">
				Total Cost
			</p>
			<p className="text-xs font-black sm:text-lg">
				₦{amount.toLocaleString(undefined, { maximumFractionDigits: 4 })}
			</p>
		</div>
	);
}

function PageSetupViewModal(props: PageSetupViewModalProps) {
	const { order } = useContext(OrderDetailContext);
	const { pageSetup, quickDelivery, designPackage,activeEdit } = order as OrderDetailData;

	const getPrice = (orderDesignType: string) => {
		const designObjectType = designTypes.find(
			(designType) => designType.name == orderDesignType,
		);
		const packagePrices = designPlans[designPackage as DesignPlanKeys].price;
		if (designObjectType) return packagePrices[designObjectType.class];
		return packagePrices.A;
	};


	const quickDeliveryAmount = pageSetup
		.map((page) => getPrice(page.designType) * 0.25)
		.reduce((acc, price) => acc + price, 0);

	const modalProps = {
		...props,
		theme: "light",
		title: <p className="lg:font-medium">PAGE VIEW</p>,
	};

	const isA1Design = A1_DESIGNS.includes(
		order?.designType.toLowerCase() as string,
	);

	useEffect(()=>{
		window.scrollBy(0,0)
	},[props])

	return (
		<SetapatModal {...modalProps}>
			<section className="max-w-[610px] lg:pt-10 lg:pl-3 mx-auto pb-[200px]">
				{!isA1Design ? (
					pageSetup
					.toSorted((pageA,pageB)=>pageA.pageNumber - pageB.pageNumber)
					.map((page, pageNumber) => (
						<>
							<PageSetupViewItem
								key={pageNumber}
								pageNumber={pageNumber + 1}
								pageSetup={page}
							/>
							{order?.activeEdit 
							? order.activeEdit.pages.map(p=>{
								if(p !== page.pageNumber ) return null;
								return (
									<EditPageSetupViewItem
										key={p}
										pageNumber={pageNumber + 1}
										isEdit
										pageSetup={page}
									/>
								)
							})
							:null}
						</>
					))
				) : (
					<PageSetupViewItem
						isA1={isA1Design}
						pageNumber={1}
						pageSetup={order?.pageSetup[0] as PageSetUp}
					/>
				)}
				<QuickDelivery
					quickDelivery={quickDelivery}
					quickDeliveryAmount={quickDeliveryAmount}
					pages={pageSetup.length}
				/>
				<Total />
				<ExtraPageTerms />
			</section>
		</SetapatModal>
	);
}

function ExtraPageTerms() {
	return (
		<section>
			<header className="h-6 mt-4 lg:h-12 flex items-center bg-setapat-black rounded-t-[7px] px-4 text-xs lg:text-lg text-white">
				EXTRA PAGE TERMS
			</header>
			<div className="mt-[10px]">
				<p className="text-xs lg:text-lg">
					Flyer Design is exclusive to one page (one sided design).
				</p>
				<div className="w-full mt-3">
					<p className="w-full text-xs lg:text-lg">
						<b>NB:</b> Every <b>extra page</b> will add additional six hours
						(6hrs) to the default <b>delivery time</b> across this plan&apos;s
						packages. That is <b>6 hours per</b> extra page.
					</p>
					<p className="mt-4 text-xs lg:mt-8 lg:text-lg">
						Same goes for the <b>quick delivery</b> option, <b>3 hours</b> extra
						per page.
					</p>
				</div>
			</div>
		</section>
	);
}

export default function ViewPageSetup() {
	const { order } = useContext(OrderDetailContext);
	const { pageSetup } = order as OrderDetailData;

	const [open, setOpen] = useState(false);
	const openModal = () => setOpen(true);
	const closeModal = () => setOpen(false);


	return (
		<>
			<PageSetupViewModal closeModal={closeModal} isOpen={open} />
			<div className="flex items-center gap-2">
				<button
					onClick={openModal}
					className="card-inner inline-flex lg:min-w-[298px] min-w-[175px] items-center rounded-lg px-4 h-8 md:h-12">
					<i className="mr-2 text-xl bi bi-eye-fill"></i>
					<span className="text-xs sm:text-base">View Page Setup</span>
				</button>
				<div className="text-[10px] leading-3 sm:text-sm">
					<p>Added</p>
					<p>({pageSetup.length} items)</p>
				</div>
			</div>
		</>
	);
}
