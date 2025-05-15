import {MouseEventHandler, useContext} from "react";
import {OrderDetailContext} from "@/app/contexts/OrderContext";
import useDownloadReceipt from "@/app/hooks/useDownloadReceipt";
import ImageHolder from "@/app/icons/image-holder";
import {DownloadRecieptOption, ShareRecieptOption} from "@/app/(home)/orders/components/ReceiptActionOption";

interface RecieptActionModalProps {
    open: boolean;
    closeModal: () => void;
    title: string;
    label: string;
    galleryAction: () => void;
}

export function RecieptActionModal(props: RecieptActionModalProps) {
    const { order } = useContext(OrderDetailContext);
    const { handleDownload, loading } = useDownloadReceipt({
        orderId: order?.order_id as string,
    });

    if (!order) {
        return null;
    }

    const { open, closeModal, galleryAction, title, label } = props;
    const handleCloseModal: MouseEventHandler = (e) => {
        if (e.currentTarget !== e.target) return;
        closeModal();
    };

    return (
        <>
            <div
                style={{ transition: "all ease 0.4s" }}
                className={`${
                    open ? "-translate-y-[0%]" : "translate-y-[150%]"
                } fixed z-[1001] left-0 bottom-0 w-full sm:pb-10`}>
                <div className="bg-[#f0f0f0] max-w-[535px] mx-auto min-h-[139px] sm:pt-5 sm:min-h-[224px]">
                    <div className="h-[34px] sm:h-[51px] mx-4 flex items-center">
                        <p className="text-sm sm:text-lg text-[#A8A8A8] tracking-[0px]">
                            {title}
                        </p>
                    </div>
                    <DownloadRecieptOption
                        title={`${label || "Download"} Image`}
                        Icon={<ImageHolder height={24} width={24} />}
                        option="As Image"
                        loading={loading}
                        rounded="top"
                        galleryAction={handleDownload}
                    />
                    <DownloadRecieptOption
                        title={`${label || "Download"} PDF`}
                        Icon={<ImageHolder height={24} width={24} />}
                        option="As PDF"
                        rounded="bottom"
                        galleryAction={galleryAction}
                    />
                </div>
            </div>
            {open && (
                <div
                    onClick={handleCloseModal}
                    className="fixed bg-[rgba(0,0,0,0.2)] top-0 left-0 h-full w-full z-[1000]"></div>
            )}
        </>
    );
}

export function ShareActionModal(props: RecieptActionModalProps) {
    const { order } = useContext(OrderDetailContext);
    const { handleDownload, loading } = useDownloadReceipt({
        orderId: order?.order_id as string,
    });

    if (!order) {
        return null;
    }

    const { open, closeModal, galleryAction, title, label } = props;
    const handleCloseModal: MouseEventHandler = (e) => {
        if (e.currentTarget !== e.target) return;
        closeModal();
    };

    return (
        <>
            <div
                style={{ transition: "all ease 0.4s" }}
                className={`${
                    open ? "-translate-y-[0%]" : "translate-y-[150%]"
                } fixed z-[1001] left-0 bottom-0 w-full sm:pb-10`}>
                <div className="bg-[#f0f0f0] max-w-[535px] mx-auto min-h-[139px] sm:pt-5 sm:min-h-[224px]">
                    <div className="h-[34px] sm:h-[51px] mx-4 flex items-center">
                        <p className="text-sm sm:text-lg text-[#A8A8A8] tracking-[0px]">
                            {title}
                        </p>
                    </div>
                    <ShareRecieptOption
                        title={`${label || "Download"} Image`}
                        Icon={<ImageHolder height={24} width={24} />}
                        option="As Image"
                        loading={loading}
                        rounded="top"
                        galleryAction={handleDownload}
                    />
                    <ShareRecieptOption
                        title={`${label || "Download"} PDF`}
                        Icon={<ImageHolder height={24} width={24} />}
                        option="As PDF"
                        rounded="bottom"
                        galleryAction={galleryAction}
                    />
                </div>
            </div>
            {open && (
                <div
                    onClick={handleCloseModal}
                    className="fixed bg-[rgba(0,0,0,0.2)] top-0 left-0 h-full w-full z-[1000]"></div>
            )}
        </>
    );
}