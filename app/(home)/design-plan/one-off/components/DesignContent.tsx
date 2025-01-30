"use client";
import AuthCheck from "@/app/(home)/components/AuthCheck"
import DesignSamples from "./DesignSamples"
import DesignSetUp from "./DesignSetup"
import SelectDesignPlan from "./SelectDesignPlan"
import OneOffOrderContextProvider from "@/app/contexts/one-off-order/OneOffOrderContext";


export default function DesignContent(){
    return(
        <AuthCheck redirectURL="/design-plan/one-off">
            <OneOffOrderContextProvider>
                <div className="sm:mx-auto">
                    <div className="md:flex sm:my-8">
                        <div className="flex-[4]">
                            <div className="w-full">
                                <DesignSetUp/>
                            </div>
                        </div>
                        <div className="flex-1"></div>
                        <div className="flex-[3]">
                            <div className="ml-auto">
                            <SelectDesignPlan/>
                            </div>
                        </div>
                    </div>
                    <DesignSamples/>
                </div>
        </OneOffOrderContextProvider>
    </AuthCheck>
    )
}