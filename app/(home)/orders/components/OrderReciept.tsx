import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard"
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader"
import { OrderDetailContext } from "@/app/contexts/OrderContext"
import DropBoxIcon from "@/app/icons/dropbox"
import SetatpatLogoFull from "@/app/icons/full-logo"
import GoogleDriveIcon from "@/app/icons/googledrive"
import ImageHolder from "@/app/icons/image-holder"
import { DateTime } from "luxon"
import { MouseEventHandler, ReactNode, useContext, useState } from "react"
import { v4 } from "uuid"
import { getPagePrice } from '../../design-plan/one-off/lib/utils';
import { DesignPlanKeys } from "@/app/constants/design-plans"
import Spinner from "../../components/Spinner"
import useDownloadReceipt from "@/app/hooks/useDownloadReceipt"

interface OrderRecieptProps{
    closeModal:()=>void
}
interface RecieptActionModalProps{
    open:boolean,
    closeModal:()=>void,
    title:string,
    label:string,
    galleryAction:()=>void
}

type RoundedOption = "top" | "bottom"
interface DownloadRecieptOptionProps{
    title:string,
    option:string,
    Icon:ReactNode,
    rounded?:RoundedOption,
    loading?:boolean,
    galleryAction:()=>void
}

function DownloadRecieptOption(props:DownloadRecieptOptionProps){
    const [actionsOpened,setActionsOpened] = useState(false)

    const openActions = ()=>setActionsOpened(true)
    const closeActions:MouseEventHandler = (e)=>{
        if(e.currentTarget == e.target){
            setActionsOpened(false)
        }
    }

    const {Icon,title,option,galleryAction,rounded} = props
    const getRoundedClass = (rounded?:RoundedOption) => {
        if(rounded == "top") return "rounded-t-[7px]"
        if(rounded == "bottom") return "rounded-b-[7px]"
        return ""
    }
    return (
        <>
            <div style={{transition:"all ease 0.4s"}} className={`z-[1006] cursor-pointer ${actionsOpened?"-translate-y-[0%]":"translate-y-[100%]"} absolute left-0 bottom-0 w-full sm:pb-10`}>
                <div className="min-h-[179px] sm:min-h-[279px] px-4 bg-[#f0f0f0] max-w-[535px] mx-auto pt-[20px] sm:pt-[35px]">
                    <div className="h-[34px] flex items-center">
                        <p className="text-sm sm:text-lg text-[#A8A8A8] tracking-[0px]">{title}</p>
                    </div>
                    <div
                    onClick={async(e)=>{
                        await galleryAction()
                        closeActions(e)
                    }}
                    className="h-[34px] sm:h-12 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center rounded-t-[7px]">
                        <ImageHolder height={24} width={24}/>
                        <p className="text-xs tracking-tight sm:text-xl">To Gallery</p>
                        {props.loading && (
                             <label className="ml-auto">
                             <Spinner/>
                         </label>
                        )}
                    </div>
                    <div className="h-[34px] sm:h-12 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center my-[1px] sm:my-[7px]">
                        <GoogleDriveIcon height={24} width={24}/>
                        <p className="text-xs tracking-tight sm:text-xl">To Google Drive</p>
                    </div>
                    <div className="h-[34px] sm:h-12 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center rounded-b-[7px]">
                        <DropBoxIcon height={24} width={24}/>
                        <p className="text-xs tracking-tight sm:text-xl">To Dropbox</p>
                    </div>
                </div>
            </div>
            <div onClick={openActions} className={`cursor-pointer h-[34px] sm:h-12 mb-[1px] sm:mb-[7px] mx-4 gap-[7px] bg-[#e3e3e3] px-[14px] flex items-center ${getRoundedClass(rounded)} `}>
                {Icon}
                <p className="text-xs tracking-tight sm:text-xl">{option}</p>
            </div>
            {actionsOpened && <div onClick={closeActions} className="fixed bg-[rgba(0,0,0,0.1)] bottom-[0] z-[1004] left-0 w-full h-screen"></div>}
        </>
    )
}

