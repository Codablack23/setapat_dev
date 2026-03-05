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
import InfoPopup from "@/app/(home)/components/InfoPopup";
import { Image } from "antd";

interface Props {
  togglePrompt?: () => void;
  promptShown?: boolean;
}

export default function CompleteOrderButton(props: Props) {
  const [isComplete, setIsComplete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notificationAPI, contextHolder] = notification.useNotification();
  const { openAlert } = useAlert();

  const { order, completeOrder, refetch } = useContext(OrderDetailContext);
  const [modalShown, setModalShown] = useState(false);

  const handleMarkAsCompleted = () => {
    setModalShown(true);
  };

  const closeModal = () => setModalShown(false);

  const handleCompleteOrder = async () => {
    try {
      setLoading(true);
      const res = await OrdersService.completeOrder(order?.id as string);
      if (res.status !== "success") {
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
    console.log(order?.active_edit);
    try {
      setLoading(true);
      const res = await OrdersService.completeOrderEdit(
        order.id,
        order?.active_edit.id,
      );
      console.log(res);
      if (res.status !== "success") {
        openAlert({
          message: res.message ?? "Could not Complete Order Edit",
          alertType: "error",
        });
        closeModal();
        return;
      }
      console.log(res);
      refetch();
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
          onContinue={
            order?.active_edit ? handleCompleteEditOrder : handleCompleteOrder
          }
          title={order?.order_id}
          description={
            <p>
              Are you sure you want <br /> to complete this order?
            </p>
          }
          continueButton={
            <button
              disabled={loading}
              onClick={
                order?.active_edit
                  ? handleCompleteEditOrder
                  : handleCompleteOrder
              }
              className="flex items-center justify-center w-full h-12 rounded-md disabled:opacity-50 sm:h-14 bg-primary"
            >
              {loading ? <Spinner /> : <span>Continue</span>}
            </button>
          }
        />
      )}
      <div
        className={`${getCompleteOrderButtonClass()} px-[14px] lg:px-0 lg:pl-4 mt-[10px] flex gap-[7px] lg:gap-[20px] items-center h-6 lg:h-11 capitalize lg:font-semibold`}
      >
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

        {/* DESKTOP SCREEN */}
        <button
          className="ml-auto hidden lg:flex items-center justify-end lg:justify-center pr-0 lg:pr-[23px]"
          onClick={props.togglePrompt}
        >
          <Image
            src="/icons/info.png"
            className="w-full h-full"
            alt="info"
            preview={false}
          />
        </button>

        {/* MOBILE SCREEN */}
        <button
          className="ml-auto flex w-6 h-6 lg:hidden items-center justify-end"
          onClick={props.togglePrompt}
        >
          <Image
            src="/icons/info.png"
            className="w-full h-full"
            alt="info"
            preview={false}
          />
        </button>

        <InfoPopup
          isOpen={props.promptShown ?? false}
          onClose={props.togglePrompt ?? (() => {})}
          title="Mark as Completed"
          description="Completed orders are design orders that users mark to indicate the end of the design order session, once marked, the order session, is closed."
        />
      </div>
      <p className="font-bold text-[10px] leading-3 sm:text-base mt-[7px] px-[14px] lg:px-0">
        Automatically completes order after delay time elapse
      </p>
    </>
  );
}
