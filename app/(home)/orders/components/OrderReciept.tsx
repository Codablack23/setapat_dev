/** @format */

import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import SetatpatLogoFull from "@/app/icons/full-logo";
import { DateTime } from "luxon";
import { useContext, useMemo, useRef, useState } from "react";
import { v4 } from "uuid";
import {
  getPagePrice,
  getPagePriceAsNumber,
} from "../../design-plan/one-off/lib/utils";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import useModal from "@/hooks/useModal";
import { ReceiptActionModal } from "@/app/setapat-components/DownloadModal";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useAlert } from "@/app/contexts/Alert";
import Spinner from "../../components/Spinner";
import FirebaseService from "@/services/Firebase";
import OrdersService from "@/services/OrdersService";
import { defaultValue } from "../../../contexts/one-off-order/context-default";
import { PageSetUp } from "@/lib/interfaces";
import {
  DiscountCard,
  QuickDelivery,
} from "../../design-plan/one-off/components/QuickDelivery";
import { generateFullUnit } from "@/utils/helpers";
import { calculateDynamicDeliveryTime } from "../[order_id]/components/OrderDateDetails";

const A4_WIDTH = 595.28; // in pt (≈ 210mm)
const A4_HEIGHT = 841.89; // in pt (≈ 297mm)
const SCALE = 2; // for high DPI canvas

interface OrderRecieptProps {
  closeModal: () => void;
}

