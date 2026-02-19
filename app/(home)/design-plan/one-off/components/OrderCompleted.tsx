/** @format */

import Link from "next/link";
import { useContext } from "react";
import { OrderDetailsContext } from "../context/OrderDetailsContext";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import StepHeader from "../order-details/[oid]/StepHeader";

export default function OrderCompleted() {
  const { orderDetail, newOrderId } = useContext(OrderDetailsContext);

  return (
    <section className="mx-auto sm:max-w-[600px] md:max-w-[1126px] px-4">
      <BackHeader2 title="One - Off PLan" />
      <StepHeader />
      <div className="my-12">
        <div className="max-w-sm mx-auto">
          <div className="p-2 text-center text-white rounded-md min-h-[274px] bg-[#333333] lg:px-12">
            <div className="px-12 lg:px-0">
              <p className="text-base sm:text-2xl py-2 border-b border-[#FFFCFC]">
                {newOrderId ?? orderDetail?.order_id}
              </p>
            </div>
            <div className="lg:mb-4 lg:mt-3 my-[8px] px-4 lg:px-0 text-sm sm:text-base">
              <p className="text-center">
                Hi, your order has been confirmed and is been forwarded for
                processing.
              </p>
              <p className="text-sm sm:text-base">
                Click on the button to view your order in the order summary
                section of your cart.
              </p>
            </div>
            <p className="my-4 mt-4 text-sm sm:text-base">
              Thank you for choosing us!
            </p>
            <Link href={`/orders/${orderDetail?.id}`}>
              <button className="lg:w-full w-[198px] text-black bg-white rounded-md lg:my-4 h-[48px] text-base sm:text-lg">
                View Order
              </button>
            </Link>
          </div>
          <Link href={`/design-plan/one-off`}>
            <button className="w-full p-2 py-3 my-4 text-base text-white rounded-md bg-setapat-black sm:text-lg">
              Order another <span className="font-bold">Design</span>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
