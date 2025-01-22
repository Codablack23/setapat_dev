import SetapatModal from "@/app/(home)/components/shared/Modal"
import {
    OrderDetailData,
    PageSetUp,
} from "@/lib/interfaces"
import { useContext, useState } from "react"
import { Data } from "../interfaces"
import { designTypes, designPlans, A1_DESIGNS } from "@/app/constants"
import { DesignPlanKeys } from "@/app/constants/design-plans"
import { OrderDetailContext } from "@/app/contexts/OrderContext"
import { generateFullUnit, parseJSON } from "@/utils/helpers"
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard"
import { QuickDelivery } from "@/app/(home)/design-plan/one-off/components/QuickDelivery"


interface PageSetupViewModalProps{
    isOpen:boolean,
    closeModal:()=>void
}
interface PageSetupViewItemProps{
    pageSetup:PageSetUp,
    isA1?:boolean
    pageNumber:number,
}

function PageSummaryItem(props:PageSetupViewItemProps){

    const {order} = useContext(OrderDetailContext)

    const {designPackage,designType:orderDesignType} = (order as OrderDetailData)

    const getPrice = ()=>{
        const designObjectType = designTypes.find(designType => designType.name == orderDesignType)
        const packagePrices = designPlans[designPackage as DesignPlanKeys].price
        if(designObjectType) return packagePrices[designObjectType.class] * (props.isA1? order?.pageSetup.length as number : 1)
        return packagePrices.A  * (props.isA1? order?.pageSetup.length as number : 1)
    }

    return (
        <li className={`flex text-sm sm:text-base justify-between bg-[#f0f0f0] font-medium py-3 px-2 lg:px-4`}>
            <div className="flex items-center text-sm sm:text-base">
                <p className="font-medium">{props.pageNumber}. {orderDesignType}</p>
                <p className="font-normal ml-1 text-sm capitalize">- {designPackage}</p>
            </div>
            <p className="font-black text-xs lg:text-base">₦{getPrice().toLocaleString(undefined,{maximumFractionDigits:4})}</p>
        </li>
    )
}



function PageSetupViewItem(props:PageSetupViewItemProps){

    const {order} = useContext(OrderDetailContext)
    const {designExtras} = (order as OrderDetailData)
    const extras = parseJSON<Data[]>(designExtras,[])

    const designExtraList = extras.filter(extra=>extra.page === props.pageNumber)
    const isA1Design = A1_DESIGNS.includes(order?.designType.toLowerCase() as string)

    const getHeader = ()=>{
        if(isA1Design){
            return (
                <header className="h-6 lg:h-12 flex uppercase items-center bg-setapat-black rounded-t-[7px] px-4 text-xs lg:text-lg text-white">Page {props.pageNumber} - {order?.pageSetup.length}</header>
            )
        }
        return (
            <header className="h-6 lg:h-12 flex uppercase items-center bg-setapat-black rounded-t-[7px] px-4 text-xs lg:text-lg text-white">Page {props.pageNumber}</header>
        )
    }

    return (
        <div className="mb-[14px]">
            {getHeader()}
            <div className="my-[1px]">
                <PageSummaryItem isA1={props.isA1} pageNumber={props.pageNumber} pageSetup={props.pageSetup}/>
            </div>
            <PageSetupDetailCard {...props.pageSetup} pages={props.pageNumber}/>
            {
                designExtraList.map(extra => (
                    <DesignExtraItem extra={extra} key={`${Math.random() * props.pageNumber}`}/>
                ))
            }
        </div>
    )
}

interface ExtraItemProps{
    extra:Data,
}

function DesignExtraItem({extra}:ExtraItemProps){
    return (
        <div className="my-2 ">
            <header className="bg-[#f0f0f0] mb-[1px] flex justify-between items-center text-sm sm:text-base pl-[14px] pr-3 h-6 sm:h-11">
                <p className="text-xs sm:font-medium sm:text-base">{extra.label} - <span className="text-xs lg:text-sm font-light">Resize</span></p>
                <p className="font-black ml-auto text-xs sm:text-base">₦{parseFloat(extra.price).toLocaleString(undefined,{maximumFractionDigits:4})}</p>
            </header>
            <section className={`px-2 h-6 sm:h-11 text-gray-400 bg-[#F0F0F0] flex items-center gap-[1px] `}>
                <div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base"><p>{extra.label}</p></div>
                <div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white text-[9px] sm:text-base"><p>{extra.width} x {extra.height}</p></div>
                <div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base"><p>{generateFullUnit(extra.unit)}</p></div>
                <div className="px-[5px] h-4 sm:h-8 flex items-center">
                    {extra.orientation === "portrait"
                    ?<div className="flex items-center h-[16px] w-[11px] sm:h-[30px] sm:w-[22px] bg-[#A8A8A8]"></div>
                    :<div className="flex items-center h-[11px] w-[16px] sm:h-[30px] sm:w-[40px] bg-[#A8A8A8]"></div>}
                </div>
                <div className="flex items-center h-4 sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
                    <p >page {extra.page} </p>
                </div>
            </section>
        </div>
    )
}

