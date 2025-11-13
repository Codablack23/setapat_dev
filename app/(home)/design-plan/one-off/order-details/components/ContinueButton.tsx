/** @format */

import { useContext, useMemo, useState } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { notification } from "antd";
import Spinner from "@/app/(home)/components/Spinner";
import usePayment from "../hooks/usePayment";
import OrdersService from "@/services/OrdersService";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/app/contexts/AuthContext";
import { FlutterWaveResponse } from "flutterwave-react-v3/dist/types";
import { closePaymentModal } from "flutterwave-react-v3";
import { usePaystackPayment } from "react-paystack";
import { useAlert } from "@/app/contexts/Alert";
import { useCopyAlert } from "@/app/contexts/CopyAlert";

interface Props {
  isValid: boolean;
}

export default function ContinueButton(props: Props) {
  const [api, contextHolder] = notification.useNotification();
  const { isValid } = props;
  const { addDesignBrief, amount } = useContext(OrderDetailsContext);
  const { openCopyAlert } = useCopyAlert();
  const { openAlert } = useAlert();

  const handleSubmit = () => {
    addDesignBrief((error) => {
      api.error({
        message: error.error_code,
        description: error.error_message || error.error,
      });
      // if (!isValid) {
      // 	openCopyAlert();
      // }
    });
  };
  const total = amount;
  return (
    <>
      {contextHolder}
      <button
        onClick={handleSubmit}
        disabled={!isValid}
        className={
          "mt-[9px] sm:mt-4 sm:my-4 flex items-center justify-center w-full bg-[#FFCC00] disabled:bg-[#A8A8A8] disabled:text-white disabled:cursor-not-allowed sm:text-xl text-base h-[48px] rounded-md"
        }
      >
        <span
          className={`${isValid ? "text-black font-normal" : "text-white"}`}
        >
          Continue
        </span>
        {!isValid ? null : (
          <span className="pl-1 font-black text-black">
            {" "}
            ₦
            {total.toLocaleString(undefined, {
              maximumFractionDigits: 4,
            })}{" "}
          </span>
        )}
      </button>
    </>
  );
}
export function DesignReviewContinueBtn() {
  const [api, contextHolder] = notification.useNotification();
  const {
    submitDesignReview,
    submitting,
    amount: total,
  } = useContext(OrderDetailsContext);
  const handleSubmit = () => {
    submitDesignReview((error) => {
      api.error({
        message: error.error_code || "An Error Occurred",
        description: error.error_message || error.error,
      });
    });
  };
  return (
    <>
      {contextHolder}
      <button
        onClick={handleSubmit}
        disabled={submitting}
        className={
          "flex items-center justify-center my-4 w-full bg-[#FFCC00] disabled:cursor-not-allowed lg:text-xl text-base py-[15px] rounded-md"
        }
      >
        {submitting ? (
          <Spinner height={24} width={24} />
        ) : (
          <span className="">
            <span className="">Proceed to Pay</span>
            <span className="pl-2 font-black">
              ₦{total.toLocaleString(undefined, { maximumFractionDigits: 4 })}
            </span>
          </span>
        )}
      </button>
    </>
  );
}
export function PaymentContinueBtn() {
  const router = useRouter();
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [api, contextHolder] = notification.useNotification();
  const {
    orderDetail,
    amount: total,
    voucher,
    setNewOrderId,
  } = useContext(OrderDetailsContext);
  const { user } = useContext(AuthContext);

  const discountedAmount = useMemo(() => {
    if (!voucher) return 0;
    const discountValue =
      parseFloat(voucher.amount) - voucher.used_discount_amount;
    return Math.min(total, discountValue);
  }, [voucher, total]);

  const finalAmount = useMemo(() => {
    if (voucher?.type == "FLAT") {
      return Math.max(total - discountedAmount, 0);
    }
    return total;
  }, [voucher, total, discountedAmount]);

  const onPaystackSuccess = async () => {
    setPaymentSuccess(true);
    setLoading(true);
    try {
      const response = await OrdersService.startOrder(
        orderDetail?.id ?? "",
        Boolean(!!voucher)
      );
      if (response.status !== "success") {
        throw new Error(response?.message ?? "An error occured");
      }
      setNewOrderId(response?.data?.order.order_id)
      router.push(
        `/design-plan/one-off/order-details/${orderDetail?.id}?step=4`
      );
    } catch (error) {
      const errorMessage = (error as Error)?.message ?? "An error occured";
      api.error({
        message: "An Error Occurred",
        description: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  const makPayment = usePaystackPayment({
    reference: new Date().getTime().toString(),
    amount: finalAmount * 100,
    email: user?.email,
    publicKey: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY ?? "",
  });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (finalAmount <= 0.001 || paymentSuccess) {
        await onPaystackSuccess();
      } else {
        setLoading(true);
        makPayment({
          onSuccess: onPaystackSuccess,
          onClose: () => setLoading(false),
        });
      }
    } catch (error) {
      api.error({
        message: "An Error Occurred",
        description:
          (error as Error).message ?? "An error occured could start order",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {contextHolder}
      <button
        onClick={handleSubmit}
        disabled={loading || !orderDetail}
        className="my-4 flex items-center justify-center w-full bg-[#FFCC00] disabled:cursor-not-allowed text-[16px] lg:text-xl h-[48px] lg:h-[51px] rounded-md"
      >
        {loading ? (
          <Spinner />
        ) : (
          <>
            <span>Pay</span>
            <span className="pl-2 font-black">
              ₦
              {finalAmount.toLocaleString(undefined, {
                maximumFractionDigits: 2,
              })}
            </span>
          </>
        )}
      </button>
    </>
  );
}
