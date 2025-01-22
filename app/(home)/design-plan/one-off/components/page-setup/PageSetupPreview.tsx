import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import { SetapatDropDown } from "@/app/(home)/components/shared/SetapatDropDown";
import { data } from "autoprefixer";
import { WidthField, HeightField, OrientationField, PagesField } from "./components";
import { NewOrderPageSetUp } from "@/lib/interfaces";
import { useContext } from "react";
import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import CircleCloseIcon from "@/app/icons/close-circle";
import { generateFullUnit } from "@/utils/helpers";
import { designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";

interface Props{
    isOpen:boolean;
    appyChange:()=>void;
    closeModal:()=>void;
}

interface PageSetupPreviewItemProps{
    pageSetup:NewOrderPageSetUp,
    pageNumber:number,

}

interface PageSetupSummaryItemProps{
    designType:string,
    border?:true,
    designPackage:string,
    pageNumber:number,
}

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
    const getTotal = ()=> (pageSetup.reduce((total,page)=>{
            const designObjectType = designTypes.find(designType => designType.name === page.designType)
            const packagePrices = designPlans[newOrder.designPackage as DesignPlanKeys].price
            if(designObjectType) return packagePrices[designObjectType.class] + total
            return packagePrices.A + total
        },0)
    )

    return (
        <div>
            {pageSetup.map((page,pageNumber)=>{
                return <PageSetupSummaryItem border pageNumber={pageNumber + 1}  key={Math.random()} designType={page.designType} designPackage={newOrder.designPackage}/>
            })}
             <div className="flex uppercase md:capitalize justify-between mb-2 sm:mt-8 text-[#333333] md:text-white bg-[#E3E3E3] md:bg-[#333333] text-sm sm:text-lg py-2 px-3 sm:px-6 border-2 border-gray-200">
                <p className="md:hidden">Total Cost</p>
                <p className="hidden md:block">Total</p>
                <p className="font-bold">N{getTotal().toLocaleString(undefined,{maximumFractionDigits:4})}</p>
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

export default function PageSetupPreviewModal(props:Props){
    const {pageSetup} = useContext(OneOffOrderContext)
    if(!props.isOpen) return null;
    return (
        <div className="fixed pt-[60px] pb-12 sm:pt-[80px] overflow-auto top-0 z-[900] h-full w-full bg-white left-0">
            <div className="main-container">
                    <BackHeader2 title="Page Setup Preview" action={props.closeModal}/>
                    <section className="max-w-[650px] mx-auto px-2">
                        {pageSetup.map((page,pageIndex)=>(
                            <PageSetupPreviewItem key={""} pageSetup={page} pageNumber={pageIndex + 1}/>
                        ))}
                        <section className="pt-20">
                            <PageSetupSummary/>
                        </section>
                        <button onClick={props.appyChange} className="bg-setapat-black mt-20 flex items-center justify-center w-full rounded-md text-base md:text-2xl  h-12 text-white">
                            Apply
                        </button>
                    </section>
            </div>
        </div>
    )
}