function Total(){
    const {order} = useContext(OrderDetailContext)
    const {amount} = (order as OrderDetailData)

    return (
        <div className="flex uppercase md:capitalize justify-between mb-2 mt-7 sm:mt-8 text-[#333333] bg-[#E3E3E3] text-sm sm:text-lg items-center h-6 lg:h-11  pl-[14px] pr-3 lg:px-4 border-2 border-gray-200">
            <p className="uppercase leading-tight text-[10px] lg:text-lg">Total Cost</p>
            <p className="font-black text-xs sm:text-lg">₦{amount.toLocaleString(undefined,{maximumFractionDigits:4})}</p>
        </div>
    )
}

function PageSetupViewModal(props:PageSetupViewModalProps) {

    const {order} = useContext(OrderDetailContext)
    const {pageSetup,quickDelivery,designPackage} = (order as OrderDetailData)

    const getPrice = (orderDesignType:string)=>{
        const designObjectType = designTypes.find(designType => designType.name == orderDesignType)
        const packagePrices = designPlans[designPackage as DesignPlanKeys].price
        if(designObjectType) return packagePrices[designObjectType.class]
        return packagePrices.A
    }

    const quickDeliveryAmount = pageSetup.map(page=>getPrice(page.designType) * 0.25).reduce((acc, price) => (acc + price), 0)

    const modalProps = {
        ...props,
        theme: "light",
        title:(<p className="lg:font-medium">PAGE VIEW</p>)
    }

    const isA1Design = A1_DESIGNS.includes(order?.designType.toLowerCase() as string)


    return (
        <SetapatModal {...modalProps}>
            <section className="max-w-[724px] pt-10 mx-auto pb-[200px]">
                {
                !isA1Design ? (
                pageSetup.map((page,pageNumber)=>(
                        <PageSetupViewItem key={pageNumber} pageNumber={pageNumber + 1} pageSetup={page}/>
                ))):(
                    <PageSetupViewItem isA1={isA1Design} pageNumber={1} pageSetup={order?.pageSetup[0] as PageSetUp}/>
                )}
                <QuickDelivery
                    quickDelivery={quickDelivery}
                    quickDeliveryAmount={quickDeliveryAmount}
                    pages={pageSetup.length}
                />
                <Total/>
                <ExtraPageTerms/>
            </section>
        </SetapatModal>
    )
}

function ExtraPageTerms(){
    return (
        <section>
            <header className="h-6 mt-4 lg:h-12 flex items-center bg-setapat-black rounded-t-[7px] px-4 text-xs lg:text-lg text-white">EXTRA PAGE TERMS</header>
            <div className="mt-[10px]">
                <p className="text-xs lg:text-lg">Flyer Design is exclusive to one page (one sided design).</p>
                <div className="mt-3">
                    <p className="text-xs lg:text-lg"><b>NB:</b> Every <b>extra page</b> will add additional six hours (6hrs) to <br />
                        the default <b>delivery time</b> across this plan&apos;s packages. <br />
                        That is <b>6 hours per</b> extra page.
                    </p>
                    <p className="mt-8 text-xs lg:text-lg">Same goes for the <b>quick delivery</b> option, <b>3 hours</b> extra per page.</p>
                </div>
            </div>
        </section>
    )
}

export default function ViewPageSetup(){

    const {order} = useContext(OrderDetailContext)
    const {pageSetup} = (order as OrderDetailData)

    const [open,setOpen] = useState(false)
    const openModal = ()=>setOpen(true)
    const closeModal = ()=>setOpen(false)

    return(
        <>
            <PageSetupViewModal
                closeModal={closeModal}
                isOpen={open}
            />
            <div className="flex items-center gap-2">
                <button onClick={openModal}  className="card-inner inline-flex min-w-[298px] items-center rounded-lg px-4 h-8 md:h-12">
                    <i className="bi bi-eye-fill text-xl mr-2"></i>
                    <span className="text-xs sm:text-base">View Page Setup</span>
                </button>
                <div className="text-[10px] leading-3 sm:text-sm">
                    <p>Added</p>
                    <p>({pageSetup.length} items)</p>
                </div>
            </div>
        </>
    )
}