"use client";
import { useContext, useState } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import DesignAssetPicker from "./DesignAssetsPicker";
import ConfidentialButton from "./ConfidentialButton";
import { DesignReviewContinueBtn } from "./ContinueButton";
import PageSetupDetails from "./PageSetupDetails";
import DesignBriefForm from "./DesignBriefForm";
import OrderSummary from "./OrderSummary";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";


export default function ReviewDesignBrief(){
    const {setConfidential,confidential,pageSetup} = useContext(OrderDetailsContext)
    const [promptshown,setPromptShown] = useState(false)

    return(
        <div className="grid lg:grid-cols-2 gap-20 my-2 sm:my-8">
            <div>
                <DesignBriefForm readOnly/>
                    <PageSetupDetailCard {...pageSetup[0]} pages={1}
                />
                <div className="my-3">
                <DesignAssetPicker readonly/>
                </div>
            </div>
            <div className="my-2 md:my-1">
                <div className="lg:w-[85%] sm:ml-auto">
                    <OrderSummary/>
                    <ConfidentialButton
                        confidential={confidential}
                        setConfidential={setConfidential}
                        promptShown={promptshown}
                        togglePrompt={()=>setPromptShown(prev=>!prev)}
                    />
                    <DesignReviewContinueBtn/>
                </div>
            </div>
        </div>
    )
}