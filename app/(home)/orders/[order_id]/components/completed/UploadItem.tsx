import {useState} from "react";
import {ShareOrder} from "@/app/(home)/orders/components/ShareOrder";
import {Image} from "antd";
import {PageSetupDetailCard} from "@/app/(home)/components/PageSetupDetailCard";
import DownloadButtton from "@/app/setapat-components/DownloadBtn";

export interface UploadProps {
    src: string;
    total: number;
    index: number;
}

export const UploadItem = (props: UploadProps) => {
    const [open, setOpen] = useState(false);

    const openModal = () => setOpen(true);
    const closeModal = () => setOpen(false);
    return (
        <>
            <div className="hidden lg:block">
                <ShareOrder open={open} closeModal={closeModal} />
            </div>
            <div className="w-full">
                <div className="h-[341px] lg:h-[408px] rounded-md lg:rounded-none card p-2 flex bg-white relative">
                    <Image
                        height={"100%"}
                        width={"100%"}
                        className="object-contain rounded-md h-[341px] sm:h-[308px]"
                        src={props.total > 0 ? props.src : "/images/image-holder.png"}
                        alt="empty-upload"
                        preview={false}
                    />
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
                        fileName={props.src}
                        url={props.src}
                        className="bg-setapat-black text-white inline-flex justify-center items-center my-4 px-2 py-1 font-normal text-sm lg:text-[20px] h-6 lg:h-[51px] w-full rounded-md">
                        Download
                    </DownloadButtton>
                    <button
                        onClick={openModal}
                        className="bg-primary text-setapat-black inline-flex justify-center items-center my-4 px-2 py-1 font-normal text-sm lg:text-[20px] h-6 sm:h-[51px] w-full rounded-md">
                        Share
                    </button>
                </div>
            </div>
        </>
    );
};