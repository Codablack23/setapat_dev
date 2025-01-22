"use client";
import { useContext} from "react";
import CircleCloseIcon from "@/app/icons/close-circle";
import { generateFullUnit } from "@/utils/helpers";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import ContinueButton from "./ContinueButton";
import PageDesignExtraSelector from "./PageDesignExtraSelector";

interface Data{
    [key: string]: any;
}
interface Props{
    handleSelect:(extra:Data)=>void,
}


interface DesignExtraItemProps{
    index:number,
    extra:Data,
    removeDesignExtra:(id:number)=>void,
}

function DesignExtraItem({index, extra,removeDesignExtra}:DesignExtraItemProps){
    return (
        <div className="my-2 " key={`designExtra-${index}`}>
            <header className="bg-[#E3E3E3] flex justify-between items-center text-sm sm:text-base pl-[14px] pr-3 h-6 sm:h-12">
                <p className="text-xs sm:font-medium sm:text-base">{extra.label}</p>
                <p className="font-black ml-auto text-xs sm:text-base">₦{parseFloat(extra.price).toLocaleString(undefined,{maximumFractionDigits:4})}</p>
                <div className="flex items-stretch gap-2">
                    <button onClick={()=>removeDesignExtra(index)} className="ml-[14px] h-6 w-6 flex items-center justify-center">
                        <CircleCloseIcon
                        height={20}
                        width={20}
                        />
                    </button>
                </div>
            </header>
            {/* <div className="flex items-center pl-[14px] pr-3 h-6 sm:h-12 text-[#A8A8A8] bg-[#F0F0F0]">
                <div className="flex-1 border border-[#F0F0F0]  bg-white p-1 text-[9px] leading-3 sm:text-sm">{extra.label}</div>
                <div className="border border-[#F0F0F0] bg-white p-1 flex-1 text-[9px] leading-3 sm:text-sm">{extra.height} x {extra.width}</div>
                <div className="flex-1 border border-[#F0F0F0] bg-white p-1 text-[9px] leading-3 sm:text-sm">{generateFullUnit(extra.unit)}</div>
                <div className="p-1 text-base">
                {extra.orientation === "portrait"
                    ?<div className="w-3 h-5 bg-[#A8A8A8]"></div>
                    :<div className="w-5 h-3 bg-[#A8A8A8]"></div>
                }
                </div>
                <div className="flex-1 flex items-center gap-2 bg-white p-1 text-[9px] leading-3 sm:text-sm">
                    Page {extra.page}
                </div>
            </div> */}
            <section className={`px-2 h-6 sm:h-11 text-gray-400 bg-[#F0F0F0] flex items-center gap-[1px] `}>
                <div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base"><p>{extra.label}</p></div>
                <div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base"><p>{extra.width} x {extra.height}</p></div>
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



export default function DesignExtraSelector(props:Props){
    const {handleSelect} = props
    const {designExtras,updateDesignExtras,designBrief} = useContext(OrderDetailsContext)

    const removeDesignExtras =(id:number)=>{
        const updatedExtras = designExtras.filter((extra,index)=>index !== id)
        updateDesignExtras(updatedExtras)
    }
    return (
        <div className="my-4 mt-[55px] sm:mt-20">
            <header className="bg-setapat-black px-4 rounded-t-md h-6 flex items-center  text-white text-xs sm:text-lg uppercase">
                <p>ADD DESIGN EXTRAS</p>
            </header>
            <p className="text-xs sm:text-lg uppercase px-4 my-2">Resize design for multipurpose use</p>
            <div className="my-2">
                <PageDesignExtraSelector
                    handleSelect={handleSelect}
                    disabled={designBrief.length < 10}
                />
            </div>
            {designExtras.length > 0 && designExtras.map((extra,index)=>(
                <DesignExtraItem
                    key={`design-extra-${index}`}
                    index={index} extra={extra}
                    removeDesignExtra={removeDesignExtras}
                />
            ))}
            {designExtras.length > 0 && <ContinueButton isValid={designBrief.length > 80}/>}
        </div>
    )
}