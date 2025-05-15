/** @format */

import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import SetatpatLogoFull from "@/app/icons/full-logo";
import { DateTime } from "luxon";
import { useContext, useState } from "react";
import { v4 } from "uuid";
import { getPagePrice } from "../../design-plan/one-off/lib/utils";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import {RecieptActionModal, ShareActionModal} from "../components/ReceiptActionModal";


interface OrderRecieptProps {
	closeModal: () => void;
}

export default function OrderReciept(props: OrderRecieptProps) {
	const { order } = useContext(OrderDetailContext);
	const [downloadOpened, setDownloadOpened] = useState(false);
	const [shareOpened, setShareOpened] = useState(false);

	const openDownloadModal = () => setDownloadOpened(true);
	const closeDownloadModal = () => setDownloadOpened(false);
	const openShareModal = () => setShareOpened(true);
	const closeShareModal = () => setShareOpened(false);

	const getMeridian = (rawDate: string) => {
		const time = DateTime.fromISO(rawDate);
		return time.hour < 12 ? "am" : "pm";
	};
	const orderTime = DateTime.fromJSDate(
		new Date(order?.dateAssigned as string),
	).toFormat("dd LLL yyyy | hh:mm");

	return (
		<>
			<RecieptActionModal
				open={downloadOpened}
				label={"Download"}
				closeModal={closeDownloadModal}
				title={"Download Reciept"}
				galleryAction={() => {}}
			/>
			<ShareActionModal
				open={shareOpened}
				label="Share"
				closeModal={closeShareModal}
				title={"Share Reciept"}
				galleryAction={() => {}}
			/>
			<section className="main-container"></section>
			<div className="">
				<div className="main-container">
					<BackHeader2 title="ORDER RECEIPT" action={props.closeModal} />
					<div className="lg:max-w-[600px] mx-auto lg:pt-[32px]">
						<header className="flex justify-between mb-4 pr-3">
							<p className="text-xs sm:text-base font-black leading-6">
								Design Order Reciept
							</p>
							<SetatpatLogoFull />
						</header>
						<header className="h-6 sm:h-[45px] px-[15px] lg:px-[25px] bg-setapat-black justify-between text-white flex items-center rounded-t-[7px]">
							<p className="text-xs sm:text-lg">ONE - OFF PLAN</p>
							<p className="text-[10px] sm:text-lg leading-5">
								{orderTime}
								{getMeridian(order?.dateAssigned as string)}
							</p>
						</header>
						<div className="pb-4 pt-[14px] px-[15px] lg:pl-[22px] lg:pr-[25px] border-0 border-[#E3E3E3] sm:border">
							<div className="flex items-center justify-between">
								<p className="font-bold leading-6 text-xs sm:text-lg">
									Order Number:
								</p>
								<p className="leading-6 text-[10px] sm:text-lg sm:font-bold">
									{order?.order_id}
								</p>
							</div>
							<div className="flex items-center pb-[8px] border-b sm:my-5 justify-between">
								<p className="font-bold leading-6 text-xs lg:text-lg">
									Design Type/Package:
								</p>
								<p className="leading-6 text-[10px] lg:text-lg font-normal tracking-tighter lg:tracking-normal capitalize">
									{order?.designType} Design /{order?.designPackage}
								</p>
							</div>

							<div className="flex items-center mt-[6px] sm:my-5 justify-between">
								<p className="text-xs sm:text-lg">Order Time</p>
								<p className="leading-3 text-[10px] tracking-tighter sm:tracking-normal sm:text-lg">
									{orderTime}
									{getMeridian(order?.dateAssigned as string)}
								</p>
							</div>
							<div className="flex items-center mt-[6px] justify-between">
								<p className="text-xs sm:text-lg">Delivery Time</p>
								<p className="leading-3 text-[10px] sm:text-lg sm:tracking-normal tracking-tighter">
									{order?.deliveryTime}hrs or less
								</p>
							</div>
						</div>
						<div className="mb-[7px]">
							{order?.pageSetup.map((setup, i) => {
								const price = getPagePrice(
									setup.designType,
									order.designPackage as DesignPlanKeys,
								);
								return (
									<div
										key={v4()}
										className="flex items-center border-y sm:border-x border-[#e3e3e3] justify-between pl-[18px] pr-[15px] lg:pl-[26px] lg:pr-[25px] sm:h-11">
										<p className="leading-6 text-xs sm:text-lg">
											1. {setup.designType} Design -{" "}
											<span className="text-[10px] sm:text-sm font-light capitalize">
												{order.designPackage}
											</span>
										</p>
										<p className="leading-6 text-xs sm:text-lg font-black tracking-tighter sm:tracking-normal">
											₦{price}
										</p>
									</div>
								);
							})}
							{/* <div className="sm:border-x border-[#e3e3e3] h-6 sm:h-11"></div>
							<div className="border-y sm:border md:border-y-0 border-[#e3e3e3] h-6 sm:h-11"></div> */}
							<div className="bg-[#e3e3e3] sm:bg-setapat-black sm:text-white h-6 sm:h-11 flex items-center justify-between px-[15px] lg:pl-[22px] lg:pr-[25px]">
								<p className="leading-3 text-[10px] tracking-tighter sm:tracking-normal sm:text-lg">
									TOTAL COST
								</p>
								<p className="leading-6 text-xs font-black tracking-tighter sm:tracking-normal sm:text-lg">
									₦
									{order?.amount.toLocaleString(undefined, {
										maximumFractionDigits: 2,
									})}
								</p>
							</div>
						</div>
						<div className="bg-primary text-black px-[15px] lg:px-[28px] pb-[14px] rounded-b-[7px] sm:pt-3">
							<header className="flex items-center justify-between">
								<p className="font-bold text-xs sm:text-lg leading-6">
									Disclaimer:
								</p>
								{/* <p className="text-xs hidden sm:block sm:text-lg leading-6">{order?.designType} Design - <span className="capitalize">{order?.designPackage}</span></p> */}
							</header>
							<p className="text-[10px] leading-3 md:leading-2 w-[287px] lg:w-[388px] sm:text-lg tracking-[0]">
								This is a reminder that any design order you place with us are
								subject to our terms and conditions, please do ready our terms
								and conditions for more information. If you have any questions
								or concerns about your order, please contact us immediately.
								<br />
								Thank you for choosing our design services.
							</p>
						</div>
						<div className="lg:mt-7 mt-[49px] flex gap-[14px]">
							<button
								onClick={openDownloadModal}
								className="bg-setapat-black text-sm sm:text-lg lg:text-xl h-6 sm:h-[51px] rounded-[7px] text-white flex-1">
								Download
							</button>
							<button
								onClick={openShareModal}
								className="bg-primary text-sm sm:text-lg lg:text-xl h-6 sm:h-[51px] rounded-[7px] text-setapat-black flex-1">
								Share
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
