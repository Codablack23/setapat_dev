import { DownloadContext } from "@/app/contexts/DownloadsContext";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import DownloadIcon from "@/app/icons/download";
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";
import DownloadButtton from "@/app/setapat-components/DownloadBtn";
import { useContext } from "react";
import { Image } from "antd";
import useModal from "@/hooks/useModal";
import BackIcon from "@/app/icons/backarrow";
import { MoreModal } from "@/app/setapat-components/MoreModal";
import { FileInfo } from "@/lib/interfaces";



export interface ImageHolderProps {
    fileInfo: FileInfo;
    attachments?:FileInfo[],
    hasNext?:boolean,
    hasPrev?:boolean,
    next: () => void,
    prev: () => void,
}

interface FullScreenImageHolderProps {
    isOpen?: boolean,
    fileInfo: FileInfo,
    closeFullScreen: () => void,
    attachments?:FileInfo[],
    hasNext?:boolean,
    hasPrev?:boolean,
    next: () => void,
    prev: () => void,
}

function FullScreenDesktop({ fileInfo, closeFullScreen }: FullScreenImageHolderProps){
    return (
        <div
            onClick={closeFullScreen}
            className="hidden lg:block">
            <div className="">
                <div className="">
                    <div className="">
                        <button className="">
                            <ArrowLeftIcon />
                        </button>
                        <Image
                            src={fileInfo.url}
                            className=""
                            preview={false}
                            alt={fileInfo.url}
                        />
                        <button className="">
                            <DownloadButtton fileName={fileInfo.name} url={fileInfo.url}>
                                <DownloadIcon height={24} width={24} />
                            </DownloadButtton>
                        </button>
                    </div>
                    <button className="">
                        <ArrowLeftIcon/>
                    </button>
                    <button >
                        <ArrowRightIcon/>
                    </button>
                </div>
            </div>
        </div>
    )
}

function FullScreenMobile({ fileInfo, closeFullScreen,attachments }: FullScreenImageHolderProps){
    const [moreOpen,openMore,closeMore] =  useModal()
    return (
        <>
        <div className="fixed left-0 flex flex-col w-full h-full bg-white pb-[51px] z-[100] px-4 top-0 pt-[74px] lg:hidden">
            <header className="flex items-center h-12">
                 <button onClick={closeFullScreen} className="flex items-center justify-center w-12 h-12">
                    <BackIcon />
                 </button>
                <p className="text-sm">Back</p>
                <button onClick={openMore} className="ml-auto">
                    <ThreeDotsHorizontalIcon
                     className="rotate-90"
                     height={16}
                     width={14}
                    />
                </button>
            </header>
            <div className="flex items-center justify-center flex-1">
                 <Image
                    src={fileInfo.url}
                    className="w-full max-h-[70vh] object-contain rounded-lg"
                    preview={false}
                    alt={fileInfo.url}
                />
            </div>
        </div>
        <MoreModal 
            isOpen={moreOpen}
            closeModal={closeMore} 
            url={fileInfo.url}
            downloadType="all"
            downloads={attachments?.map(item=>item.url)}
            />
        </>
    )
}

function FullScreenImageHolder({isOpen,...props}: FullScreenImageHolderProps) {
    if (!isOpen) return null;
    return (
        <>
            <FullScreenDesktop {...props}/>
            <FullScreenMobile {...props}/>
        </>
    )
}

export function ImageHolder({ fileInfo,attachments }: ImageHolderProps) {
    const [fullscreenOpen, openFullscreenImage,closeFullscreenImage] = useModal(false);
    const { downloadedFiles } = useContext(DownloadContext);

    if (!downloadedFiles.includes(fileInfo.url)) {
        return (
            <div className="h-[80px] text-center w-[80px] relative">
                <div className="absolute w-full h-full flex items-center justify-center z-[10] rounded-md bg-[rgba(0,0,0,0.3)] backdrop-blur-[2px]">
                    <DownloadButtton fileName={fileInfo.name} url={fileInfo.url}>
                        <DownloadIcon height={24} width={24} fillColor="#ffffff" />
                    </DownloadButtton>
                </div>
                <Image
                    className="object-contain w-full h-[80px] rounded-md"
                    src={fileInfo.format !== "pdf" ? fileInfo.url : "/icons/document.svg"}
                    height={"80px"}
                    alt={fileInfo.name}
                />
            </div>
        );
    }
    return (
        <>
            {fullscreenOpen && (
                <FullScreenImageHolder
                    isOpen={fullscreenOpen}
                    closeFullScreen={closeFullscreenImage}
                    next={()=>{}}
                    prev={()=>{}}
                    attachments={attachments}
                    fileInfo={fileInfo}
                />
            )}
            <div
                onClick={() => {
                    if (fileInfo.format != "pdf") {
                        openFullscreenImage()
                    }
                }}
                className="h-[80px] w-[80px] flex justify-center cursor-pointer relative">
                <Image
                    className="object-contain w-full h-[80px] rounded-md"
                    src={fileInfo.format !== "pdf" ? fileInfo.url : "/icons/document.svg"}
                    height={"80px"}
                    alt={fileInfo.name}
                    preview={false}
                />
            </div>
        </>
    );
}