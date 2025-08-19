import { MouseEventHandler } from 'react';
import DownloadIcon from "../icons/download";
import ShareIcon from "../icons/share";
import Portal from "./Portal";
import { ShareModal } from "./ShareModal";
import useModal from "@/hooks/useModal";
import { shareDataNative, validateDeviceType } from "@/utils/helpers";
import { DownloadModal } from './DownloadModal';

interface MoreModalProps {
    isOpen?: boolean,
    shareShown?: boolean,
    closeModal: () => void,
    url: string,
    downloadType?: "single" | "all" | "both",
    downloads?: string[],
}

export function MoreModal({ isOpen, shareShown = true, closeModal, url, ...otherProps }: MoreModalProps) {

    const { downloads = [url], downloadType = "single" } = otherProps

    const [shareOpen, openShareModal, closeShare] = useModal()
    const [downloadOpen, openDownloadModal, closeDownloadModal] = useModal()

    const handleOpenShare = async () => {
        const isMobile = validateDeviceType()
        if (!isMobile) {
            openShareModal()
            return;
        }
        const error = await shareDataNative({
            title: "Share Attachment",
            text: "Share your attachment to your favourite people",
            url
        })
        if (!error) {
            closeModal()
            closeShare()
        }
    }

    const onClick = (callBack: () => void) => {
        return ((e) => {
            e.stopPropagation()
            callBack()
        }) as MouseEventHandler<HTMLElement>
    }

    return (
        <Portal>

            {
                isOpen && (<div onClick={closeModal} className="fixed top-0 left-0 h-full w-full z-[10000] bg-[rgba(0,0,0,0.1)]" />)
            }
            <div
                style={{ transition: "all ease 0.4s" }}
                onClick={closeModal}
                className={`w-full fixed bottom-0 lg:flex lg:h-full justify-center items-center left-0 z-[10001]  ${isOpen ? "translate-y-[0%]" : "translate-y-[100%]"}`}>
                <div className="bg-[#F0F0F0] flex-1 max-w-[616px] pt-2 pb-9 px-4">
                    <header className="h-[34px] lg:h-[51px] flex items-center px-4">
                        <p className="text-sm lg:text-xl text-inactive">More</p>
                    </header>
                    {shareShown && (
                        <button onClick={onClick(handleOpenShare)} className="h-[34px] lg:h-[51px] bg-[#e3e3e3] rounded-t-lg w-full text-setapat-black px-4 flex items-center gap-x-2">
                            <ShareIcon className="lg:hidden" height={18} width={16} />
                            <ShareIcon className="hidden lg:inline-block" height={28} width={28} />
                            <p className="text-xs lg:text-lg">Share</p>
                        </button>
                    )}
                    {downloadType === "both"
                    ?(
                        <>
                         <button onClick={onClick(openDownloadModal)} className="h-[34px] lg:h-[51px] mt-[1px] bg-[#e3e3e3] rounded-t-lg w-full text-setapat-black px-4 flex items-center gap-x-2">
                            <DownloadIcon className="lg:hidden" height={18} width={16} />
                            <DownloadIcon className="hidden lg:inline-block" height={28} width={28} />
                            <p className="text-xs lg:text-lg">Download</p>
                        </button>
                          <button onClick={onClick(openDownloadModal)} className="h-[34px] lg:h-[51px] mt-[1px] bg-[#e3e3e3] rounded-b-lg w-full text-setapat-black px-4 flex items-center gap-x-2">
                            <DownloadIcon className="lg:hidden" height={18} width={16} />
                            <DownloadIcon className="hidden lg:inline-block" height={28} width={28} />
                            <p className="text-xs lg:text-lg">Download All ({downloads.length})</p>
                        </button>
                       
                        </>
                    )
                    :downloadType == "all"
                        ? (<button onClick={onClick(openDownloadModal)} className="h-[34px] lg:h-[51px] mt-[1px] bg-[#e3e3e3] rounded-b-lg w-full text-setapat-black px-4 flex items-center gap-x-2">
                            <DownloadIcon className="lg:hidden" height={18} width={16} />
                            <DownloadIcon className="hidden lg:inline-block" height={28} width={28} />
                            <p className="text-xs lg:text-lg">Download All ({downloads.length})</p>
                        </button>)
                        : (<button onClick={onClick(openDownloadModal)} className="h-[34px] lg:h-[51px] mt-[1px] bg-[#e3e3e3] rounded-b-lg w-full text-setapat-black px-4 flex items-center gap-x-2">
                            <DownloadIcon className="lg:hidden" height={18} width={16} />
                            <DownloadIcon className="hidden lg:inline-block" height={28} width={28} />
                            <p className="text-xs lg:text-lg">Download</p>
                        </button>)
                    }
                </div>
            </div>
            <ShareModal
                open={shareOpen}
                closeModal={closeShare}
                url={url}
            />
            <DownloadModal
                open={downloadOpen}
                closeModal={closeDownloadModal}
                url={url}
                downloadType={otherProps.downloadType}
                urlList={downloads}
            />
        </Portal>
    )
}