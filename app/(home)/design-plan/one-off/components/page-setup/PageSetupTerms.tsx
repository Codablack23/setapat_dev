import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext"
import { useContext } from "react"
import { designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";





interface Props{
    pages:number,
    applySetup:()=>void,
    seePreview:()=>void,
}


export default function PageSetupTerms(props:Props){
    const {newOrder,pageSetup} = useContext(OneOffOrderContext)
    const {pages, applySetup,seePreview} = props

    const getPrice = ()=>{
            const designObjectType = designTypes.find(designType => designType.name === newOrder.designType)
            const packagePrices = designPlans[newOrder.designPackage as DesignPlanKeys].price
            if(designObjectType) return packagePrices[designObjectType.class] * pageSetup.length
            return packagePrices.A * pageSetup.length
    }

    if(newOrder.class === "A1"){
        return(
            <div className="my-4">
                <li className={`flex text-sm sm:text-base justify-between font-medium h-6 sm:h-12 px-3 sm:px-6 border-y border-b-[0.5px] border-gray-200`}>
                </li>
                <li className={`flex text-sm sm:text-base justify-between font-medium py-3 px-3 sm:px-6 border-y border-t-[0.5px] border-gray-200`}>
                    <div className="flex items-center text-sm sm:text-base">
                        <p className="font-medium">1. {newOrder.designType} ({pageSetup.length})</p>
                        <p className="font-normal ml-1 text-sm capitalize">- {newOrder.designPackage}</p>
                    </div>
                    <p className="font-bold">N{getPrice().toLocaleString(undefined,{maximumFractionDigits:4})}</p>
                </li>
                <div className="flex uppercase md:capitalize justify-between mb-2 sm:mt-8 text-[#333333] md:text-white bg-[#E3E3E3] md:bg-[#333333] text-sm sm:text-lg py-2 px-3 sm:px-6 border-2 border-gray-200">
                    <p className="md:hidden">Total Cost</p>
                    <p className="hidden md:block">Total</p>
                    <p className="font-bold">N{getPrice().toLocaleString(undefined,{maximumFractionDigits:4})}</p>
                </div>
                <button onClick={applySetup} className="bg-setapat-black flex items-center justify-center w-full rounded-md text-base md:text-2xl mt-4 sm:mt-16  h-12 text-white">
                    Apply
                </button>
            </div>
        )
    }

    if(pages > 1){
        return (
            <div className="mt-8">
                <button onClick={seePreview} className="bg-setapat-black h-12 flex items-center justify-center mt-8 w-full rounded-md text-base md:text-2xl  py-[11px] text-white">Preview</button>
            </div>
        )
    }
    return (
        <>
        <header className="h-6 mt-8 bg-black sm:h-12 rounded-t-[7px] flex items-center px-4">
            <p className="text-white text-sm lg:text-lg">EXTRA PAGE TERMS</p>
        </header>
        <div className="my-6 text-black text-xs sm:text-xl">
            <p> <span className="capitalize">{newOrder.designType}</span> Design is exclusive to one page (one sided design). Were more than one design under the same order, use the plus icon button to add more design pages <b>(Charges Apply)</b>  and specify in the “Design Brief” field. </p>
            <p className="mt-6">NB: Every extra page will add an six hour (6hrs) to the default delivery time across this plan&apos;s packages. That is 6 hours per page.</p>
        </div>
        <button onClick={applySetup} className="bg-setapat-black flex items-center justify-center w-full rounded-md text-base md:text-2xl  h-12 text-white">
            Apply
        </button>
        </>
    )
}