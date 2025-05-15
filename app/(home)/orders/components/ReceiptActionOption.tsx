import {MouseEventHandler, ReactNode, useState} from "react";
import ImageHolder from "@/app/icons/image-holder";
import Spinner from "@/app/(home)/components/Spinner";
import GoogleDriveIcon from "@/app/icons/googledrive";
import DropBoxIcon from "@/app/icons/dropbox";

type RoundedOption = "top" | "bottom";
interface DownloadRecieptOptionProps {
    title: string;
    option: string;
    Icon: ReactNode;
    rounded?: RoundedOption;
    loading?: boolean;
    galleryAction: () => void;
}

export function DownloadRecieptOption(props: DownloadRecieptOptionProps) {
    const [actionsOpened, setActionsOpened] = useState(false);

    const openActions = () => setActionsOpened(true);
    const closeActions: MouseEventHandler = (e) => {
        if (e.currentTarget == e.target) {
            setActionsOpened(false);
        }
    };

    const { Icon, title, option, galleryAction, rounded } = props;
    const getRoundedClass = (rounded?: RoundedOption) => {
        if (rounded == "top") return "rounded-t-[7px]";
        if (rounded == "bottom") return "rounded-b-[7px]";
        return "";
    };
    return (
        <>
            <div
                style={{ transition: "all ease 0.4s" }}
                className={`z-[1006] cursor-pointer ${
                    actionsOpened ? "-translate-y-[0%]" : "translate-y-[100%]"
                } absolute left-0 bottom-0 w-full sm:pb-10`}>
                <div className="min-h-[179px] sm:min-h-[279px] px-4 bg-[#f0f0f0] max-w-[535px] mx-auto pt-[20px] sm:pt-[35px]">
                    <div className="h-[34px] flex items-center">
                        <p className="text-sm sm:text-lg text-[#A8A8A8] tracking-[0px]">
                            {title}
                        </p>
                    </div>
                    <div
                        onClick={async (e) => {
                            await galleryAction();
                            closeActions(e);
                        }}
                        className="h-[34px] sm:h-12 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center rounded-t-[7px]">
                        <ImageHolder height={24} width={24} />
                        <p className="text-xs tracking-tight sm:text-xl">To Gallery</p>
                        {props.loading && (
                            <label className="ml-auto">
                                <Spinner />
                            </label>
                        )}
                    </div>
                    <div className="h-[34px] sm:h-12 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center my-[1px] sm:my-[7px]">
                        <GoogleDriveIcon height={24} width={24} />
                        <p className="text-xs tracking-tight sm:text-xl">To Google Drive</p>
                    </div>
                    <div className="h-[34px] sm:h-12 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center rounded-b-[7px]">
                        <DropBoxIcon height={24} width={24} />
                        <p className="text-xs tracking-tight sm:text-xl">To Dropbox</p>
                    </div>
                </div>
            </div>
            <div
                onClick={openActions}
                className={`cursor-pointer h-[34px] sm:h-12 mb-[1px] sm:mb-[7px] mx-4 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center ${getRoundedClass(
                    rounded,
                )} `}>
                {Icon}
                <p className="text-xs tracking-tight sm:text-xl">{option}</p>
            </div>
            {actionsOpened && (
                <div
                    onClick={closeActions}
                    className="fixed bg-[rgba(0,0,0,0.1)] bottom-[0] z-[1004] left-0 w-full h-screen"></div>
            )}
        </>
    );
}
export function ShareRecieptOption(props: DownloadRecieptOptionProps) {
    const [actionsOpened, setActionsOpened] = useState(false);

    const openActions = () => setActionsOpened(true);
    const closeActions: MouseEventHandler = (e) => {
        if (e.currentTarget == e.target) {
            setActionsOpened(false);
        }
    };

    const { Icon, title, option, galleryAction, rounded } = props;
    const getRoundedClass = (rounded?: RoundedOption) => {
        if (rounded == "top") return "rounded-t-[7px]";
        if (rounded == "bottom") return "rounded-b-[7px]";
        return "";
    };
    return (
        <>
            {/*<div*/}
            {/*    style={{ transition: "all ease 0.4s" }}*/}
            {/*    className={`z-[1006] cursor-pointer ${*/}
            {/*        actionsOpened ? "-translate-y-[0%]" : "translate-y-[100%]"*/}
            {/*    } absolute left-0 bottom-0 w-full sm:pb-10`}>*/}
            {/*    <div className="min-h-[179px] sm:min-h-[279px] px-4 bg-[#f0f0f0] max-w-[535px] mx-auto pt-[20px] sm:pt-[35px]">*/}
            {/*        <div className="h-[34px] flex items-center">*/}
            {/*            <p className="text-sm sm:text-lg text-[#A8A8A8] tracking-[0px]">*/}
            {/*                {title}*/}
            {/*            </p>*/}
            {/*        </div>*/}
            {/*        <div*/}
            {/*            onClick={async (e) => {*/}
            {/*                await galleryAction();*/}
            {/*                closeActions(e);*/}
            {/*            }}*/}
            {/*            className="h-[34px] sm:h-12 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center rounded-t-[7px]">*/}
            {/*            <ImageHolder height={24} width={24} />*/}
            {/*            <p className="text-xs tracking-tight sm:text-xl">To Me</p>*/}
            {/*            {props.loading && (*/}
            {/*                <label className="ml-auto">*/}
            {/*                    <Spinner />*/}
            {/*                </label>*/}
            {/*            )}*/}
            {/*        </div>*/}
            {/*        <div className="h-[34px] sm:h-12 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center my-[1px] sm:my-[7px]">*/}
            {/*            <GoogleDriveIcon height={24} width={24} />*/}
            {/*            <p className="text-xs tracking-tight sm:text-xl">To Google Drive</p>*/}
            {/*        </div>*/}
            {/*        <div className="h-[34px] sm:h-12 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center rounded-b-[7px]">*/}
            {/*            <DropBoxIcon height={24} width={24} />*/}
            {/*            <p className="text-xs tracking-tight sm:text-xl">To Dropbox</p>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</div>*/}
            <div
                onClick={openActions}
                className={`cursor-pointer h-[34px] sm:h-12 mb-[1px] sm:mb-[7px] mx-4 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center ${getRoundedClass(
                    rounded,
                )} `}>
                {Icon}
                <p className="text-xs tracking-tight sm:text-xl">{option}</p>
            </div>
            {/*{actionsOpened && (*/}
            {/*    <div*/}
            {/*        onClick={closeActions}*/}
            {/*        className="fixed bg-[rgba(0,0,0,0.1)] bottom-[0] z-[1004] left-0 w-full h-screen"></div>*/}
            {/*)}*/}
        </>
    );
}