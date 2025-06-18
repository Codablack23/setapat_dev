'use client';
import { useContext } from "react";
import DesignTypeSelector from "./DesignTypeSelector";
import PageSetup from "./page-setup/PageSetup";
import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";



export default function DesignSetUp(){
    const {handleSelectDesignType} = useContext(OneOffOrderContext)
    return (
        <div>
            <DesignTypeSelector handleSelectDesignType={handleSelectDesignType}/>
            <PageSetup/>
            <p className="my-2 sm:my-4 text-xs sm:text-base font-normal">Click on <span className="font-bold">Page Setup</span> to add <span className="font-bold">more pages/design types</span> and adjust page size/unit.</p>
        </div>
    )
}