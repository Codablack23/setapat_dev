/** @format */

import {
    useContext,
    useMemo,
    useState,
    useEffect,
    MouseEventHandler,
} from "react";
import { Image } from "antd";
import { DownloadContext } from "@/app/contexts/DownloadsContext";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import DownloadIcon from "@/app/icons/download";
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";
import DownloadButtton from "@/app/setapat-components/DownloadBtn";
import useModal from "@/hooks/useModal";
import BackIcon from "@/app/icons/backarrow";
import { MoreModal } from "@/app/setapat-components/MoreModal";
import { FileInfo } from "@/lib/interfaces";
import Portal from "@/app/setapat-components/Portal";

export interface ImageHolderProps {
    fileInfo: FileInfo;
    attachments?: FileInfo[];
    downloadType?: "single" | "all";
    hasNext?: boolean;
    hasPrev?: boolean;
    next: () => void;
    prev: () => void;
    className?: string;
    isPdf?: boolean;
    visible?: boolean;
}

interface FullScreenImageHolderProps {
    isOpen?: boolean;
    downloadType?: "single" | "all";
    fileInfo: FileInfo;
    all?: boolean;
    closeFullScreen: () => void;
    attachments?: FileInfo[];
    hasNext?: boolean;
    hasPrev?: boolean;
    next: () => void;
    prev: () => void;
}

// Desktop Fullscreen Preview
function FullScreenDesktop({
    fileInfo,
    closeFullScreen,
    hasNext,
    hasPrev,
    next,
    prev,
}: FullScreenImageHolderProps) {
    const onClick = (clickCallback: () => void) => {
        return ((e) => {
            e.stopPropagation();
            clickCallback();
        }) as MouseEventHandler<HTMLElement>;
    };

    return (
        <Portal>
            <div
                onClick={closeFullScreen}
                className="fixed top-0 hidden w-full h-full left-0 pt-[150px] z-[10001] bg-[rgba(250,250,250,0.7)] lg:block">
                <div className="flex w-full justify-center items-center relative mx-auto max-w-[70vw] h-[70vh]">
                    <button
                        disabled={!hasPrev}
                        onClick={onClick(prev)}
                        className="absolute bg-primary h-12 w-12 rounded-full flex items-center justify-center top-[40%] -left-[60px]">
                        <ArrowLeftIcon iconColor={hasPrev ? undefined : "#a8a8a8"} />
                    </button>
                    <button
                        disabled={!hasNext}
                        onClick={onClick(next)}
                        className="absolute bg-primary h-12 w-12 rounded-full flex items-center justify-center top-[40%] -right-[60px]">
                        <ArrowRightIcon iconColor={hasNext ? undefined : "#a8a8a8"} />
                    </button>
                    <div className="flex-1">
                        <div className="flex h-[70vh] items-center justify-center w-full">
                            <Image
                                src={fileInfo.url}
                                className="object-contain max-h-[70vh]"
                                preview={false}
                                alt={fileInfo.url}
                            />
                        </div>
                        <DownloadButtton
                            className="absolute bottom-4 -right-[60px]"
                            fileName={fileInfo.name}
                            url={fileInfo.url}>
                            <DownloadIcon height={24} width={24} />
                        </DownloadButtton>
                    </div>
                </div>
            </div>
        </Portal>
    );
}

// Mobile Fullscreen Preview
function FullScreenMobile({
    fileInfo,
    closeFullScreen,
    downloadType,
    attachments,
}: FullScreenImageHolderProps) {
    const [moreOpen, openMore, closeMore] = useModal();

    return (
        <>
            <div className="fixed left-0 flex flex-col w-full h-full bg-white pb-[51px] z-[100] px-4 top-0 pt-[77px] lg:hidden">
                <header className="flex items-center h-12 gap-x-[15px]">
                    <button
                        onClick={closeFullScreen}
                        className="flex items-center justify-center w-12 h-12">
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
                downloadType={downloadType}
                downloads={attachments?.map((item) => item.url)}
            />
        </>
    );
}

// Combines both desktop and mobile fullscreen views + adds keyboard navigation
function FullScreenImageHolder({
    isOpen,
    downloadType,
    closeFullScreen,
    fileInfo,
    attachments = [],
    next,
    prev,
    hasNext,
    hasPrev,
}: FullScreenImageHolderProps) {
    // 🔐 Keyboard navigation (← → ESC)
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
            if (e.key === "Escape") closeFullScreen();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, prev, next, closeFullScreen]);

    if (!isOpen) return null;

    return (
        <>
            <FullScreenDesktop
                fileInfo={fileInfo}
                closeFullScreen={closeFullScreen}
                attachments={attachments}
                hasNext={hasNext}
                hasPrev={hasPrev}
                next={next}
                prev={prev}
            />
            <FullScreenMobile
                fileInfo={fileInfo}
                closeFullScreen={closeFullScreen}
                attachments={attachments}
                downloadType={downloadType}
                hasNext={hasNext}
                hasPrev={hasPrev}
                next={next}
                prev={prev}
            />
        </>
    );
}

