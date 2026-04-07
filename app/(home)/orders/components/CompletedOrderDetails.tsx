/**
 * eslint-disable react/no-unescaped-entities
 *
 * @format
 */

"use client";
import OrdersTabHeader from "./OrdersTabHeader";
import UploadContainer from "./Uploads";
import EditIcon from "@/app/icons/edit";
import CopyIcon from "@/app/icons/copy";
import OrderReciept from "./OrderReciept";
import { useContext, useEffect, useMemo, useState } from "react";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { DateTime } from "luxon";
import RateOrderForm from "../[order_id]/components/RateOrderForm";
import { BackHeader2 } from "../../components/shared/BackHeader";
import Spinner from "../../components/Spinner";
import OrdersService from "@/services/OrdersService";
import { notification } from "antd";
import { parseJSON } from "@/utils/helpers";
import ViewPageSetup from "../[order_id]/components/ViewPageSetup";
import ViewUploads, { UploadModal } from "../[order_id]/components/ViewUploads";
import { DesignAssets, OrderDetailData } from "@/lib/interfaces";
import ConfidentialButton from "../[order_id]/components/ConfidentialButton";
import { calculateDynamicDeliveryTime } from "../[order_id]/components/OrderDateDetails";
import { useCopyAlert } from "@/app/contexts/CopyAlert";
import { useAlert } from "@/app/contexts/Alert";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CustomButton from "../../components/CustomButton";
import { useRouter } from "next/navigation";

interface ReceiptButtonProps {
  isReceiptGenerated: boolean;
  orderId: string;
  openReceiptPage: () => void;
}
function ReceiptButton(props: ReceiptButtonProps) {
  const { refetch } = useContext(OrderDetailContext);

  const [api, context] = notification.useNotification();

  const [generated, setGenerated] = useState(false);

  const [generating, setGenerating] = useState(false);

  const generateReceipt = async () => {
    setGenerating(true);
    try {
      const response = await OrdersService.generateReceipt(props.orderId);
      if (response.status !== "success") {
        api.error({
          message: "Could not generate Receipt",
          description: response.message,
        });
        return;
      }
      setGenerated(true);
      refetch();
    } finally {
      setGenerating(false);
    }
  };

  if (props.isReceiptGenerated) {
    return (
      <div className="mt-[20px] mx-auto lg:mx-0 flex items-center justify-center lg:justify-normal lg:mt-[14px] text-center">
        <button
          onClick={props.openReceiptPage}
          className="bg-primary flex items-center justify-center min-w-[156px] h-6 sm:h-[51px] sm:w-full text-sm sm:text-xl px-6 rounded-[7px] text-setapat-black"
        >
          View Reciept
        </button>
      </div>
    );
  }
  return (
    <>
      {context}
      <div className="mt-[20px] mx-auto lg:mx-0 flex items-center justify-center lg:justify-normal lg:mt-[14px] lg:mb-[37px] text-centerr">
        <button
          onClick={generateReceipt}
          disabled={generating}
          className="bg-setapat-black flex items-center justify-center min-w-[156px] disabled:opacity-60 h-6 sm:h-[51px] sm:w-full text-sm sm:text-xl px-6 rounded-[7px] text-white"
        >
          {generating ? (
            <>
              <Spinner clasName="lg:hidden" height={18} width={18} />
              <Spinner clasName="hidden lg:inline-block" />
            </>
          ) : (
            <span>Generate Receipt</span>
          )}
        </button>
      </div>
    </>
  );
}

