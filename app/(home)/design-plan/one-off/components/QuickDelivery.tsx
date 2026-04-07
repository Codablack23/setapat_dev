/** @format */

import { ReactNode } from "react";

interface QuickDeliveryCostProps {
  quickDelivery: boolean;
  quickDeliveryAmount: number | string;
  pages: number;
  isQuickdeliveryFill?: boolean;
  type?: "outline" | "fill";
  className?: ReactNode;
}
interface DiscountCardProps {
  discountActive: boolean;
  amount: number | string;
  percentage?: number;
  discountType: "FLAT" | "PERCENTAGE";
  isFill?: boolean;
  type?: "outline" | "fill";
  className?: string;
}

export function QuickDeliveryCost(props: QuickDeliveryCostProps) {
  const { pages, className } = props;
  if (!props.quickDelivery) return null;
  return (
    <li
      className={`${className}flex text-sm md:text-base justify-between font-medium h-6 lg:h-[44px] items-center pl-[14px] pr-3 md:px-6 border-y md:border border-gray-200`}
    >
      <p className="font-medium text-[10px] sm:text-base">
        Quick Delivery ({pages > 1 && <span>{pages}</span>})
      </p>
      <p className="text-xs font-black sm:text-base">
        ₦{props.quickDeliveryAmount}
      </p>
    </li>
  );
}

export function QuickDelivery(props: QuickDeliveryCostProps) {
  const { className } = props;
  if (!props.quickDelivery) return null;

  const getButtonStyle = () => {
    if (props.type === "outline") return "border-b md:border border-[#dddddd]";

    return "bg-[#f0f0f0]";
  };

  const buttonStyle = getButtonStyle;
  return (
    <div className="">
      <li
        className={`flex text-sm md:text-base ${className} ${buttonStyle} ${
          props.type === "fill"
            ? "bg-[#f0f0f0] px-[10px] lg:px-[14px]"
            : "px-[10px] lg:px-[28px]"
        } justify-between px-[10px] lg:px-[14px] font-medium h-6 md:h-[44px] items-center ${
          props.type === "outline" ? "" : ""
        }  `}
      >
        <p className="text-xs font-normal lg:text-lg lg:font-medium">
          Quick Delivery ({props.pages})
        </p>
        <p className="text-xs font-black sm:text-lg">
          ₦
          {props.quickDeliveryAmount.toLocaleString(undefined, {
            maximumFractionDigits: 2,
          })}
        </p>
      </li>
    </div>
  );
}
export function DiscountCard(props: DiscountCardProps) {
  const { className } = props;
  if (!props.discountActive) return null;

  const getButtonStyle = () => {
    if (props.type === "outline") return "border-b md:border border-[#dddddd]";

    return "bg-[#f0f0f0]";
  };

  const buttonStyle = getButtonStyle;
  return (
    <div className="">
      <li
        className={`flex text-sm md:text-base ${className} ${buttonStyle} ${
          props.type === "fill"
            ? "bg-[#f0f0f0] px-[10px] lg:px-[14px]"
            : "px-[10px] lg:px-[28px]"
        } justify-between font-medium h-6 md:h-[44px] items-center ${
          props.type === "outline" ? "" : ""
        }  `}
      >
        <p className="text-xs font-normal lg:text-lg lg:font-medium">
          Discount{" "}
          {props.discountType == "PERCENTAGE" && (
            <>({props.percentage?.toLocaleString() + "%"})</>
          )}
        </p>
        <p className="text-xs font-black sm:text-lg">
          ₦
          {props.amount.toLocaleString(undefined, {
            maximumFractionDigits: 2,
          })}
        </p>
      </li>
    </div>
  );
}
