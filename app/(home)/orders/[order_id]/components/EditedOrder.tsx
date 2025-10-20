/** @format */

"use client";

import { DesignAssets, OrderDetailData, OrderEdit, UnitsType } from "@/lib/interfaces";
import ConfidentialButton from "./ConfidentialButton";
import OrderNumber from "./OrderNumber";
import OrderDateDetails, { EditedOrderDateDetails } from "./OrderDateDetails";
import OrderChatRoom from "./OrderChatRoom";
import { parseJSON } from "@/utils/helpers";
import CompleteOrderButton from "./CompleteOrderButton";
import ViewUploads, { UploadModal } from "./ViewUploads";
import { useContext, useState } from "react";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import ViewPageSetup from "./ViewPageSetup";
import { Data } from "../interfaces";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import { useCopyAlert } from "@/app/contexts/CopyAlert";
import BriefAttachmentItem from "@/app/(home)/design-plan/one-off/order-details/components/BriefAttachmentItem";

interface Props {
    currentEdit: OrderEdit
}

export default function EditedOrderDetails({ currentEdit }: Props) {

    const { openCopyAlert } = useCopyAlert()

    const [open, setOpen] = useState(false);
    const [promptShown, setPromptShown] = useState(false);
    const [confidentialpromptShown, setConfidentialPromptShown] = useState(false);
    const { order: orderDetail, orderEditTotal } = useContext(OrderDetailContext);
    const order = orderDetail as OrderDetailData;
    const pageSetup = order.pages[0];
    const designAssets = {
        images: order.design_assets ?? [],
        designSamples: order?.design_samples ?? [],
        preferences: order.design_preferences ?? []
    }
    const designExtras = order.resize_extras;
    async function copyOrderId() {
        await navigator.clipboard.writeText(order.order_id);
        openCopyAlert()
    }

    if (open) {
        return (
            <UploadModal
                open={open}
                designAssets={designAssets}
                onClose={() => {
                    setOpen(false);
                }}
            />
        );
    }

    return (
        <>
            <BackHeader2 title="Order Summary" />
            <div className="lg:grid lg:grid-cols-8 lg:mt-7">
                <div className="lg:col-span-4">
                    <header className="lg:my-[10px] flex items-center justify-between">
                        <div className="lg:min-w-[148px]">
                            <p className="sm:text-[#A8A8A8] lg:font-bold text-[10px] sm:text-lg capitalize pt-6 sm:pt-0">
                                {order.design_type} Design - {order.design_package.toLowerCase()}
                            </p>
                        </div>
                        {/* ====>====>====> ORDERID FOR MOBILE SCREEN ====>====>====> */}
                        <div className="md:hidden">
                            <OrderNumber order={order} copyId={copyOrderId} />
                        </div>
                    </header>

                    <div className="mt-4 rounded-md ">
                        <div className="sm:border bg-[#F0F0F0] px-4 py-6 rounded-md">
                            <p
                                className="text-xs whitespace-pre-wrap leading-[18px] sm:text-base"
                                style={{ wordBreak: "break-all" }}>
                                {order.design_brief}
                            </p>
                            {order.brief_attachments.map((item, index) => {
                                return <BriefAttachmentItem key={item.id} item={item} id={index} hideClose />
                            })}
                        </div>
                        <PageSetupDetailCard
                            width={pageSetup.width.toString()}
                            height={pageSetup.height.toString()}
                            paperType={pageSetup.paper_type}
                            orientation={pageSetup.height > pageSetup.width?"portrait":"landscape"}
                            unit={pageSetup.unit as UnitsType}
                            pages={pageSetup.page_number}
                        />
                    </div>

                    <div className="mt-[7px] lg:mt-[14px]">
                        <ViewPageSetup />
                        <ViewUploads
                            openModal={() => setOpen(true)}
                            designAssets={designAssets}
                        />
                    </div>
                    <div className="mt-[7px] sm:mt-4 sm:my-4 px-[14px] bg-[#E3E3E3] h-6 sm:h-11 flex items-center justify-between">
                        <p className="uppercase font-normal text-[10px] lg:text-lg text-[#333333]">
                            total Cost
                        </p>
                        <p className="text-xs font-bold uppercase sm:text-lg">
                            ₦{(order.amount + orderEditTotal).toLocaleString()}
                        </p>
                    </div>
                </div>

                <div></div>

                <div className="col-span-3">
                    <div className="md:hidden">
                        {order.confidential && (
                            <ConfidentialButton
                                confidential={order.confidential}
                                promptShown={confidentialpromptShown}
                                togglePrompt={() => setConfidentialPromptShown((prev) => !prev)}
                            />
                        )}
                    </div>
                    {/* ====>====>====> VIEW ORDER FOR LARGE SCREEN ====>====>====> */}
                    <div className="hidden md:block">
                        <OrderNumber order={order} copyId={copyOrderId} />
                    </div>
                    <div className="h-[1px] sm:hidden bg-[#A8A8A8] my-2"></div>
                    <EditedOrderDateDetails
                        deliveryTime={parseInt(currentEdit.deliveryTime)}
                        dateCreated={currentEdit.createdAt}
                    />
                    <div className="hidden md:block">
                        {order.confidential && (
                            <ConfidentialButton
                                confidential={order.confidential}
                                promptShown={confidentialpromptShown}
                                togglePrompt={() => setConfidentialPromptShown((prev) => !prev)}
                            />
                        )}
                    </div>
                    <OrderChatRoom />
                    <CompleteOrderButton
                        promptShown={promptShown}
                        togglePrompt={() => setPromptShown((prev) => !prev)}
                    />
                </div>
            </div>
        </>
    );
}