export default function CompletedOrderDetails() {
  const pathname = usePathname();
  const { openCopyAlert } = useCopyAlert();
  const { openAlert } = useAlert();

  const router = useRouter();

  const { order, orderEditTotal, amount } = useContext(OrderDetailContext);

  const latestEdit = useMemo(() => {
    const edits = [...(order?.order_edits ?? [])];

    edits.sort((a, b) => {
      const dateA = new Date(a.created_at);
      const dateB = new Date(b.created_at);

      return dateB.getTime() - dateA.getTime();
    });

    return edits[0] ?? null;
  }, [order]);

  const [promptShown, setPromptShown] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [receiptOpen, setRecieptOpen] = useState(false);

  const turnAroundTime = useMemo(() => {
    if (!order)
      return DateTime.now()
        .toFormat("dd LLL yyyy | hh:mma")
        .replace(/AM|PM/, (m) => m.toLowerCase());
    const date = new Date(
      order?.last_submitted_at ?? order.completed_at ?? order.started_at,
    );
    return DateTime.fromJSDate(date)
      .toFormat("dd LLL yyyy | hh:mma")
      .replace(/AM|PM/, (m) => m.toLowerCase());
  }, [order]);

  if (!order) {
    return null;
  }
  const closeModal = () => {
    setRecieptOpen(false);
  };
  const openModal = () => {
    window.scrollTo(0, 0);
    setRecieptOpen(true);
  };
  const openUploadModal = () => {
    window.scrollTo(0, 0);
    setUploadOpen(true);
  };

  const getMeridian = (rawDate: string) => {
    const time = DateTime.fromISO(rawDate);
    return time.hour < 12 ? "am" : "pm";
  };

  const orderTime = DateTime.fromJSDate(
    new Date(order?.started_at as string),
  ).toFormat("dd LLL yyyy | hh:mm");
  const getReadyDate = (date: string) =>
    DateTime.fromJSDate(new Date(date)).toFormat("dd LLL yyyy | hh:mm");

  if (receiptOpen) {
    return <OrderReciept closeModal={closeModal} />;
  }
  if (uploadOpen) {
    return (
      <UploadModal
        open={uploadOpen}
        designAssets={{
          images: order.design_assets ?? [],
          preferences: order.design_preferences ?? [],
          designSamples: order.design_samples ?? [],
        }}
        onClose={() => {
          setUploadOpen(false);
        }}
      />
    );
  }

  const copyOrderNumber = async (orderNumber: string) => {
    try {
      await navigator.clipboard.writeText(orderNumber);
      openCopyAlert();
    } catch (error) {
      openAlert({
        alertType: "error",
        message:
          (error as Error).message ??
          "An Error occurred could not copy order number",
      });
    }
  };

  return (
    <>
      <BackHeader2 title="Order Summary" />
      <section className="">
        <header className="max-w-[800px] mx-auto">
          <div className="px-4">
            <OrdersTabHeader
              source="page"
              setActiveTab={(tab) => {
                router.push(`/orders?status=${tab}`);
              }}
              activeTab="history"
            />
          </div>
        </header>

        {/* ===>> ====>> MOBILE VIEW ONLY ===>> ===>> */}
        <div className="block lg:hidden">
          <header className="flex justify-between lg:hidden mt-[36px] ">
            <header className="items-center justify-between sm:flex sm:font-light lg:mb-10">
              <p className="text-[10px] lg:text-[22px] leading-3">
                {order?.design_type} Design -{" "}
                <span className="inline-block lowercase first-letter:uppercase">
                  {order?.design_package}
                </span>
              </p>
              <Link href={`${pathname}/edit`}>
                <button className="text-[10px] lg:text-base inline-flex items-center leading-6">
                  <p className="text-right lg:font-normal">Edit Order</p>
                  <EditIcon
                    className="ml-4 sm:hidden"
                    height={"18px"}
                    width={"18px"}
                  />
                  <EditIcon
                    className="hidden ml-4 sm:inline"
                    height={"24px"}
                    width={"24px"}
                  />
                </button>
              </Link>
            </header>
            <header className="items-center justify-between sm:flex">
              <p className="text-[10px] lg:text-base sm:font-bold leading-3 text-end sm:text-left">
                Order Number
              </p>
              <div className="h-[34px] sm:h-12 flex bg-[#E3E3E3] rounded-md items-center px-[7px] sm:px-4">
                <p className="text-[10px] text-black sm:text-xl leading-3">
                  {order?.order_id}
                </p>
                <button onClick={() => copyOrderNumber(order.order_id)}>
                  <CopyIcon className="ml-8" height={"24px"} width={"24px"} />
                </button>
              </div>
            </header>
          </header>

          <div className="mt-[7px] mb-[14px] block lg:hidden bg-[#F0F0F0] rounded-md p-[14px] py-[29px] sm:py-8">
            <p className="text-xs leading-[18px] whitespace-pre-wrap lg:text-lg sm:font-light">
              {order?.design_brief}
            </p>
          </div>
        </div>

        {/* ====>>  */}
        {/* className for ordersummary PLEASE DON'T DELETE lg:grid  lg:grid-cols-8 */}
        <div className=" lg:flex lg:justify-between lg:mt-[30px]">
          <div className="lg:col-span-4 lg:ml-[35px]">
            <UploadContainer openUploads={openUploadModal} />
          </div>
          <div className="lg:col-span-3 lg:mt-0 lg:w-[37%]">
            <header className="hidden justify-between lg:block">
              <header className="items-center justify-between sm:flex sm:font-light lg:mb-10">
                <p className="text-[10px] lg:text-[22px] leading-3">
                  {order?.design_type} -{" "}
                  <span className="capitalize">
                    {order?.design_package.toLowerCase()}
                  </span>
                </p>
                <Link href={`${pathname}/edit`}>
                  <button className="text-[10px] lg:text-base inline-flex items-center leading-6">
                    <p className="text-right lg:font-normal">Edit Order</p>
                    <EditIcon
                      className="ml-4 sm:hidden"
                      height={"18px"}
                      width={"18px"}
                    />
                    <EditIcon
                      className="hidden ml-4 sm:inline"
                      height={"24px"}
                      width={"24px"}
                    />
                  </button>
                </Link>
              </header>
              <header className="items-center justify-between sm:flex">
                <p className="text-[10px] lg:text-base sm:font-bold leading-3 text-end sm:text-left">
                  Order Number
                </p>
                <div className="h-[34px] sm:h-12 flex bg-[#E3E3E3] rounded-md items-center px-[7px] sm:px-4">
                  <p className="text-[10px] text-black sm:text-xl leading-3">
                    {order?.order_id}
                  </p>
                  <button onClick={() => copyOrderNumber(order.order_id)}>
                    <CopyIcon className="ml-8" height={"24px"} width={"24px"} />
                  </button>
                </div>
              </header>
            </header>
            {/* ===>>===>> MOBILE VIEW ===>>===>>  */}
            <div className="lg:hidden">
              <ViewPageSetup />
              <ViewUploads
                openModal={openUploadModal}
                designAssets={{
                  images: order.design_assets ?? [],
                  preferences: order.design_preferences ?? [],
                  designSamples: order.design_samples ?? [],
                }}
              />
              <div className="mt-[7px] sm:mt-4 lg:my-4 px-[14px] bg-[#E3E3E3] h-6 sm:h-11 flex items-center justify-between">
                <p className="uppercase font-normal text-[10px] lg:text-lg text-[#333333]">
                  total Cost
                </p>
                <p className="text-xs font-bold uppercase sm:text-lg">
                  ₦{(amount + orderEditTotal).toLocaleString()}
                </p>
              </div>

              <div className="pt-[10px]">
                <CustomButton
                  href="https://wa.me/message/L42RAH5BAFGJA1"
                  newTab={true}
                >
                  Print Here
                </CustomButton>
              </div>
              {order.confidential && (
                <>
                  <div className="border-b w-full pt-2 border-[#838383]" />
                  <ConfidentialButton
                    confidential={order.confidential}
                    promptShown={promptShown}
                    togglePrompt={() => setPromptShown((prev) => !prev)}
                  />
                  <div className="border-b w-full border-[#838383]" />
                </>
              )}
            </div>
            {/* ===>> ===>> DESKTOP VIEW ONLY ===>> ===>> */}
            <div className="mt-[7px] hidden lg:block bg-[#F0F0F0] rounded-md p-[14px] py-[29px] sm:py-8">
              <p className="text-xs leading-[18px] whitespace-pre-wrap lg:text-lg sm:font-light">
                {order?.design_brief}
              </p>
            </div>

            <div className="hidden lg:block">
              <CustomButton
                href="https://wa.me/message/L42RAH5BAFGJA1"
                newTab={true}
              >
                Print Here
              </CustomButton>
            </div>

            <div className="hidden lg:block">
              {order.confidential && (
                <ConfidentialButton
                  confidential={order.confidential}
                  promptShown={promptShown}
                  togglePrompt={() => setPromptShown((prev) => !prev)}
                />
              )}
            </div>
            {/* ===>>===>> */}
            <div className="mt-[7px] lg:mt-[14px]">
              <header className="h-6 lg:h-[44px] px-[15px] bg-black text-white flex items-center rounded-t-[7px]">
                <p className="text-xs sm:text-lg uppercase">
                  Order Delivery Schedule
                </p>
              </header>
              <header className="h-6 lg:h-11 px-[15px] bg-[#E3E3E3] lg:hidden text-setapat-black hidden items-center justify-between">
                <p className="text-[10px] leading-3 lg:text-lg font-normal">
                  TOTAL COST
                </p>
                <p className="text-xs font-black leading-3 sm:text-lg">
                  ₦
                  {(amount + orderEditTotal).toLocaleString(undefined, {
                    maximumFractionDigits: 2,
                  })}
                </p>
              </header>
              <div className="px-[14px] py-[7px]">
                <div className="flex justify-between">
                  <p className="text-xs sm:text-lg sm:font-medium">
                    Delivery Time
                  </p>
                  <p className="text-[10px] leading-3 sm:text-lg">
                    {calculateDynamicDeliveryTime(
                      order,
                      false,
                      undefined,
                      true,
                    )}
                    hrs or Less
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-xs sm:text-lg sm:font-medium">
                    Order Time
                  </p>
                  <p className="text-[10px] leading-3 sm:text-lg">
                    {getReadyDate(
                      (latestEdit?.created_at ??
                        order.last_edited_at ??
                        order?.started_at) as string,
                    )}
                    {getMeridian(
                      (latestEdit?.created_at ??
                        order.last_edited_at ??
                        order?.started_at) as string,
                    )}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-xs sm:text-lg sm:font-medium">
                    Turn Around Time
                  </p>
                  <p className="text-[10px] leading-3 sm:text-lg">
                    {turnAroundTime}
                  </p>
                </div>
              </div>
            </div>
            <ReceiptButton
              isReceiptGenerated={Boolean(
                order?.receipts?.length && order?.receipts?.length > 0,
              )}
              openReceiptPage={openModal}
              orderId={order.id}
            />
            {(order?.reviews?.length as number) === 0 && (
              <div className="lg:mt-[28px] mt-[30px]">
                <RateOrderForm />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
