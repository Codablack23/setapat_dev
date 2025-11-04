/** @format */

import { WhatsAppIcon } from "@/app/icons/WhatsAppfill";
import { FaceBookIconFill } from "@/app/icons/facebookfill";
import { TwitterFillIcon } from "@/app/icons/twitterfill";
import { EmailIcon } from "@/app/icons/email";
import { CopyLinkIcon } from "@/app/icons/link";
import { ButtonHTMLAttributes, MouseEventHandler, ReactNode, useRef, useState } from "react";
import { EmailShareButton, FacebookShareButton, TwitterShareButton, WhatsappShareButton } from "react-share";
import { useAlert } from "../contexts/Alert";
import GalleryIcon from "../icons/gallary";
import GoogleDriveIcon from "../icons/googledrive";
import DropBoxIcon from "../icons/dropbox";
import DownloadButtton, { useDownload } from "./DownloadBtn";
import { v4 } from "uuid";
import Spinner from "../(home)/components/Spinner";
import useModal from "@/hooks/useModal";
import { ShareModal } from "./ShareModal";
import ImageHolder from "../icons/image-holder";

interface DownloadModalProps {
    open: boolean;
    downloadType?: "single"| "all" | "both";
    format?:string
    url: string;
    urlList?:string[],
    fileName?: string;
    closeModal: () => void;
}
interface ReceiptActionModalProps {
    open: boolean;
    actionType?: "download"| "share";
    imageUrl: string;
    pdfUrl: string;
    fileName?: string;
    closeModal: () => void;
}

interface linkOptionsProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    title: string;
    loading?:boolean,
    rounded?: "top" | "bottom" | "none";
    icons: {
        sm: ReactNode,
        lg: ReactNode,
    }
}

function LinkedOption(props: linkOptionsProps) {
    const { title, disabled, rounded,loading, icons, className, ...btnProps } = props;
    const getRoundedCorners = () => {
        if (rounded === "bottom") return "rounded-b-lg";
        if (rounded === "top") return "rounded-t-lg";
        return "";
    };
    return (
        <>
            <div className={`${className} w-full`}>
                <button
                   {...btnProps}
                    className={`bg-[#E3E3E3] w-full items-center ${getRoundedCorners()} ${disabled ? "cursor-not-allowed text-inactive opacity-60" : "cursor-pointer"
                        } h-[34px] lg:h-12 mb-[1px] lg:my-1 flex gap-2 text-left px-[14px] w-full`}>
                    <div className="lg:hidden">
                        {icons.sm}
                    </div>
                    <div className="hidden lg:inline-block">
                        {icons.lg}
                    </div>
                    <p className="text-xs lg:text-lg">{title}</p>
                    {loading && (
                        <span className="inline-block ml-auto">
                            <Spinner height={16} width={16} clasName="lg:hidden"/>
                            <Spinner clasName="hidden lg:inline-block"/>
                        </span>
                    )}
                </button>
            </div>
        </>
    );
}

