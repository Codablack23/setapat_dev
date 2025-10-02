/** @format */
import Spinner from "@/app/(home)/components/Spinner";
import DocumentIcon from "@/app/icons/document";
import DropBoxIcon from "@/app/icons/dropbox";
import GalleryIcon from "@/app/icons/gallary";
import GoogleDriveIcon from "@/app/icons/googledrive";
import useModal from "@/hooks/useModal";
import { message } from "antd";
import { ButtonHTMLAttributes, ChangeEventHandler, MouseEventHandler, ReactNode } from "react";

interface PopupProps {
    open: boolean;
    closeModal: () => void;
    onSelectFile: (files: FileList) => void,

}
interface SourcePopupProps {
    open: boolean;
    closeModal: () => void;
    onSelectFile: (files: FileList) => void,

}


interface linkOptionsProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    title: string;
    loading?: boolean,
    rounded?: "top" | "bottom" | "none";
    icons: {
        sm: ReactNode,
        lg: ReactNode,
    }
}

function LinkedOption(props: linkOptionsProps) {
    const { title, disabled, rounded, loading, icons, className, ...btnProps } = props;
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
                            <Spinner height={16} width={16} clasName="lg:hidden" />
                            <Spinner clasName="hidden lg:inline-block" />
                        </span>
                    )}
                </button>
            </div>
        </>
    );
}


export function AttachmentPopup(props: PopupProps) {

    const [open, openModal, closeModal] = useModal()
    const [documentOpen, openDocumentModal, closeDocumentModal] = useModal()

    const handleClickWithoutPropagation = <T = HTMLButtonElement>(callBack: () => void) => {
        const onClick: MouseEventHandler<T> = (e) => {
            e.stopPropagation()
            callBack()
        }
        return onClick;

    }

    return (
        <>
            {props.open && (<div onClick={props.closeModal} className="fixed cursor-pointer top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.2)] z-[100000]" />)}
            <div
                onClick={props.closeModal}
                className={`${props.open ? "-translate-y-[-0%]" : "-translate-y-[-100%]"
                    } text-[#333333] main-transition fixed lg:flex justify-center  lg:h-full lg:items-center bottom-0 left-0 w-full z-[100001]`}>
                <div className="bg-[#F0F0F0] flex-1 lg:max-w-[616px] p-4 py-6 mt-5">
                    <p className="text-[#A8A8A8] text-sm px-[14px] sm:text-lg">Attachment</p>
                    <div className="my-2">
                        <LinkedOption
                            rounded="top"
                            onClick={handleClickWithoutPropagation(openModal)}
                            title={"As Photo & Video"}
                            icons={{
                                sm: <GalleryIcon height={20} width={20} />,
                                lg: <GalleryIcon />,
                            }}
                        />
                        <LinkedOption
                            onClick={handleClickWithoutPropagation(openDocumentModal)}
                            rounded="top"
                            title={"As Document"}
                            icons={{
                                sm: <DocumentIcon height={20} width={20} />,
                                lg: <DocumentIcon />,
                            }}
                        />
                    </div>
                </div>
            </div>
            <AttachmentSourcePopup onSelectFile={props.onSelectFile} open={open} closeModal={closeModal} />
            <AttachmentSourcePopup onSelectFile={props.onSelectFile} open={documentOpen} closeModal={closeDocumentModal} />
        </>
    );
}

export function AttachmentSourcePopup(props: SourcePopupProps) {


    const handleSelectFile: ChangeEventHandler<HTMLInputElement> = (e) => {

        console.log({ e })

        if (!e.target.files) {
            message.error("Please select atleast one file")
            return;
        }
        props.onSelectFile(e.target.files)
        props.closeModal()
    }

    return (
        <>
            {props.open && (<div onClick={props.closeModal} className="fixed cursor-pointer top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.2)] z-[100000]" />)}
            <div
                onClick={props.closeModal}
                className={`${props.open ? "-translate-y-[-0%]" : "-translate-y-[-100%]"
                    } text-[#333333] main-transition fixed lg:flex justify-center  lg:h-full lg:items-center bottom-0 left-0 w-full z-[100001]`}>
                <div onClick={(e) => e.stopPropagation()} className="bg-[#F0F0F0] flex-1 lg:max-w-[616px] p-4 py-6 mt-5">
                    <p className="text-[#A8A8A8] text-sm px-[14px] sm:text-lg">Attachment</p>
                    <div className="my-2">
                        <div className="relative">
                            <input
                                id="pick_from_gallery"
                                type="file"
                                onChange={handleSelectFile}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            <LinkedOption
                                rounded="top"
                                title="From Gallery"
                                icons={{
                                    sm: <GalleryIcon height={20} width={20} />,
                                    lg: <GalleryIcon />,
                                }}
                            />
                        </div>

                        <LinkedOption
                            rounded="top"
                            title={"From Google Drive"}
                            disabled
                            icons={{
                                sm: <GoogleDriveIcon fillColor="#a8a8a8" height={20} width={20} />,
                                lg: <GoogleDriveIcon fillColor="#a8a8a8" />,
                            }}
                        />
                        <LinkedOption
                            rounded="bottom"
                            title={"From Dropbox"}
                            disabled
                            icons={{
                                sm: <DropBoxIcon fillColor="#a8a8a8" height={20} width={20} />,
                                lg: <DropBoxIcon fillColor="#a8a8a8" />,
                            }}
                        />
                    </div>
                </div>

            </div>
            <input onChange={handleSelectFile} type="file" className="max-w-0" id="pick_from_gallery" />
        </>
    );
}
