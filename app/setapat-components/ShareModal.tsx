/** @format */

import { WhatsAppIcon } from "@/app/icons/WhatsAppfill";
import { FaceBookIconFill } from "@/app/icons/facebookfill";
import { TwitterFillIcon } from "@/app/icons/twitterfill";
import { EmailIcon } from "@/app/icons/email";
import { CopyLinkIcon } from "@/app/icons/link";
import { ReactNode } from "react";
import Link from "next/link";

interface shareOrderProps {
    open: boolean;
    closeModal: () => void;
}

interface linkOptionsProps {
    title: string;
    disabled?: boolean;
    rounded?: "top" | "bottom" | "none";
    icon: ReactNode;
    linkedTo: string;
}

function LinkedOption(props: linkOptionsProps) {
    const { title, disabled, rounded, icon, linkedTo } = props;
    const getRoundedCorners = () => {
        if (rounded === "bottom") return "rounded-b-lg";
        if (rounded === "top") return "rounded-t-lg";
        return "";
    };
    return (
        <>
            <Link href={linkedTo}>
                <div
                    className={`bg-[#E3E3E3] items-center ${getRoundedCorners()} ${
                        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
                    } h-[34px] lg:h-12 mb-[1px] lg:my-1 flex gap-2 text-left px-[14px] w-full`}>
                    {icon}
                    <p>{title}</p>
                </div>
            </Link>
        </>
    );
}

export function ShareModal(props: shareOrderProps) {
    return (
        <div
            className={`${
                props.open ? "-translate-y-[-0%]" : "-translate-y-[-100%]"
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
                    <LinkedOption
                        linkedTo=""
                        rounded="top"
                        title={"Facebook"}
                        icon={
                            <>
                                <div className="hidden lg:flex items-center">
                                    <FaceBookIconFill />
                                </div>
                            </>
                        }
                    />
                    <LinkedOption
                        linkedTo=""
                        title={"WhatsApp"}
                        icon={
                            <>
                                <div className="hidden lg:flex items-center">
                                    <WhatsAppIcon />
                                </div>
                            </>
                        }
                    />

                    <LinkedOption
                        linkedTo="https://twitter.com"
                        title={"Twitter"}
                        icon={
                            <>
                                <div className="hidden lg:flex items-center">
                                    <TwitterFillIcon />
                                </div>
                            </>
                        }
                    />

                    <LinkedOption
                        linkedTo=""
                        title={"Email"}
                        icon={
                            <>
                                <div className="hidden lg:flex items-center">
                                    <EmailIcon />
                                </div>
                            </>
                        }
                    />

                    <LinkedOption
                        linkedTo=""
                        title={"Copy Link"}
                        icon={
                            <>
                                <div className="hidden lg:flex items-center">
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
