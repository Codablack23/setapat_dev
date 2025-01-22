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
                    <div className="md:flex gap-4 sm:my-8">
                        <div className="flex-[3]">
                            <div className="w-full md:w-[80%]">
                                <DesignSetUp/>
                            </div>
                        </div>
                        <div className="flex-[2]">
                            <div className="ml-auto md:w-[95%]">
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