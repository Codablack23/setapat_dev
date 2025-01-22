import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import {
    PageSetupPreviewItemProps,
    PageSetupSummaryItemProps,
    PageSetupViewModalProps
} from "@/lib/interfaces";
import { useContext } from "react";
import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import { designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import { getOrderTotal, getQuickDeliveryCost } from "../../lib/utils";
import { QuickDeliveryCost } from "../QuickDelivery";


function PageSetupSummaryItem(props:PageSetupSummaryItemProps){

    const getPrice = ()=>{
        const designObjectType = designTypes.find(designType => designType.name === props.designType)
        const packagePrices = designPlans[props.designPackage as DesignPlanKeys].price
        if(designObjectType) return packagePrices[designObjectType.class]
        return packagePrices.A
    }

    return (
        <li className={`flex text-sm sm:text-base justify-between font-medium py-3 px-3 sm:px-6 ${props.border && "border-y sm:border border-gray-200"}`}>
            <div className="flex items-center text-sm sm:text-base">
                <p className="font-medium">{props.pageNumber}. {props.designType} Design</p>
                <p className="font-normal ml-1 text-sm capitalize">- {props.designPackage}</p>
            </div>
            <p className="font-bold">N{getPrice().toLocaleString(undefined,{maximumFractionDigits:4})}</p>
        </li>
    )
}

function PageSetupSummary(){
    const {newOrder,pageSetup} = useContext(OneOffOrderContext);

    const orderTotal = getOrderTotal(newOrder,pageSetup.length)
    const quickDeliveryCost = getQuickDeliveryCost(newOrder,pageSetup.length)
    return (
        <div>
            {pageSetup.map((page,pageNumber)=>{
                return <PageSetupSummaryItem border pageNumber={pageNumber + 1}  key={Math.random()} designType={page.designType} designPackage={newOrder.designPackage}/>
            })}
            <QuickDeliveryCost
                pages={pageSetup.length}
                quickDelivery={newOrder.quickDelivery}
                quickDeliveryAmount={quickDeliveryCost}
            />
             <div className="flex uppercase md:capitalize justify-between mb-2 sm:mt-8 text-[#333333] md:text-white bg-[#E3E3E3] md:bg-[#333333] text-sm sm:text-lg py-2 px-3 sm:px-6 border-2 border-gray-200">
                <p className="md:hidden">Total Cost</p>
                <p className="hidden md:block">Total</p>
                <p className="font-bold">₦{orderTotal}</p>
            </div>
        </div>
    )
}

 function PageSetupPreviewItem(props:PageSetupPreviewItemProps){
    const {newOrder} = useContext(OneOffOrderContext);
    const {pageSetup,pageNumber} = props
    return (
        <div className="pt-14 mx-auto">
            <header className="h-6 md:h-12 bg-black flex items-center px-4 rounded-t-[7px] mb-[7px] sm:mb-4 text-sm md:text-lg capitalize text-white">
                page {pageNumber}
            </header>
            <PageSetupSummaryItem pageNumber={pageNumber}  key={Math.random()} designType={pageSetup.designType} designPackage={newOrder.designPackage}/>
            <PageSetupDetailCard pages={pageNumber} {...pageSetup}/>
    </div>
    )
}

export default function PageSetupViewModal(props:PageSetupViewModalProps){
    const {pageSetup} = useContext(OneOffOrderContext)
    return (
        <div className="fixed pt-[60px] pb-12 sm:pt-[80px] overflow-auto top-0 z-[900] h-full w-full bg-white left-0">
            <div className="main-container">
                    <BackHeader2 title="Page Setup View" action={props.closeModal}/>
                    <section className="max-w-[650px] mx-auto px-2">
                        {pageSetup.map((page,pageIndex)=>(
                            <PageSetupPreviewItem key={""} pageSetup={page} pageNumber={pageIndex + 1}/>
                        ))}
                        <section className="pt-20">
                            <PageSetupSummary/>
                        </section>
                    </section>
            </div>
        </div>
    )
}