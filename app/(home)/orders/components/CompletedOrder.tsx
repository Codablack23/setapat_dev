/** @format */

"use client";

import Link from "next/link";
import { message, Image } from "antd";
import { DesignExportFormats, OrderDetailData } from "@/lib/interfaces";
import DownloadIcon from "@/app/icons/download";
import EditIcon from "@/app/icons/edit";
import ShareIcon from "@/app/icons/share";
import { parseJSON } from "@/utils/helpers";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDownload } from "@/app/setapat-components/DownloadBtn";
import { useAlert } from "@/app/contexts/Alert";
import { useCopyAlert } from "@/app/contexts/CopyAlert";

interface Props {
  order: OrderDetailData;
}

interface DesignSubmissionsDesignObject {
  pageNumber: number;
  files: {
    [key: string]: {
      fileURL: string;
      format: string;
      name: string;
      size: number;
    };
  };
}

export default function CompletedOrder(props: Props) {
  const [messageApi, contextProvider] = message.useMessage();
  const { order } = props;
  const { openCopyAlert } = useCopyAlert();
  const { openAlert } = useAlert();

  const copyOrderID = () => {
    navigator.clipboard.writeText(order.order_id);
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

  const uploads = useMemo(() => {
    if (!order?.pages?.length) return [];

    return order.pages.flatMap((page) => {
      const pageSubmission = order.submissions?.[page.page_number.toString()];
      if (!pageSubmission) return [];

      const urls: string[] = [];

      // 🧩 Main formats
      for (const key of Object.keys(pageSubmission.formats ?? {})) {
        const format = pageSubmission.formats[key as DesignExportFormats];
        if (format?.file_url) urls.push(format.file_url);
      }

      // 📐 Resize formats
      const resizeEntries = Object.values(pageSubmission.resize ?? {});
      for (const resize of resizeEntries) {
        for (const key of Object.keys(resize.formats ?? {})) {
          const format = resize.formats[key as DesignExportFormats];
          if (format?.file_url) urls.push(format.file_url);
        }
      }

      return urls;
    });
  }, [order]);

  const keys = Object.keys(props.order);

  const { handleDownloadFile } = useDownload({
    url: "",
  });

  const downloadAll = useCallback(async () => {
    await Promise.all(
      uploads.map((url) => {
        return handleDownloadFile({ url });
      }),
    );
  }, [uploads, handleDownloadFile]);

  return (
    <div className="w-full lg:px-4 mb-6">
      {contextProvider}
      <section className="bg-[#F0F0F0]  rounded-t-lg mx-auto">
        <header className="bg-[#333333] text-white flex items-center justify-center h-6 md:h-11 rounded-t-lg text-center uppercase text-xs sm:text-base">
          <p>COMPLETED</p>
        </header>
        <div className="flex p-3 gap-[14px] lg:gap-4 px-[14px] lg:px-[20px]">
          <div className="lg:placeholder flex items-center lg:flex-[2]">
            <Link href={`/orders/${order.id}`}>
              <div
                className={`relative overflow-clip lg:mt-[10px] border rounded-md bg-white border-[#A8A8A8] h-[166px] w-[166px] lg:w-[300px] lg:h-[300px] ${uploads.length === 0 ? "p-2" : ""}`}
              >
                <Image
                  className="object-contain max-w-full"
                  height={"100%"}
                  width={"100%"}
                  preview={false}
                  src={
                    uploads.length > 0 ? uploads[0] : "/images/image-holder.png"
                  }
                  alt="order-image-placeholder"
                />
                <div className="absolute  bottom-2 left-2 bg-black rounded text-white w-[28px] h-[14px] sm:w-[53px] sm:h-[36px] flex items-center justify-center">
                  <span className="text-[10px] sm:text-base">
                    {uploads.length > 0 ? 1 : 0}/{uploads.length}
                  </span>
                </div>
              </div>
            </Link>
          </div>

          <div className="flex-1 lg:flex-[3]">
            <div className="w-full lg:pt-[25px] mb-6 lg:mb-0">
              <p className="text-[#A8A8A8] font-bold text-[10px] sm:text-base">
                Order Number
              </p>
              <div className="p-2 h-[34px] sm:h-12 mb-2 flex bg-[#E3E3E3] rounded-md items-center justify-between">
                <div>
                  <p className="text-[10px] leading-4 sm:text-lg font-semibold">
                    {order.order_id}
                  </p>
                </div>
                <button
                  onClick={() => copyOrderNumber(order.order_id)}
                  className="ml-[23px] h-6 w-6"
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
              <p className="font-bold text-[#A8A8A8] text-[9px] leading-3 sm:text-xl sm:my-4">
                Design Brief
              </p>
              <p
                className="text-[9px] leading-3 sm:text-xl"
                style={{ wordBreak: "break-word" }}
              >
                {order.design_brief.slice(0, 100)}...
              </p>
              <div className="flex items-center gap-3 lg:my-6">
                <button
                  onClick={downloadAll}
                  className="w-6 h-6 sm:h-8 sm:w-8 mt-[3px] lg:mt-0"
                >
                  <DownloadIcon className="sm:hidden" height={16} width={16} />
                  <DownloadIcon
                    className="hidden sm:inline-block"
                    height={24}
                    width={24}
                  />
                </button>
                <button className="w-6 h-6 sm:h-8 sm:w-8">
                  <ShareIcon
                    fillColor="#A8A8A8"
                    className="sm:hidden"
                    height={17}
                    width={17}
                  />
                  <ShareIcon
                    className="hidden sm:inline-block"
                    height={24}
                    fillColor="#A8A8A8"
                    width={24}
                  />
                </button>
                <Link
                  href={`/orders/${order.id}/edit`}
                  className="mt-2 lg:mt-0"
                >
                  <button className="w-6 h-6 sm:h-8 sm:w-8">
                    <EditIcon className="sm:hidden" height={17} width={17} />
                    <EditIcon
                      className="hidden sm:inline-block"
                      height={24}
                      width={24}
                    />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
