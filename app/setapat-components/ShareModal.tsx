/** @format */

import { WhatsAppIcon } from "@/app/icons/WhatsAppfill";
import { FaceBookIconFill } from "@/app/icons/facebookfill";
import { TwitterFillIcon } from "@/app/icons/twitterfill";
import { EmailIcon } from "@/app/icons/email";
import { CopyLinkIcon } from "@/app/icons/link";
import { ButtonHTMLAttributes, ReactNode, useRef, useState } from "react";
import { EmailShareButton, FacebookShareButton, TwitterShareButton, WhatsappShareButton } from "react-share";
import { useAlert } from "../contexts/Alert";

interface shareOrderProps {
    open: boolean;
    url: string;
    closeModal: () => void;
}

interface linkOptionsProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    title: string;
    disabled?: boolean;
    rounded?: "top" | "bottom" | "none";
    icon: ReactNode;
}

function LinkedOption(props: linkOptionsProps) {
    const { title, disabled, rounded, icon,className, ...btnProps } = props;
    const getRoundedCorners = () => {
        if (rounded === "bottom") return "rounded-b-lg";
        if (rounded === "top") return "rounded-t-lg";
        return "";
    };
    return (
        <>
            <button className={`${className} w-full`} {...btnProps}>
                <div
                    className={`bg-[#E3E3E3] w-full items-center ${getRoundedCorners()} ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
                        } h-[34px] lg:h-12 mb-[1px] lg:my-1 flex gap-2 text-left px-[14px] w-full`}>
                    {icon}
                    <p>{title}</p>
                </div>
            </button>
        </>
    );
}

export function ShareModal(props: shareOrderProps) {

    
    const { openAlert } = useAlert()
    const [copyLinkText,setCopyLinkText] = useState("Copy Link")

    const copyLink = async (url: string) => {
        try {
            await navigator.clipboard.writeText(url)
            setCopyLinkText("Linked Copied !")
            setTimeout(() => {
                setCopyLinkText("Copy Link")
            }, 50000);
        } catch (error) {
            openAlert({
                alertType: "error",
                message: (error as Error).message
            })
        }
    }

    return (
        <div
            className={`${props.open ? "-translate-y-[-0%]" : "-translate-y-[-100%]"
                } text-[#333333] fixed main-transition flex items-end lg:items-center sm:p-4 top-0 left-0 w-full h-full z-[2000]`}>
            <div className="bg-[#F0F0F0] 0 flex-1 relative z-[1000] max-w-full lg:max-w-lg lg:mx-auto sm:ml-14 p-4 py-6 mt-5">
                <p className="text-[#A8A8A8] text-base px-[14px] sm:text-lg">Share</p>
                <input
                    type="file"
                    className="hidden"
                    name="image-upload"
                    id="image-brief-upload"
                />
                <input
                    type="file"
                    className="hidden"
                    name="image-upload"
                    id="document-brief-upload"
                />
                <div className="my-2">
                    <FacebookShareButton className={"block w-full"} url={props.url}>
                        <LinkedOption
                            rounded="top"
                            title={"Facebook"}
                            icon={
                                <>
                                    <div className="items-center hidden lg:flex">
                                        <FaceBookIconFill />
                                    </div>
                                </>
                            }
                        />
                    </FacebookShareButton>
                    <WhatsappShareButton className={"block w-full"} url={props.url}>
                        <LinkedOption
                            title={"WhatsApp"}
                            icon={
                                <>
                                    <div className="items-center hidden lg:flex">
                                        <WhatsAppIcon />
                                    </div>
                                </>
                            }
                        />
                    </WhatsappShareButton>
                    <TwitterShareButton className={"block w-full"} url={props.url}>
                        <LinkedOption
                            title={"Twitter"}
                            icon={
                                <>
                                    <div className="items-center hidden lg:flex">
                                        <TwitterFillIcon />
                                    </div>
                                </>
                            }
                        />
                    </TwitterShareButton>

                    <EmailShareButton className={"block w-full"} url={props.url}>
                        <LinkedOption
                            title={"Email"}
                            icon={
                                <>
                                    <div className="items-center hidden lg:flex">
                                        <EmailIcon />
                                    </div>
                                </>
                            }
                        />
                    </EmailShareButton>

                    <LinkedOption
                        title={copyLinkText}
                        onClick={()=>copyLink(props.url)}
                        icon={
                            <>
                                <div className="items-center hidden lg:flex">
                                    <CopyLinkIcon />
                                </div>
                            </>
                        }
                    />
                </div>
            </div>
            <div
                onClick={props.closeModal}
                className="absolute cursor-pointer top-0 left-0 w-full h-full bg-[#00000028] z-[999]"></div>
        </div>
    );
}