// 👁️ Main Preview Holder Component
export function ImageHolder({ fileInfo, downloadType, className,isPdf, visible = false, attachments = [fileInfo] }: ImageHolderProps) {

    const [fullscreenOpen, openFullscreenImage, closeFullscreenImage] =
        useModal(false);
    const { downloadedFiles } = useContext(DownloadContext);

    const currentIndex = useMemo(
        () =>
            attachments
                ? attachments.findIndex((item) => item.url === fileInfo.url)
                : 0,
        [attachments, fileInfo.url],
    );
    const [index, setIndex] = useState(currentIndex);

    const hasNext = index < attachments.length - 1;
    const hasPrev = index > 0;

    const next = () => {
        if (hasNext) setIndex((prev) => prev + 1);
    };

    const prev = () => {
        if (hasPrev) setIndex((prev) => prev - 1);
    };

    // 🧠 Sync index with props if `fileInfo` or `attachments` change
    useEffect(() => {
        if (!fullscreenOpen) return;
        const updatedIndex = attachments.findIndex(
            (item) => item.url === fileInfo.url,
        );
        if (updatedIndex !== -1) setIndex(updatedIndex);
    }, [fullscreenOpen, fileInfo, attachments]);

    if (visible) {
        return (
            <>
                {fullscreenOpen && (
                    <FullScreenImageHolder
                        isOpen={fullscreenOpen}
                        closeFullScreen={closeFullscreenImage}
                        hasNext={hasNext}
                        hasPrev={hasPrev}
                        downloadType={downloadType}
                        next={next}
                        prev={prev}
                        attachments={attachments}
                        fileInfo={attachments[index]}
                    />
                )}
                <div
                    onClick={() => {
                        if (fileInfo.format !== "pdf") {
                            openFullscreenImage();
                        }
                    }}
                    className="h-[70px] w-[70px] flex justify-center cursor-pointer relative lg:mx-auto"
                >
                    <Image
                        className="object-contain w-full h-[60px] rounded-md "
                        src={fileInfo.format !== "pdf" ? fileInfo.url : "/icons/document.svg"}
                        height={"60px"}
                        alt={fileInfo.name}
                        preview={false}
                    />
                </div>
            </>
        )
    }

    if (!downloadedFiles.includes(fileInfo.url)) {
        return (
            <div className="h-[80px] text-center w-[80px] relative">
                <div className="absolute w-full h-full flex items-center justify-center z-[10] rounded-md bg-[rgba(0,0,0,0.3)] backdrop-blur-[2px]">
                    <DownloadButtton fileName={fileInfo.name} url={fileInfo.url}>
                        <DownloadIcon height={24} width={24} fillColor="#ffffff" />
                    </DownloadButtton>
                </div>
                <Image
                    className="object-contain w-full h-[60px] rounded-md"
                    src={fileInfo.format !== "pdf" ? fileInfo.url : "/icons/document.svg"}
                    height={"60px"}
                    alt={fileInfo.name}
                />
            </div>
        );
    }
    if (isPdf) {
        return (
            <>
                <div
                    className={`flex bg-[rgba(59,59,59,0.99)] backdrop-blur-[50px] rounded-md w-[80px] h-[80px] items-center justify-center cursor-pointer relative`}>
                    <Image
                        className={`object-contain backdrop-blur-[10px]`}
                        src={"/icons/document.svg"}
                        alt={fileInfo.name}
                    />
                </div>
            </>
        );
    }
    // download button:bg-[rgba(0,0,0,0.3)]
    if (!downloadedFiles.includes(fileInfo.downloadUrl ?? fileInfo.url)) {
        return (
            <div className="h-[80px] flex items-center justify-center text-center w-[80px] mb-4 relative">
                <div className="absolute w-full h-[80px] bg-[rgba(0,0,0,0.3)] flex items-center justify-center z-[10] rounded-md  backdrop-blur-[2px]">
                    <DownloadButtton
                        fileName={fileInfo.name}
                        url={fileInfo.downloadUrl ?? fileInfo.url}>
                        <DownloadIcon height={24} width={24} fillColor="#ffffff" />
                    </DownloadButtton>
                </div>
                <Image
                    className="object-contain w-full rounded-md"
                    src={fileInfo.format !== "pdf" ? fileInfo.url : "/icons/document.svg"}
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
                    hasNext={hasNext}
                    hasPrev={hasPrev}
                    downloadType={downloadType}
                    next={next}
                    prev={prev}
                    attachments={attachments}
                    fileInfo={attachments[index]}
                />
            )}

            <div
                onClick={() => {
                    if (fileInfo.format !== "pdf") {
                        openFullscreenImage();
                    }
                }}
                className={`flex items-center  justify-center w-[70px] mb-3 h-[70px] cursor-pointer relative ${className}`}>
                <Image
                    className={`object-contain flex items-center w-full h-full rounded-md`}
                    src={fileInfo.url}
                    alt={fileInfo.name}
                    preview={false}

                />
            </div>
        </>
    );
}