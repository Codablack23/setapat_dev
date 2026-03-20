import { OrderDetailData, ResizeExtraItem } from "@/lib/interfaces";
import OrderCountDown from "./OrderCountdown";
import { DateTime } from "luxon";
import { designPlans } from "@/app/constants/design-plans";
import { DesignPackage } from "@/app/contexts/one-off-order/interface";

interface Props {
  order: OrderDetailData;
}

interface EditDateDetailsProps {
  dateCreated: string;
  deliveryTime: number;
  order: OrderDetailData;
  editId?: string;
}

export const calculateDynamicDeliveryTime = (
  order: OrderDetailData,
  isEdit?: boolean,
  editId?: string,
  countAll?: boolean,
) => {
  let baseDeliveryTime: number;

  const packageKey = order.design_package.toLowerCase() as DesignPackage;

  if (order.quick_delivery) {
    baseDeliveryTime = 6;
  } else {
    baseDeliveryTime = designPlans[packageKey]?.deliveryTime ?? 24;
  }

  const extraPages = Math.max(0, (order.pages?.length ?? 1) - 1);
  const extraPageTime =
    extraPages * (designPlans[packageKey]?.extraPageDesignTime ?? 6);

  const resizeCount =
    order.resize_extras?.filter((extra) => {
      if (countAll) {
        return true;
      }
      if (isEdit) {
        return (
          !!extra.edit_page &&
          (editId ? extra.edit_page.order_edit?.id === editId : true)
        );
      } else {
        return !extra.edit_page;
      }
    }).length ?? 0;

  return baseDeliveryTime + extraPageTime + resizeCount;
};

export default function OrderDateDetails(props: Props) {
  const { order } = props;

  const startedDate = DateTime.fromJSDate(new Date(order?.started_at));
  const orderTimeDate = DateTime.fromJSDate(
    new Date((order?.last_edited_at ?? order?.started_at) as string),
  );
  const orderTime = orderTimeDate.toFormat("dd LLL yyyy | hh:mma");

  const deliveryTime = order.delivery_time || 24;
  const delivery_date = order.delivery_date
    ? DateTime.fromISO((order.delivery_date as string).replace(/(Z|\+00:00)$/, ""), {
        zone: "Africa/Lagos",
      })
    : orderTimeDate.plus({ hours: deliveryTime });

  const delay_date = order.delay_time
    ? DateTime.fromISO(order.delay_time.replace(/(Z|\+00:00)$/, ""), {
        zone: "Africa/Lagos",
      })
    : delivery_date;

  return (
    <>
      <div className="my-[6px] sm:mb-8">
        <header className="bg-[#333333] h-6 sm:h-11 flex items-center rounded-t-md p-2 px-4 text-white uppercase">
          <p className="text-xs lg:font-medium sm:text-base">
            Order Delivery Schedule
          </p>
        </header>
        <div className="mt-[7px] lg:mt-[15px] px-4 lg:px-0">
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs lg:font-medium sm:text-base">Delivery Time</p>
            <p className="text-[10px] leading-3 sm:text-base">
              {deliveryTime}hrs or Less
            </p>
          </div>
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs lg:font-medium sm:text-base">Order Time</p>
            <p className="text-[10px] capitalize leading-3 sm:text-base">
              {orderTime.toLowerCase()}
            </p>
          </div>
        </div>
      </div>
      <div className="sm:my-4 sm:mb-8">
        <OrderCountDown
          deliveryDate={delivery_date.toString()}
          delayDate={delay_date.toString()}
        />
      </div>
    </>
  );
}

export function EditedOrderDateDetails(props: EditDateDetailsProps) {
  const { order, dateCreated, editId } = props;

  const deliveryTime = order.delivery_time || 24;
  const deliveryDate = order.delivery_date
    ? DateTime.fromISO((order.delivery_date as string).replace(/(Z|\+00:00)$/, ""), {
        zone: "Africa/Lagos",
      })
    : DateTime.fromJSDate(new Date(dateCreated)).plus({ hours: deliveryTime });

  const delayDate = order.delay_time
    ? DateTime.fromISO(order.delay_time.replace(/(Z|\+00:00)$/, ""), {
        zone: "Africa/Lagos",
      })
    : deliveryDate;

  const orderTime = DateTime.fromJSDate(new Date(dateCreated)).toFormat(
    "dd LLL yyyy | hh:mma",
  );

  return (
    <>
      <div className="my-[6px] sm:mb-8">
        <header className="bg-[#333333] h-6 sm:h-11 flex items-center rounded-t-md p-2 px-4 text-white uppercase">
          <p className="text-xs lg:font-medium sm:text-base">
            Order Delivery Schedule
          </p>
        </header>
        <div className="mt-[7px] lg:mt-[15px] px-4 lg:px-0">
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs lg:font-medium sm:text-base">Delivery Time</p>
            <p className="text-[10px] leading-3 sm:text-base">
              {deliveryTime}hrs or Less
            </p>
          </div>
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs lg:font-medium sm:text-base">Order Time</p>
            <p className="text-[10px] capitalize leading-3 sm:text-base">
              {orderTime.toLowerCase()}
            </p>
          </div>
        </div>
      </div>
      <div className="sm:my-4 sm:mb-8">
        <OrderCountDown
          deliveryDate={deliveryDate.toString()}
          delayDate={delayDate.toString()}
        />
      </div>
    </>
  );
}
