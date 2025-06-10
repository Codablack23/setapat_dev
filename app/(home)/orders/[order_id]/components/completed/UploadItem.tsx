import { useState } from "react";
import { Image } from "antd";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import DownloadButtton, { getDownloadFile } from "@/app/setapat-components/DownloadBtn";
import { ShareModal } from "@/app/setapat-components/ShareModal";
import { useAlert } from "@/app/contexts/Alert";
import Spinner from "@/app/(home)/components/Spinner";
import { shareDataNative, validateDeviceType } from "@/utils/helpers";

export interface UploadProps {
    fileName: string,
    src: string;
    total: number;
    format:string,
    index: number;
}

export const UploadItem = (props: UploadProps) => {

    const [loadingShare, setLoadingShare] = useState(false)
    const { openAlert } = useAlert()
    const [open, setOpen] = useState(false);

    const openModal = () => setOpen(true);
    const closeModal = () => setOpen(false);


    const handleNativeShare = async () => {
        setLoadingShare(true)
        try {
            // const { file } = await getDownloadFile(props.src, props.fileName)
            await shareDataNative({
                title: "Setapat",
                text: "Share your design exports",
                url: props.src,
                // files: [file]
            })
        } catch (error) {
            openAlert({
                message: (error as Error).message ?? "Sorry unable to share this export format",
                alertType: "error"
            })
        } finally {
            setLoadingShare(false)
        }
    }

    const handleShare = () => {
        const isMobile = validateDeviceType()
        if (!isMobile) {
            openModal()
            return;
        }
        handleNativeShare()
    }


    console.log({format:props.format})

    return (
        <>
            <div className="hidden lg:block">
                {/* <ShareOrder open={open} closeModal={closeModal} /> */}
            </div>
            <div className="w-full">
                <div className="h-[341px] lg:h-[408px] lg:mx-auto rounded-md lg:rounded-none card p-2 flex justify-center items-center relative">
                    {props.format !== "pdf" ?(
                        <Image
                        height={"100%"}
                        width={"100%"}
                        className="object-contain rounded-md h-[341px] sm:h-[308px]"
                        src={props.total > 0 ? props.src : "/images/image-holder.png"}
                        alt="empty-upload"
                        preview={false}
                    />
                    ):(
                        <Image
                        width={"30%"}
                        className="w-full object-contain rounded-md h-[150px]"
                        src={props.total > 0 ? props.src : "/images/image-holder.png"}
                        alt="empty-upload"
                        preview={false}
                    />
                    )}
                    <div className="bg-black card flex items-center justify-center w-6 h-[14px] sm:w-[53px] sm:h-9  text-white absolute bottom-2 rounded-[4px] sm:rounded-md left-2 text-[10px] leading-3 sm:text-lg">
                        {props.index}/{props.total}
                    </div>
                </div>
                <PageSetupDetailCard
                    width={240}
                    height={640}
                    orientation="landscape"
                    unit="mm"
                    pages={1}
                    paperType="A5"
                />
                <div className="flex items-center gap-4">
                    <DownloadButtton
                        spinnerProps={{
                            width: 36,
                            height: 36
                        }}
                        fileName={props.fileName}
                        url={props.src}
                        className="bg-setapat-black text-white lg:inline-flex hidden justify-center items-center my-4 px-2 py-1 font-normal text-sm lg:text-[20px] h-6 lg:h-[51px] w-full rounded-md">
                        Download
                    </DownloadButtton>
                    <DownloadButtton
                        spinnerProps={{
                            width: 14,
                            height: 14
                        }}
                        fileName={props.fileName}
                        url={props.src}
                        className="bg-setapat-black text-white inline-flex lg:hidden justify-center items-center my-4 px-2 py-1 font-normal text-sm lg:text-[20px] h-6 lg:h-[51px] w-full rounded-md">
                        Download
                    </DownloadButtton>
                    <button
                        // disabled={loadingShare}
                        onClick={openModal}
                        className="bg-primary text-setapat-black hidden lg:inline-flex justify-center items-center my-4 px-2 py-1 font-normal text-sm lg:text-[20px] h-6 lg:h-[51px] w-full rounded-md">
                        {loadingShare
                            ? <Spinner width={36} height={36} />
                            : (<span>Share</span>)
                        }
                    </button>
                    <button
                        disabled={loadingShare}
                        onClick={handleShare}
                        className="bg-primary text-setapat-black inline-flex lg:hidden justify-center items-center my-4 px-2 py-1 font-normal text-sm lg:text-[20px] h-6 lg:h-[51px] w-full rounded-md">
                        {loadingShare
                            ? <Spinner width={14} height={14} />
                            : (<span>Share</span>)
                        }
                    </button>
                </div>
            </div>
            <ShareModal
                open={open}
                closeModal={closeModal}
                url={props.src}
            />
        </>
    );
};