function RecieptActionModal(props:RecieptActionModalProps) {
    const { order } = useContext(OrderDetailContext)
    const {handleDownload,loading} = useDownloadReceipt({orderId:order?.order_id as string})


    if(!order) {
        return null
    }

    const {open,closeModal,galleryAction,title,label} = props;
    const handleCloseModal:MouseEventHandler = (e) => {
        if(e.currentTarget !== e.target) return;
        closeModal();
    }

    return (
        <>
        <div style={{transition:"all ease 0.4s"}} className={`${open?"-translate-y-[0%]":"translate-y-[150%]"} fixed z-[1001] left-0 bottom-0 w-full sm:pb-10`}>
            <div className="bg-[#f0f0f0] max-w-[535px] mx-auto min-h-[139px] sm:pt-5 sm:min-h-[224px]">
                <div className="h-[34px] sm:h-[51px] mx-4 flex items-center">
                    <p className="text-sm sm:text-lg text-[#A8A8A8] tracking-[0px]">{title}</p>
                </div>
                <DownloadRecieptOption
                title={`${label || "Download"} Image`}
                Icon={<ImageHolder height={24} width={24}/>}
                option="As Image"
                loading={loading}
                rounded="top"
                galleryAction={handleDownload}
                />
                <DownloadRecieptOption
                title={`${label || "Download"} PDF`}
                Icon={<ImageHolder height={24} width={24}/>}
                option="As PDF"
                rounded="bottom"
                galleryAction={galleryAction}
                />
            </div>
        </div>
        {open && <div onClick={handleCloseModal} className="fixed bg-[rgba(0,0,0,0.2)] top-0 left-0 h-full w-full z-[1000]"></div>}
    </>
    )
}

