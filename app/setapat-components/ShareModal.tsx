/** @format */

import { WhatsAppIcon } from "@/app/icons/WhatsAppfill";
import { FaceBookIconFill } from "@/app/icons/facebookfill";
import { TwitterFillIcon } from "@/app/icons/twitterfill";
import { EmailIcon } from "@/app/icons/email";
import { CopyLinkIcon } from "@/app/icons/link";
import { ButtonHTMLAttributes, MouseEventHandler, ReactNode, useRef, useState } from "react";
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
    icons: {
        sm: ReactNode,
        lg: ReactNode,
    }
}

function LinkedOption(props: linkOptionsProps) {
    const { title, disabled, rounded, icons, className, ...btnProps } = props;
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
                    <div className="lg:hidden">
                        {icons.sm}
                    </div>
                    <div className="hidden lg:inline-block">
                        {icons.lg}
                    </div>
                    <p className="text-xs lg:text-lg">{title}</p>
                </div>
            </button>
        </>
    );
}

export function ShareModal(props: shareOrderProps) {


    const { openAlert } = useAlert()
    const [copyLinkText, setCopyLinkText] = useState("Copy Link")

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

    const stopClickPropagation:MouseEventHandler<HTMLElement> = (e)=>{
        e.stopPropagation()
    }

    return (
        <>
           {props.open && ( <div onClick={props.closeModal} className="fixed cursor-pointer top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.2)] z-[100000]" />)}
            <div
               onClick={props.closeModal}
                className={`${props.open ? "-translate-y-[-0%]" : "-translate-y-[-100%]"
                    } text-[#333333] main-transition fixed lg:flex justify-center  lg:h-full lg:items-center bottom-0 left-0 w-full z-[100001]`}>
                <div className="bg-[#F0F0F0] flex-1 lg:max-w-[616px] p-4 py-6 mt-5">
                    <p className="text-[#A8A8A8] text-sm px-[14px] sm:text-lg">Share</p>
                    <div className="my-2">
                        <FacebookShareButton 
                         onClick={stopClickPropagation}
                         className={"block w-full"} url={props.url}>
                            <LinkedOption
                                rounded="top"
                                title={"Facebook"}
                                icons={{
                                    sm: <FaceBookIconFill height={20} width={20} />,
                                    lg: <FaceBookIconFill />,
                                }}
                            />
                        </FacebookShareButton>
                        <WhatsappShareButton  
                        onClick={stopClickPropagation}
                        className={"block w-full"} url={props.url}>
                            <LinkedOption
                                title={"WhatsApp"}
                                icons={{
                                    sm: <WhatsAppIcon height={20} width={20} />,
                                    lg: <WhatsAppIcon />,
                                }}
                            />
                        </WhatsappShareButton>
                        <TwitterShareButton 
                        onClick={stopClickPropagation}
                        className={"block w-full"} url={props.url}>
                            <LinkedOption
                                title={"Twitter"}
                                icons={{
                                    sm: <TwitterFillIcon height={20} width={20} />,
                                    lg: <TwitterFillIcon />,
                                }}
                            />
                        </TwitterShareButton>

                        <EmailShareButton 
                        onClick={stopClickPropagation}
                        className={"block w-full"} url={props.url}>
                            <LinkedOption
                                title={"Email"}
                                icons={{
                                    sm: <EmailIcon height={20} width={20} />,
                                    lg: <EmailIcon />,
                                }}
                            />
                        </EmailShareButton>

                        <LinkedOption

                            title={copyLinkText}
                            onClick={(e) => {
                                stopClickPropagation(e)
                                copyLink(props.url)
                            }}
                            icons={{
                                sm: <CopyLinkIcon height={20} width={20} />,
                                lg: <CopyLinkIcon />,
                            }}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
