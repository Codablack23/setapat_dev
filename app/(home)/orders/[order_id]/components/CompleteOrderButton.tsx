/** @format */

import ConfirmationModal from "@/app/(home)/components/ConfirmationModal";
import SetapatCheckBox from "@/app/(home)/components/SetapatCheckbox";
import Spinner from "@/app/(home)/components/Spinner";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";
import OrdersService from "@/services/OrdersService";
import { notification } from "antd";
import { useContext, useState } from "react";
import RateOrderForm from "./RateOrderForm";

interface Props {
	togglePrompt?: () => void;
	promptShown?: boolean;
}

export default function CompleteOrderButton(props: Props) {
	const [isComplete, setIsComplete] = useState(false);
	const [reviewsShown, setReviewsShown] = useState(false);
	const [loading, setLoading] = useState(false);
	const [notificationAPI, contextHolder] = notification.useNotification();

	const { order, completeOrder } = useContext(OrderDetailContext);
	const [modalShown, setModalShown] = useState(false);

	const handleMarkAsCompleted = () => {
		setModalShown(true);
	};

	const closeModal = () => setModalShown(false);

	const handleCompleteOrder = async () => {
		try {
			setLoading(true);
			const res = await OrdersService.completeOrder(order?.order_id as string);
			if (res.status == "failed") {
				notificationAPI.error({
					message: "Could not Complete Order",
					description: res.message,
				});
				return;
			}
			completeOrder();
			closeModal();
			setReviewsShown(true);
			setIsComplete(true);
		} finally {
			setLoading(false);
		}
	};

	const getCompleteOrderButtonClass = () => {
		if (isComplete) {
			const className = "bg-[#333333] text-white";
			return className;
		}

		return "bg-[#E3E3E3] text-[#333333]";
	};

	return (
		<>
			{contextHolder}
			{modalShown && (
				<ConfirmationModal
					onCancel={closeModal}
					onContinue={handleCompleteOrder}
					title={order?.order_id}
					description={
						<p>
							Are you sure you want <br /> to complete this order?
						</p>
					}
					continueButton={
						<button
							disabled={loading}
							onClick={handleCompleteOrder}
							className="h-12 disabled:opacity-50 sm:h-14 rounded-md bg-primary w-full flex items-center justify-center">
							{loading ? <Spinner /> : <span>Continue</span>}
						</button>
					}
				/>
			)}
			<div
				className={`${getCompleteOrderButtonClass()} px-4 mt-[7px] sm:mt-4 flex gap-[7px] lg:gap-[31px] items-center h-6 md:h-11 capitalize md:font-semibold`}>
				<SetapatCheckBox
					fillColor="#333333"
					checkColor="#333333"
					checked={isComplete}
					onClick={handleMarkAsCompleted}
				/>
				{isComplete ? (
					<p className="text-[12px] md:text-base">Marked as Completed</p>
				) : (
					<p className="text-[12px] md:text-base">Mark as Completed</p>
				)}
				<button className="ml-auto" onClick={props.togglePrompt}>
					<ThreeDotsHorizontalIcon
						className="md:hidden"
						width={16}
						fillColor={isComplete ? "#ffffff" : undefined}
					/>
					<ThreeDotsHorizontalIcon
						className="hidden md:inline-block"
						fillColor={isComplete ? "#ffffff" : undefined}
					/>
				</button>

				<div className="">
					{/* ====>====>====> POP-UP BACKGROUND ===>====>====> */}
					<div
						className={`fixed helper ${
							props.promptShown ? "modal-shown" : "modal-hidden"
						} top-0  left-0 w-full h-full bg-white sm:bg-[rgba(250,250,250,0.8)]`}></div>

					{/* ====>====>====>====> POP-UP DESIGN ====>====>====> */}
					<div
						className={` fixed w-full h-full flex items-center justify-center mx-auto top-0 bottom-0 right-0 left-0 sm:w-[350px] ${
							props.promptShown ? "modal-shown" : "modal-hidden"
						} helper top-0 right-0 text-left`}>
						<div className="px-4">
							{/* ===>====>====> POP-UP CLOSE BUTTON ICON ====>====>===> */}
							<button
								onClick={props.togglePrompt}
								className="ml-auto h-6 w-6 sm:h-8 sm:w-8 bg-black text-white rounded-full my-2 flex items-center justify-center">
								<i className="bi bi-x"></i>
							</button>

							{/* ====>====>===> POP-UP ITEMS ===>====>====> */}
							<div className="lg:bg-black bg-[#333333] text-[20px] font-[400] md:h-[166px] lg:w-[539px] lg:h-[180px] p-2 text-white rounded-md px-[32px] lg:pt-[31px] md:pt-[18px]">
								<p className="my-2 py-2 w-10/12 border-b border-gray-100 text-[14px] lg:text-[20px] sm:text-base">
									Mark as Completed
								</p>
								<p className="text-[14px] lg:text-[20px]">
									Completed orders are design orders that users mark to indicate
									the end of the design order session, once marked, the order
									session, is closed.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
			<p className="font-bold text-[10px] leading-3 sm:text-base mt-[7px]">
				Automatically completes order after time elapse
			</p>
			{reviewsShown && <RateOrderForm />}
		</>
	);
}
