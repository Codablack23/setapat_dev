/** @format */

import Link from "next/link";
import { message, Image } from "antd";
import { OrderDetailData } from "@/lib/interfaces";
import DownloadIcon from "@/app/icons/download";
import ShareIcon from "@/app/icons/share";
import EditIcon from "@/app/icons/edit";
import DeleteOrderButton from "./DeleteOrderButton";
import { useCopyAlert } from "@/app/contexts/CopyAlert";
import { useAlert } from "@/app/contexts/Alert";

interface Props {
  order: OrderDetailData;
  refetchOrders: () => void;
}

export default function DraftOrder(props: Props) {
  const [messageApi, contextProvider] = message.useMessage();
  const { order } = props;
  const { openCopyAlert } = useCopyAlert();
  const { openAlert } = useAlert();

  const copyOrderID = () => {
    navigator.clipboard.writeText(order.order_id);
    messageApi.success("order number copied to your clipboard");
  };

  const copyOrderNumber = async (orderNumber: string) => {
    try {
      await navigator.clipboard.writeText(orderNumber);
      openCopyAlert();
    } catch (error) {
      openAlert({
        alertType: "error",
        message:
          (error as Error).message ??
          "An Error occured could not copy order number",
      });
    }
  };
  return (
    <div className="w-full lg:px-4 mb-2 lg:mb-6">
      {contextProvider}
      <section className="bg-[#F0F0F0] rounded-t-lg">
        <header className="flex items-center justify-center h-6 text-xs text-center text-white uppercase rounded-t bg-[#A8A8A8] md:h-11 sm:rounded-t-lg sm:text-base">
          <p>Draft</p>
        </header>
        <div className="flex p-3 gap-[14px] lg:gap-4 px-[14px] lg:px-[20px]">
          <div className="lg:placeholder flex lg:flex-[2]">
            <Link href={`/design-plan/one-off/order-details/${order.id}`}>
              <div className="relative lg:mt-[10px] p-2 border rounded-md bg-white border-[#A8A8A8] h-[166px] w-[166px] lg:w-[300px] lg:h-[300px]">
                <Image
                  className="object-contain max-w-full"
                  height={"100%"}
                  width={"100%"}
                  preview={false}
                  src="/icons/order-image-placeholder.svg"
                  alt="order-image-placeholder"
                />
                <div className="absolute  bottom-2 left-2 bg-black rounded text-white w-[28px] h-[14px] sm:w-[53px] sm:h-[36px] flex items-center justify-center">
                  <span className="text-[10px] sm:text-base">0</span>
                </div>
              </div>
            </Link>
          </div>
          <div className="flex-1 sm:flex-[3]">
            <div className="w-full lg:pt-[25px]">
              <p className="text-[#A8A8A8] font-bold text-[10px] sm:text-sm">
                Order Number
              </p>
              <div className="p-2 h-[34px] sm:h-12 mb-2 flex bg-[#E3E3E3] rounded-md items-center justify-between">
                <div>
                  <p className="text-[10px] text-[#A8A8A8] leading-4 sm:text-lg font-semibold">
                    {order.order_id}
                  </p>
                </div>
                <button
                  disabled
                  onClick={() => copyOrderNumber(order.order_id)}
                  className="ml-[23px] disabled:opacity-60 h-6 w-6"
                >
                  <Image
                    preview={false}
                    height={"100%"}
                    width={"100%"}
                    src="/icons/copy-active.png"
                    alt="copy"
                  />
                </button>
              </div>
              <p className="font-bold text-[#A8A8A8] text-[9px] leading-3 sm:text-base sm:my-4">
                Design Brief
              </p>
              <p
                className="text-[9px] leading-3 sm:text-xl"
                style={{ wordBreak: "break-word" }}
              >
                {order.design_brief
                  ? order.design_brief.slice(0, 100) + "..."
                  : ""}
              </p>
              <div className="flex items-center gap-2 my-3 sm:my-6">
                <button className="w-6 h-6 sm:h-8 sm:w-8 flex items-center justify-center mt-[3px] lg:mt-0">
                  <DownloadIcon
                    className="sm:hidden"
                    height={17}
                    width={17}
                    fillColor="#A8A8A8"
                  />
                  <DownloadIcon
                    className="hidden sm:inline-block"
                    height={24}
                    width={24}
                    fillColor="#A8A8A8"
                  />
                </button>
                <button className="w-6 h-6 sm:h-8 sm:w-8">
                  <ShareIcon
                    className="sm:hidden"
                    height={17}
                    width={17}
                    fillColor="#A8A8A8"
                  />
                  <ShareIcon
                    className="hidden sm:inline-block"
                    height={24}
                    width={24}
                    fillColor="#A8A8A8"
                  />
                </button>
                <button className="w-6 h-6 sm:h-8 sm:w-8">
                  <EditIcon
                    className="sm:hidden"
                    height={17}
                    width={17}
                    fillColor="#A8A8A8"
                  />
                  <EditIcon
                    className="hidden sm:inline-block"
                    height={24}
                    width={24}
                    fillColor="#A8A8A8"
                  />
                </button>
                <DeleteOrderButton
                  order={order}
                  fetchOrders={props.refetchOrders}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