export function DownloadModal(props: DownloadModalProps) {
  

    const {openAlert} = useAlert()

    const downloads = props.urlList ? props.urlList : [props.url]

    const {handleDownload,loading,handleDownloadFile} = useDownload({
        url:props.url,
        fileName:props.fileName,
        onSuccess() {
            props.closeModal()
        },
        onFail(error) {
            const message = (error as Error).message ?? "Unable to download this file please try again later"
            openAlert({alertType:"error",message})
        },
    })

    const handleMultipleDownload = async()=>{
        try {
            await Promise.all(downloads.map(downloadUrl=>handleDownloadFile({url:downloadUrl})))
            props.closeModal()
        } catch (error) {
            const message = (error as Error).message ?? "Unable to download this file please try again later"
            openAlert({alertType:"error",message})
        }
    }

    const onDownload = ()=>{
        if(props.downloadType == "all"){
            handleMultipleDownload()
            return;
        }
        handleDownload()
    }

    const onClick = (callBack:()=>void)=>{
        return( (e)=>{
            e.stopPropagation()
            callBack()
        }) as MouseEventHandler<HTMLElement>
    }


    return (
        <>
           {props.open && ( <div onClick={props.closeModal} className="fixed cursor-pointer top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.2)] z-[100000]" />)}
            <div
               onClick={props.closeModal}
                className={`${props.open ? "-translate-y-[-0%]" : "-translate-y-[-100%]"
                    } text-[#333333] main-transition fixed lg:flex justify-center  lg:h-full lg:items-center bottom-0 left-0 w-full z-[100001]`}>
                <div className="bg-[#F0F0F0] flex-1 lg:max-w-[616px] p-4 py-6 mt-5">
                    <p className="text-[#A8A8A8] text-sm px-[14px] sm:text-lg">Download</p>
                    <div className="my-2">
                        <LinkedOption
                            rounded="top"
                            onClick={onClick(onDownload)}
                            disabled={loading}
                            loading={loading}
                            title={"To Gallery"}
                            icons={{
                                sm: <GalleryIcon height={20} width={20} />,
                                lg: <GalleryIcon />,
                            }}
                        />
                        <LinkedOption
                            rounded="top"
                            title={"To Google Drive"}
                            disabled
                            icons={{
                                sm: <GoogleDriveIcon fillColor="#a8a8a8" height={20} width={20} />,
                                lg: <GoogleDriveIcon fillColor="#a8a8a8" />,
                            }}
                        />
                        <LinkedOption
                            rounded="bottom"
                            title={"To Dropbox"}
                            disabled
                            icons={{
                                sm: <DropBoxIcon fillColor="#a8a8a8" height={20} width={20} />,
                                lg: <DropBoxIcon fillColor="#a8a8a8" />,
                            }}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
export function ReceiptActionModal({ actionType = "download", ...props }: ReceiptActionModalProps) {
  const [imageActionOpen, openImageAction, closeImageAction] = useModal();
  const [pdfActionOpen, openPdfAction, closePdfAction] = useModal();

  const onClick = (callback: () => void) => {
    return ((e) => {
      e.stopPropagation();
      callback();
    }) as MouseEventHandler<HTMLElement>;
  };

  const isShare = actionType === "share";
  const ModalComponent = isShare ? ShareModal : DownloadModal;

  const options = [
    {
      title: "Image",
      icon: <ImageHolder height={20} width={20} />,
      onClick: onClick(openImageAction),
      modalProps: {
        url: props.imageUrl,
        open: imageActionOpen,
        filename:props.fileName,
        closeModal: closeImageAction,
      },
      rounded: "top",
    },
    {
      title: "PDF",
      icon: <ImageHolder height={20} width={20} />,
      onClick: onClick(openPdfAction),
      modalProps: {
        url: props.pdfUrl,
        filename:props.fileName,
        open: pdfActionOpen,
        closeModal: closePdfAction,
      },
      rounded: "bottom",
      disabled:false,
    },
  ];


  return (
    <>
      {props.open && (
        <div
          onClick={props.closeModal}
          className="fixed cursor-pointer top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.2)] z-[100000]"
        />
      )}
      <div
        onClick={props.closeModal}
        className={`${
          props.open ? "-translate-y-[-0%]" : "-translate-y-[-100%]"
        } text-[#333333] main-transition fixed lg:flex justify-center lg:h-full lg:items-center bottom-0 left-0 w-full z-[100001]`}
      >
        <div className="bg-[#F0F0F0] flex-1 lg:max-w-[616px] p-4 py-6 mt-5">
          <p className="text-[#A8A8A8] text-sm px-[14px] sm:text-lg">
            {isShare ? "Share As" : "Download As"}
          </p>
          <div className="my-2">
            {options.map(({ title, icon, onClick, modalProps, rounded, disabled }) => (
              <LinkedOption
                key={title}
                title={title}
                icons={{ sm: icon, lg: icon }}
                onClick={onClick}
                rounded={rounded as any}
                disabled={disabled}
              />
            ))}
          </div>
        </div>
      </div>

      {options.map(({ modalProps }, idx) => (
        <ModalComponent key={idx} fileName={modalProps.filename} {...modalProps} />
      ))}
    </>
  );
}