export default function OrderReciept(props:OrderRecieptProps) {

    const { order } = useContext(OrderDetailContext)
    const [downloadOpened,setDownloadOpened] = useState(false)
    const [shareOpened,setShareOpened] = useState(false)

    const openDownloadModal  = ()=> setDownloadOpened(true)
    const closeDownloadModal  = ()=> setDownloadOpened(false)
    const openShareModal  = ()=> setShareOpened(true)
    const closeShareModal  = ()=> setShareOpened(false)

    const getMeridian = (rawDate: string) => {
            const time = DateTime.fromISO(rawDate)
            return time.hour < 12 ? "am" : "pm"
        }
        const orderTime = DateTime.fromJSDate(new Date(order?.dateAssigned as string)).toFormat("dd LLL yyyy | hh:mm")

    return (
        <>
        <RecieptActionModal
            open={downloadOpened}
            label={"Download"}
            closeModal={closeDownloadModal}
            title={"Download Reciept"}
            galleryAction={()=>{}}
        />
        <RecieptActionModal
            open={shareOpened}
            label="Share"
            closeModal={closeShareModal}
            title={"Share Reciept"}
            galleryAction={()=>{}}
        />
        <section className="main-container">

        </section>
        <div className="">
            <div className="main-container">
                <BackHeader2 title="ORDER RECEIPT" action={props.closeModal}/>
                <div className="max-w-[539px] mx-auto">
                    <header className="flex justify-between mb-4">
                        <p className="text-xs sm:text-base font-black leading-6">Design Order Reciept</p>
                        <SetatpatLogoFull/>
                    </header>
                    <header className="h-6 sm:h-[45px] px-[15px] bg-setapat-black justify-between text-white flex items-center rounded-t-[7px]">
                        <p className="text-xs sm:text-lg">ONE - TIME OFF PLAN</p>
                        <p className="text-[10px] sm:text-lg leading-5">{orderTime}{getMeridian(order?.dateAssigned as string)}</p>
                    </header>
                    <div className="pb-4 pt-[14px] border-0 border-[#E3E3E3] sm:border">
                        <div className="flex items-center justify-between px-[14px]">
                            <p className="font-bold leading-6 text-xs sm:text-lg">Order Number:</p>
                            <p className="leading-6 text-[10px] sm:text-lg sm:font-bold">{order?.order_id}</p>
                        </div>
                        <div className="flex items-center pb-[8px] border-b sm:my-5 justify-between px-[14px]">
                            <p className="font-bold leading-6 text-xs sm:text-lg">Design Type/Package:</p>
                            <p className="leading-6 text-[10px] sm:text-base tracking-tighter sm:tracking-normal capitalize">{order?.designType} Design /{order?.designPackage}</p>
                        </div>

                        <div className="flex items-center mt-[6px] sm:my-5 justify-between px-[14px]">
                            <p className="text-xs sm:text-lg">Order Time</p>
                            <p className="leading-3 text-[10px] tracking-tighter sm:tracking-normal sm:text-lg">{orderTime}{getMeridian(order?.dateAssigned as string)}</p>
                        </div>
                        <div className="flex items-center mt-[6px] justify-between px-[14px]">
                            <p className="text-xs sm:text-lg">Delivery Time</p>
                            <p className="leading-3 text-[10px] sm:text-lg sm:tracking-normal tracking-tighter">{order?.deliveryTime}hrs or less</p>
                        </div>
                    </div>
                    <div className="mb-[7px]">
                        {
                            order?.pageSetup.map((setup,i)=>{
                                const price = getPagePrice(setup.designType,order.designPackage as DesignPlanKeys)
                                return (
                                    <div key={v4()} className="flex items-center border-y sm:border-x border-[#e3e3e3] justify-between px-[14px] sm:h-11">
                                        <p className="leading-6 text-xs sm:text-lg">1. {setup.designType} Design - <span className="text-[10px] sm:text-sm font-light capitalize">{order.designPackage}</span></p>
                                        <p className="leading-6 text-xs sm:text-lg font-black tracking-tighter sm:tracking-normal">₦{price}</p>
                                    </div>
                                )
                            })
                        }
                        <div className="sm:border-x border-[#e3e3e3] h-6 sm:h-11"></div>
                        <div className="border-y sm:border md:border-y-0 border-[#e3e3e3] h-6 sm:h-11"></div>
                        <div className="bg-[#e3e3e3] sm:bg-setapat-black sm:text-white h-6 sm:h-11 flex items-center justify-between px-[14px]">
                            <p className="leading-3 text-[10px] tracking-tighter sm:tracking-normal sm:text-lg">TOTAL COST</p>
                            <p className="leading-6 text-xs font-black tracking-tighter sm:tracking-normal sm:text-lg">₦{order?.amount.toLocaleString(undefined,{maximumFractionDigits:2})}</p>
                        </div>
                    </div>
                    <div className="bg-primary text-black px-[14px] pb-[14px] rounded-b-[7px] sm:pt-3">
                        <header className="flex items-center justify-between">
                            <p className="font-bold text-xs sm:text-lg leading-6">Disclaimer:</p>
                            {/* <p className="text-xs hidden sm:block sm:text-lg leading-6">{order?.designType} Design - <span className="capitalize">{order?.designPackage}</span></p> */}
                        </header>
                        <p className="text-[10px] leading-3 md:leading-2 sm:text-lg tracking-[0]">
                        This is a reminder that any design order you place with us 
are subject to our terms and conditions, please do ready our
terms and conditions for more information. If you have any
questions or concerns about your order, please contact us
immediately.<br/>
Thank you for choosing our design services.
                        </p>
                    </div>
                    <div className="mt-12 flex gap-[14px]">
                        <button onClick={openDownloadModal} className="bg-setapat-black text-sm sm:text-lg lg:text-xl h-6 sm:h-[51px] rounded-[7px] text-white flex-1">
                            Download
                        </button>
                        <button onClick={openShareModal} className="bg-primary text-sm sm:text-lg lg:text-xl h-6 sm:h-[51px] rounded-[7px] text-setapat-black flex-1">
                            Share
                        </button>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}