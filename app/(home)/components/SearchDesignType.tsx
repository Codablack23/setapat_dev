"use client";
import SearchIcon from "@/app/icons/search";
import ChevronDown from "@/app/icons/chevron-down";
import { DesignType, designTypes } from '../../constants';
import { useState } from "react";


interface DesignTypeProps{
    designType:DesignType
}
interface DesignTypeModalProps{
    togglePopUp:()=>void
}
function DesignTypeOption (props:DesignTypeProps) {
    const [shown,setShown] = useState(false)
    const {designType} = props
    return (
        <li>
        <div onClick={()=>setShown(!shown)} className={`p-2 cursor-pointer border-y flex ${designType.subtypes.length > 0?shown?"bg-white border-x rounded-md border-[#333333]":"border-[#E3E3E3]":"border-[#E3E3E3] hover:bg-[#A8A8A8] hover:text-white"} items-center justify-between  text-sm font-bold`}>
            <p className="text-sm sm:text-base font-normal sm:font-bold">{designType.name}</p>
            {designType.subtypes.length > 0
            ?(<button onClick={()=>setShown(!shown)} className={`${shown?"rotate-180":"rotate-0"} h-6 w-6 sm:h-9 sm:w-9 flex items-center justify-center`}>
                <ChevronDown
                height={10}
                width={12}
                />
            </button>)
            :null}
        </div>
        <div className={`card ${shown?"max-h-screen overflow-auto":"max-h-[0] overflow-hidden"}`}>
            {designType.subtypes.length > 0?(
                designType.subtypes.map((subType)=>{
                    const {sizes} = subType
                    const subTypeSize = sizes[0]
                    const px = subTypeSize.dimensions.px?subTypeSize.dimensions.px:[0,0]
                    const [width,height] = px
                    return(
                        <div key={`${designType.name}-${subType.id}`} className="p-2 border-y py-3 flex items-center justify-between border-[#E3E3E3] text-sm">
                            <p className=""><b>{subType.name}</b> <span className="inline-block ml-2">{width} x {height}</span></p>
                        </div>
                    )
                })
            ): null}
        </div>
        </li>
    )
}

export function SearchDesignTypeModal(props:DesignTypeModalProps){
    return(
        <div className="fixed top-0 z-[900] pt-32 left-0 w-full overflow-auto h-full">
            <div className="bg-white fixed z-[899] top-0 left-0 w-full h-full"></div>
            <div className="main-container">
                <div className="relative mt-16 z-[900] max-w-xl mx-auto">
                    <header onClick={props.togglePopUp} className="border cursor-pointer hover:bg-[#E3E3E3] border-[#333333] px-3 p-2 justify-between rounded-md flex items-center">
                        <p className="font-light text-base">Select Design Type</p>
                        <button className="ml-auto rotate-180">
                        <ChevronDown
                            height={12}
                            width={14}
                        />
                        </button>
                    </header>
                    <ul className="mt-1 bg-[#F0F0F0] card">
                        {designTypes.map((designType) => (
                            <DesignTypeOption key={designType.id} designType={designType}/>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
export function DesignTypeList(){
    return(
        <div className="h-full">
            <div className="main-container">
                <div className="relative mt-9 sm:mt-[112px] z-[900] max-w-xl mx-auto">
                    {/* <header onClick={props.togglePopUp} className="border cursor-pointer hover:bg-[#E3E3E3] border-[#333333] px-3 p-2 justify-between rounded-md flex items-center">
                        <p className="font-light text-base">Select Design Type</p>
                        <button className="ml-auto rotate-180">
                        <ChevronDown
                            height={12}
                            width={14}
                        />
                        </button>
                    </header> */}
                    <ul className="mt-1 bg-[#F0F0F0] card">
                        {designTypes.map((designType) => (
                            <DesignTypeOption key={designType.id} designType={designType}/>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default function SearchByDesignType(props:DesignTypeModalProps){
    return (
        <>
            <div onClick={props.togglePopUp} className="hidden cursor-pointer flex-[2] md:flex items-center navbar-search">
                <div className="flex 100 bg-[#f0f0f0] p-2 w-full rounded-md  items-center">
                    <input type="text" placeholder="Search for design types" className="placeholder:text-[#737171] bg-[#f0f0f0]"  />
                    <button className="ml-auto">
                        <SearchIcon
                        width={28}
                        height={28}
                        />
                    </button>
                </div>
            </div>
        </>
    )
}