export default function OrderReciept(props: OrderRecieptProps) {
  const { openAlert } = useAlert();
  const receiptRef = useRef<HTMLDivElement>(null);
  const [generatingReceipt, startGeneration, stopGeneration] = useModal();
  const [sharingReceipt, startSharing, stopSharing] = useModal();
  const [receiptFiles, setReceiptFiles] = useState({
    image: "",
    pdf: "",
  });
  const { order, quickDeliveryAmount, orderEditTotal, amount } =
    useContext(OrderDetailContext);
  const [shareOpen, openShare, closeShare] = useModal();
  const [downloadModalOpen, openDownloadModal, closeDownloadModal] = useModal();

  const orderTime = DateTime.fromJSDate(
    new Date((order?.last_edited_at ?? order?.started_at) as string),
  ).toFormat("dd LLL yyyy | hh:mma");

  async function generateReceiptAssets(
    callback: () => void,
    startLoading: () => void,
    stopLoading: () => void,
  ) {
    if (!order?.receipts || order?.receipts.length === 0) {
      openAlert({
        alertType: "error",
        message: "No receipt has been generated yet",
      });
      return;
    }

    const defaultReceipt = order.receipts[0];
    if (!receiptRef.current) return;

    startLoading();
    try {
      let imageUrl: string | null = null;
      let pdfUrl: string | null = null;

      const SCALE = 2;
      const A4_WIDTH_PT = 595.28;
      const A4_HEIGHT_PT = 841.89;

      const isMobile = window.innerWidth < 1024;
      const captureWidth = isMobile ? 390 : 615;

      // Render receipt into canvas with stable width
      const receiptCanvas = await html2canvas(receiptRef.current, {
        scale: SCALE,
        useCORS: true,
        backgroundColor: null,
        windowWidth: isMobile ? 390 : 1200,
        onclone: (clonedDoc) => {
          const element = clonedDoc.getElementById("receipt-content");
          if (element) {
            // 1. Set Safe Width (480px for mobile gives more breathing room than 390)
            const safeMobileWidth = 480;
            const widthToUse = isMobile ? safeMobileWidth : 615;
            element.style.width = `${widthToUse}px`;
            element.style.maxWidth = "none";
            element.style.margin = "0 auto";

            // 2. Inject CSS for Breathing Room
            // Header (Black Bar)
            const headers = element.querySelectorAll(".bg-setapat-black");
            headers.forEach((el) => {
              (el as HTMLElement).style.paddingLeft = "30px";
              (el as HTMLElement).style.paddingRight = "30px";
            });

            // Rows (Items)
            const rows = element.querySelectorAll(".border-y");
            rows.forEach((el) => {
              (el as HTMLElement).style.paddingLeft = "30px";
              (el as HTMLElement).style.paddingRight = "30px";
            });

            // Disclaimer
            const footer = element.querySelectorAll(
              ".bg-primary.rounded-b-\\[7px\\]",
            );
            footer.forEach((el) => {
              (el as HTMLElement).style.padding = "20px 30px";
            });
          }
        },
      });

      const receiptWidth = receiptCanvas.width;
      const receiptHeight = receiptCanvas.height;

      // Create A4-sized white canvas
      const A4_WIDTH_PX = A4_WIDTH_PT * SCALE;
      const A4_HEIGHT_PX = A4_HEIGHT_PT * SCALE;

      const a4Canvas = document.createElement("canvas");
      a4Canvas.width = A4_WIDTH_PX;
      a4Canvas.height = A4_HEIGHT_PX;

      const ctx = a4Canvas.getContext("2d");
      if (!ctx) throw new Error("Could not create canvas context");

      // Fill with white
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, A4_WIDTH_PX, A4_HEIGHT_PX);

      const paddingX = (isMobile ? 17 : 92) * SCALE;
      const availableWidth = A4_WIDTH_PX - 2 * paddingX;

      const scaleRatio = Math.min(
        availableWidth / receiptWidth,
        A4_HEIGHT_PX / receiptHeight,
      );
      const targetWidth = receiptWidth * scaleRatio;
      const targetHeight = receiptHeight * scaleRatio;
      const xOffset = (A4_WIDTH_PX - targetWidth) / 2;
      const yOffset = (A4_HEIGHT_PX - targetHeight) / 2;

      ctx.drawImage(
        receiptCanvas,
        0,
        0,
        receiptWidth,
        receiptHeight,
        xOffset,
        yOffset,
        targetWidth,
        targetHeight,
      );

      // ⬇️ 1. Create PNG blob for upload
      const imageBlob = await new Promise<Blob | null>((resolve) => {
        a4Canvas.toBlob((blob) => resolve(blob), "image/png");
      });
      if (!imageBlob) throw new Error("Could not create image blob");

      // ⬇️ 2. Upload full PNG
      const imageFile = new File([imageBlob], "receipt.png", { type: "image/png" });
      imageUrl = await FirebaseService.uploadFiles(imageFile);
      if (!imageUrl) throw new Error("Could not upload receipt image");

      // ⬇️ 3. Generate single-page A4 PDF
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: [A4_WIDTH_PT, A4_HEIGHT_PT],
      });

      const pageDataUrl = a4Canvas.toDataURL("image/png");
      pdf.addImage(pageDataUrl, "PNG", 0, 0, A4_WIDTH_PT, A4_HEIGHT_PT);

      const pdfBlob = pdf.output("blob");

      // ⬇️ 4. Upload PDF
      const pdfFile = new File([pdfBlob], "receipt.pdf", { type: "application/pdf" });
      pdfUrl = await FirebaseService.uploadFiles(pdfFile);
      if (!pdfUrl) throw new Error("Could not upload receipt PDF");

      // ⬇️ 5. Save URLs in DB
      const res = await OrdersService.generateReceiptFiles(
        defaultReceipt.id ?? "",
        {
          pdfUrl,
          imageUrl,
        },
      );
      if (res.status === "failed") {
        throw new Error(res.message ?? "Could not generate receipt files");
      }

      // ⬇️ 6. Save to local state
      setReceiptFiles({
        image: imageUrl,
        pdf: pdfUrl,
      });

      callback();
    } catch (error) {
      const message =
        (error as Error).message ??
        "Could not generate receipt, please try again later";
      openAlert({ alertType: "error", message });
    } finally {
      stopLoading();
    }
  }

  const handleAction = (
    callback: () => void,
    startLoading = startGeneration,
    stopLoading = stopGeneration,
  ) => {
    return async () =>
      await generateReceiptAssets(callback, startLoading, stopLoading);
  };

  const turnAroundTime = useMemo(() => {
    if (!order) return DateTime.now().toFormat("dd LLL yyyy | hh:mma");
    const date = new Date(
      order?.last_submitted_at ?? order.completed_at ?? order.started_at,
    );
    return DateTime.fromJSDate(date).toFormat("dd LLL yyyy | hh:mma");
  }, [order]);

  const discountAmount = useMemo(() => {
    if (!order?.discount) return 0;
    if (order?.discount?.type == "PERCENTAGE") {
      const totalPrice = order?.pages.reduce((total, b) => total + b.price, 0);
      totalPrice - totalPrice * (parseFloat(order.discount.amount) / 100);
    }
    return order?.used_discount.amount;
  }, [order]);

  if (!order) return null;

  const receipt = order.receipts?.[0];
  const receiptTime = DateTime.fromJSDate(
    new Date(receipt?.created_at as string),
  ).toFormat("dd LLL yyyy | hh:mma");

  return (
    <>
      <section className=""></section>
      <div className="">
        <div className="lg:px-0">
          <BackHeader2 title="ORDER RECEIPT" action={props.closeModal} />
          <div
            id="receipt-content"
            ref={receiptRef}
            className="lg:max-w-[615px] pt-[18px] lg:py-[18px] mx-auto lg:pt-[32px]"
          >
            <header className="flex justify-between mb-4">
              <p className="text-xs font-black leading-6 sm:text-base">
                Order Receipt
              </p>
              <SetatpatLogoFull
                width={128}
                height={39}
                className="hidden lg:block w-[128px] h-[39px]"
              />
              <SetatpatLogoFull className="block lg:hidden" />
            </header>
            <header className="h-6 sm:h-[45px] px-[15px] lg:px-[25px] bg-setapat-black justify-between text-white flex items-center rounded-t-[7px]">
              <p className="text-xs sm:text-lg">ONE - OFF PLAN</p>
              <p className="text-[10px] capitalize sm:text-lg leading-5">
                {receiptTime.toLowerCase()}
              </p>
            </header>
            <div className="pb-4 pt-[14px]">
              <div className="px-[15px] lg:pl-[22px] lg:pr-[25px]">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold leading-6 sm:text-lg">
                    Order Number:
                  </p>
                  <p className="leading-6 text-[10px] sm:text-lg sm:font-bold">
                    {order?.order_id}
                  </p>
                </div>
                <div className="flex items-center pb-[4px] lg:pb-6 sm:mt-5 justify-between">
                  <p className="text-xs font-bold leading-6 lg:text-lg">
                    Design Type/Package:
                  </p>
                  <p className="leading-6 text-[10px] lg:text-lg font-normal tracking-tighter lg:tracking-normal capitalize">
                    {order?.design_type} Design /
                    {order?.design_package.toLowerCase()}
                  </p>
                </div>
              </div>
              <div className="h-[1px] w-full  bg-[#E3E3E3]" />
              <div className="px-[15px] lg:pl-[22px] lg:pr-[25px]">
                <div className="flex pt-1 lg:pt-[14px] items-center justify-between">
                  <p className="text-xs sm:leading-4 sm:text-lg">
                    Delivery Time
                  </p>
                  <p className="leading-3 text-[10px]  sm:leading-4 sm:text-lg sm:tracking-normal tracking-tighter">
                    {calculateDynamicDeliveryTime(
                      order,
                      false,
                      undefined,
                      true,
                    )}
                    hrs or Less
                  </p>
                </div>

                <div className="flex items-center sm:my-1 justify-between">
                  <p className="text-xs sm:leading-4 sm:text-lg">Order Time</p>
                  <p className="leading-3 text-[10px] capitalize tracking-tighter sm:tracking-normal sm:leading-4 sm:text-lg">
                    {orderTime.toLowerCase()}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs sm:leading-4 sm:text-lg">
                    Turnaround Time
                  </p>
                  <p className="leading-3 text-[10px] capitalize tracking-tighter sm:tracking-normal sm:leading-4 sm:text-lg">
                    {turnAroundTime.toLowerCase()}
                  </p>
                </div>
              </div>
            </div>
            <div className="mb-[7px]">
              {[...order?.pages]
                .sort((pageA, pageB) => pageA.page_number - pageB.page_number)
                .map((setup, i) => {
                  const priceAsNumber = getPagePriceAsNumber(
                    setup.design_type,
                    order.design_package.toLowerCase() as DesignPlanKeys,
                  );
                  const price = priceAsNumber.toLocaleString(undefined, {
                    maximumFractionDigits: 2,
                  });
                  return (
                    <>
                      <div
                        key={v4()}
                        className="flex items-center border-y sm:border-x border-[#e3e3e3] justify-between pl-[18px] pr-[15px] lg:pl-[26px] lg:pr-[25px] sm:h-11"
                      >
                        <p className="text-xs font-medium leading-6 sm:text-lg">
                          {setup.page_number}.{setup.design_type}{" "}
                          <span className="text-[10px] px-1 sm:text-lg font-light capitalize">
                            - {order.design_package.toLowerCase()}
                          </span>
                        </p>
                        <p className="text-xs font-black leading-6 tracking-tighter sm:text-lg sm:tracking-normal">
                          ₦{price}
                        </p>
                      </div>
                      {/* Original Resizes (non-edit) */}
                      {order.resize_extras
                        .filter(
                          (extra) =>
                            extra.order_page.page_number == setup.page_number &&
                            !extra.edit_page,
                        )
                        .map((extra, index) => {
                          return (
                            <div
                              key={v4()}
                              className="flex items-center border-y sm:border-x border-[#e3e3e3] justify-between pl-[18px] pr-[15px] lg:pl-[26px] lg:pr-[25px] sm:h-11"
                            >
                              <p className="text-xs font-medium leading-6 sm:text-lg">
                                Resize {index + 1} {""}
                                <span className="text-[10px] px-1 sm:text-lg font-light capitalize">
                                  - {extra.design_type} ({extra.width}x
                                  {extra.height}
                                  {generateFullUnit(extra.unit)})
                                </span>
                              </p>
                              <p className="text-xs font-black leading-6 tracking-tighter sm:text-lg sm:tracking-normal">
                                ₦{extra.price.toLocaleString()}
                              </p>
                            </div>
                          );
                        })}
                      {order.order_edits.map((item, editIdx) => {
                        const editsPerPage = item.pages.filter(
                          (editPage) => editPage.page == setup.page_number,
                        );

                        // Count resizes for this page that occurred before this edit
                        const pageOriginalResizesCount =
                          order.resize_extras.filter(
                            (extra) =>
                              extra.order_page.page_number ==
                                setup.page_number && !extra.edit_page,
                          ).length;

                        const previousEditsResizesCount = order.order_edits
                          .slice(0, editIdx)
                          .reduce((count, prevEdit) => {
                            const prevEditResizes = order.resize_extras.filter(
                              (extra) =>
                                extra.order_page.page_number ===
                                  setup.page_number &&
                                extra.edit_page?.order_edit?.id === prevEdit.id,
                            );
                            return count + prevEditResizes.length;
                          }, 0);

                        const currentEditResizes = order.resize_extras.filter(
                          (extra) =>
                            extra.order_page.page_number ===
                              setup.page_number &&
                            extra.edit_page?.order_edit?.id === item.id,
                        );

                        const prevIndex =
                          pageOriginalResizesCount + previousEditsResizesCount;

                        return editsPerPage.map((editPage) => {
                          return (
                            <div key={v4()}>
                              <div className="flex items-center bg-primary border-y sm:border-x border-[#e3e3e3] justify-between pl-[18px] pr-[15px] lg:pl-[26px] lg:pr-[25px] sm:h-11">
                                <p className="text-xs font-medium leading-6 sm:text-lg">
                                  {setup.page_number}.{setup.design_type}(Edit{" "}
                                  {editIdx + 1}){" "}
                                  <span className="text-[10px] px-1 sm:text-lg font-light capitalize">
                                    - {order.design_package.toLowerCase()}
                                    {editPage.revisions &&
                                      ` (${editPage.revisions} Revision${editPage.revisions > 1 ? "s" : ""})`}
                                  </span>
                                </p>
                                <p className="text-xs font-black leading-6 tracking-tighter sm:text-lg sm:tracking-normal">
                                  ₦
                                  {(
                                    editPage.price * (editPage.revisions ?? 1)
                                  ).toLocaleString()}
                                </p>
                              </div>
                              {currentEditResizes.map((extra, resizeIdx) => (
                                <div
                                  key={v4()}
                                  className="flex items-center bg-primary border-y sm:border-x border-[#e3e3e3] justify-between pl-[18px] pr-[15px] lg:pl-[26px] lg:pr-[25px] sm:h-11"
                                >
                                  <p className="text-xs font-medium leading-6 sm:text-lg">
                                    Resize {prevIndex + resizeIdx + 1} {""}
                                    <span className="text-[10px] px-1 sm:text-lg font-light capitalize">
                                      - {extra.design_type} ({extra.width}x
                                      {extra.height}
                                      {generateFullUnit(extra.unit)})
                                    </span>
                                  </p>
                                  <p className="text-xs font-black leading-6 tracking-tighter sm:text-lg sm:tracking-normal">
                                    ₦{extra.price.toLocaleString()}
                                  </p>
                                </div>
                              ))}
                            </div>
                          );
                        });
                      })}
                    </>
                  );
                })}
              {order.quick_delivery && (
                <>
                  <QuickDelivery
                    type="outline"
                    quickDelivery
                    quickDeliveryAmount={quickDeliveryAmount}
                    pages={order.pages.length}
                    className={`pl-[18px] pr-[15px] lg:pl-[26px] lg:pr-[25px]`}
                  />
                </>
              )}
              {order.discount && (
                <DiscountCard
                  type="outline"
                  percentage={parseFloat(order.discount?.amount ?? "0")}
                  amount={discountAmount}
                  discountActive={!!order?.discount}
                  discountType={order?.discount?.type ?? "FLAT"}
                  className={`pl-[18px] pr-[15px] lg:pl-[26px] lg:pr-[25px]`}
                />
              )}
              {/* <div className="sm:border-x border-[#e3e3e3] h-6 sm:h-11"></div>
							<div className="border-y sm:border md:border-y-0 border-[#e3e3e3] h-6 sm:h-11"></div> */}
              <div className="bg-[#e3e3e3] sm:bg-setapat-black sm:text-white h-6 sm:h-11 flex items-center justify-between pl-[18px] pr-[15px] lg:pl-[26px] lg:pr-[25px]">
                <p className="leading-3 text-[10px] tracking-tighter sm:tracking-normal sm:text-lg">
                  TOTAL COST
                </p>
                <p className="text-xs font-black leading-6 tracking-tighter sm:tracking-normal sm:text-lg">
                  ₦
                  {(amount + orderEditTotal).toLocaleString(undefined, {
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>
            <div className="bg-primary text-black px-[15px] lg:px-[28px] lg:pb-[28px] pb-[14px] rounded-b-[7px] sm:pt-3">
              <header className="flex items-center justify-between">
                <p className="text-xs font-bold leading-6 sm:text-lg">
                  Disclaimer:
                </p>
                {/* <p className="hidden text-xs leading-6 sm:block sm:text-lg">{order?.designType} Design - <span className="capitalize">{order?.designPackage}</span></p> */}
              </header>
              <p className="text-[10px] leading-3 md:leading-2 w-[287px] lg:w-full sm:text-lg tracking-[0]">
                This is a reminder that any design order you place with us are
                subject to our terms and conditions, please do ready our terms
                and conditions for more information. If you have any questions
                or concerns about your order, please contact us immediately.
                <br />
                Thank you for choosing our design services.
              </p>
            </div>
          </div>
          <div className="lg:mt-7 mt-[7px] max-w-full lg:max-w-[635px] mx-auto lg:px-4 flex gap-[14px]">
            <button
              disabled={generatingReceipt || sharingReceipt}
              onClick={handleAction(openDownloadModal)}
              className="bg-setapat-black flex items-center justify-center text-sm sm:text-lg lg:text-xl h-6 sm:h-[51px] rounded-[7px] text-white flex-1"
            >
              {generatingReceipt ? (
                <>
                  <Spinner clasName="lg:hidden" width={18} height={18} />
                  <Spinner clasName="hidden lg:inline-block" />
                </>
              ) : (
                <span>Download</span>
              )}
            </button>
            <button
              disabled={generatingReceipt || sharingReceipt}
              onClick={handleAction(openShare, startSharing, stopSharing)}
              className="bg-primary text-sm flex items-center justify-center sm:text-lg lg:text-xl h-6 sm:h-[51px] rounded-[7px] text-setapat-black flex-1"
            >
              {sharingReceipt ? (
                <>
                  <Spinner clasName="lg:hidden" width={18} height={19} />
                  <Spinner clasName="hidden lg:inline-block" />
                </>
              ) : (
                <span>Share</span>
              )}
            </button>
          </div>
        </div>
      </div>
      <ReceiptActionModal
        open={downloadModalOpen}
        actionType="download"
        closeModal={closeDownloadModal}
        pdfUrl={receiptFiles.pdf}
        fileName={`${order.order_id}_RECEIPT`}
        imageUrl={receiptFiles.image}
      />
      <ReceiptActionModal
        open={shareOpen}
        actionType="share"
        closeModal={closeShare}
        fileName={`${order.order_id}_RECEIPT`}
        pdfUrl={receiptFiles.pdf}
        imageUrl={receiptFiles.image}
      />
    </>
  );
}
