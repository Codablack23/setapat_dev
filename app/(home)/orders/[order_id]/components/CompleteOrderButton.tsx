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
import { useAlert } from "@/app/contexts/Alert";

interface Props {
	togglePrompt?: () => void;
	promptShown?: boolean;
}

export default function CompleteOrderButton(props: Props) {
	const [isComplete, setIsComplete] = useState(false);
	const [loading, setLoading] = useState(false);
	const [notificationAPI, contextHolder] = notification.useNotification();
	const {openAlert} =useAlert()

	const { order, completeOrder, refetch } = useContext(OrderDetailContext);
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
			setIsComplete(true);
		} finally {
			setLoading(false);
		}
	};
	const handleCompleteEditOrder = async () => {
		if (!order?.active_edit) return;
		console.log(order?.active_edit)
		try {
			setLoading(true);
			const res = await OrdersService.completeOrderEdit(order?.active_edit.id as string);
			console.log(res)
			if (res.status !== "success") {
				openAlert({
					message: res.message ?? "Could not Complete Order Edit",
					alertType:"error",
				});
				closeModal();
				return;
			}
			console.log(res)
			refetch()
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
					onContinue={order?.active_edit ? handleCompleteEditOrder : handleCompleteOrder}
					title={order?.order_id}
					description={
						<p>
							Are you sure you want <br /> to complete this order?
						</p>
					}
					continueButton={
						<button
							disabled={loading}
							onClick={order?.active_edit ? handleCompleteEditOrder : handleCompleteOrder}
							className="flex items-center justify-center w-full h-12 rounded-md disabled:opacity-50 sm:h-14 bg-primary">
							{loading ? <Spinner /> : <span>Continue</span>}
						</button>
					}
				/>
			)}
			<div
				className={`${getCompleteOrderButtonClass()} px-[14px] lg:px-0 lg:pl-4 mt-[10px] flex gap-[7px] lg:gap-[20px] items-center h-6 lg:h-11 capitalize lg:font-semibold`}>
				<SetapatCheckBox
					fillColor="#333333"
					checkColor="#333333"
					checked={isComplete}
					onClick={handleMarkAsCompleted}
				/>
				{isComplete ? (
					<p className="text-[12px] lg:text-base font-normal">
						Marked as Completed
					</p>
				) : (
					<p className="text-[12px] lg:text-base font-normal">
						Mark as Completed
					</p>
				)}
				<button className="ml-auto" onClick={props.togglePrompt}>
					<ThreeDotsHorizontalIcon
						className="lg:hidden"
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
						className={`fixed helper ${props.promptShown ? "modal-shown" : "modal-hidden"
							} top-0  left-0 w-full h-full bg-white sm:bg-[rgba(250,250,250,0.8)]`}></div>

					{/* ====>====>====>====> POP-UP DESIGN ====>====>====> */}
					<div
						className={` fixed w-full h-full flex items-center justify-center mx-auto top-0 bottom-0 right-0 left-0 sm:w-[350px] ${props.promptShown ? "modal-shown" : "modal-hidden"
							} helper top-0 right-0 text-left`}>
						<div className="px-4">
							{/* ===>====>====> POP-UP CLOSE BUTTON ICON ====>====>===> */}
							<button
								onClick={props.togglePrompt}
								className="flex items-center justify-center w-6 h-6 my-2 ml-auto text-white rounded-full sm:h-8 sm:w-8 bg-setapat-black">
								<i className="bi bi-x"></i>
							</button>

							{/* ====>====>===> POP-UP ITEMS ===>====>====> */}
							<div className="bg-[#333333] text-[20px] font-[400] h-[166px] lg:w-[539px] lg:h-[200px] p-2 text-white rounded-md px-[32px] lg:pt-[31px] md:pt-[18px]">
								<p className="my-2 py-2 w-10/12 border-b border-gray-100 text-[14px] lg:text-[20px] sm:text-base">
									Mark as Completed
								</p>
								<p className="text-[14px] lg:text-[18px] leading-[18px] lg:leading-[26px]">
									Completed orders are design orders that users mark to indicate
									the end of the design order session, once marked, the order
									session, is closed.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
			<p className="font-bold text-[10px] leading-3 sm:text-base mt-[7px] px-[14px] lg:px-0">
				Automatically completes order after time elapse
			</p>
		</>
	);
}
