/** @format */

import { useState } from "react";
import { Image } from "antd";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import DownloadButtton, {
  getDownloadFile,
} from "@/app/setapat-components/DownloadBtn";
import { ShareModal } from "@/app/setapat-components/ShareModal";
import { useAlert } from "@/app/contexts/Alert";
import Spinner from "@/app/(home)/components/Spinner";
import { shareDataNative, validateDeviceType } from "@/utils/helpers";
import { DownloadModal } from "@/app/setapat-components/DownloadModal";
import {
  DesignPage,
  Orientation,
  PageSetUp,
  UnitsType,
} from "@/lib/interfaces";
import { MoreModal } from "@/app/setapat-components/MoreModal";
import DocumentIcon from "@/app/icons/document";

export interface UploadProps {
  fileName: string;
  src: string;
  pageSetup: DesignPage;
  total: number;
  format: string;
  index: number;
  uploads: string[];
}

export const UploadItem = (props: UploadProps) => {
  const [loadingShare, setLoadingShare] = useState(false);
  const { openAlert } = useAlert();
  const [open, setOpen] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);

  const openModal = () => setOpen(true);
  const closeModal = () => setOpen(false);

  const handleNativeShare = async () => {
    setLoadingShare(true);
    try {
      // const { file } = await getDownloadFile(props.src, props.fileName)
      await shareDataNative({
        title: "Setapat",
        text: "Share your design exports",
        url: props.src,
        // files: [file]
      });
    } catch (error) {
      openAlert({
        message:
          (error as Error).message ??
          "Sorry unable to share this export format",
        alertType: "error",
      });
    } finally {
      setLoadingShare(false);
    }
  };

  const handleShare = () => {
    const isMobile = validateDeviceType();
    if (!isMobile) {
      openModal();
      return;
    }
    handleNativeShare();
  };


  return (
    <>
      <MoreModal
        shareShown={false}
        isOpen={downloadOpen}
        downloadType="both"
        closeModal={() => setDownloadOpen(false)}
        url={props.src}
        downloads={props.uploads}
      />
      <div className="hidden lg:block">
        {/* <ShareOrder open={open} closeModal={closeModal} /> */}
      </div>
      <div className="w-full">
        <div className="relative w-full card">
          <div className="h-[341px] w-full lg:h-[438px] lg:max-w-[408px] lg:mx-auto rounded-md lg:rounded-none px-2 py-1 flex justify-center items-center ">
            {props.format?.toLowerCase() != "pdf" ? (
              <Image
                height={"100%"}
                width={"100%"}
                className="object-contain rounded-md h-[341px] md:h-full"
                src={props.total > 0 ? props.src : "/images/image-holder.png"}
                alt="empty-upload"
                preview={false}
              />
            ) : (
              <>
                <DocumentIcon height={200} width={200} />
              </>
            )}
            <div className="bg-setapat-black card flex items-center justify-center w-[28px] h-[15px] lg:w-[53px] lg:h-9  text-white absolute bottom-3 rounded-[4px] sm:rounded-md left-2 text-[10px] leading-3 sm:text-lg">
              {props.index}/{props.total}
            </div>
          </div>
        </div>
        <PageSetupDetailCard
          width={props.pageSetup?.width}
          height={props.pageSetup?.height}
          orientation={props.pageSetup?.orientation as Orientation}
          unit={props.pageSetup?.unit as UnitsType}
          pages={props.pageSetup?.page_number}
          paperType={props.pageSetup?.paper_type}
        />
        <div className="flex items-center gap-4">
          <button
            onClick={() => setDownloadOpen(true)}
            className="bg-setapat-black text-white lg:inline-flex hidden justify-center items-center my-4 px-2 font-normal text-sm lg:text-[20px] h-6 lg:h-[48px] w-full rounded-md"
          >
            Download
          </button>
          <button
            onClick={() => setDownloadOpen(true)}
            className="inline-flex items-center justify-center w-full h-6 px-2 my-4 text-sm font-normal text-white rounded-md bg-setapat-black lg:hidden"
          >
            Download
          </button>
          <button
            // disabled={loadingShare}
            onClick={openModal}
            className="bg-primary text-setapat-black hidden lg:inline-flex justify-center items-center my-4 px-2 py-1 font-normal text-sm lg:text-[20px] h-6 lg:h-[48px] w-full rounded-md"
          >
            {loadingShare ? (
              <Spinner width={36} height={36} />
            ) : (
              <span>Share</span>
            )}
          </button>
          <button
            disabled={loadingShare}
            onClick={handleShare}
            className="bg-primary text-setapat-black inline-flex lg:hidden justify-center items-center my-4 px-2 py-1 font-normal text-sm lg:text-[20px] h-6 lg:h-[51px] w-full rounded-md"
          >
            {loadingShare ? (
              <Spinner width={14} height={14} />
            ) : (
              <span>Share</span>
            )}
          </button>
        </div>
      </div>
      <ShareModal open={open} closeModal={closeModal} url={props.src} />
      {/* <DownloadModal
				fileName={props.fileName}
				open={downloadOpen}
				closeModal={() => setDownloadOpen(false)}
				url={props.src}
			/> */}
    </>
  );
};
