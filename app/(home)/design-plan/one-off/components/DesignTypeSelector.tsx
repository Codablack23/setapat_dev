"use client";
import ChevronDown from "@/app/icons/chevron-down";
import { designTypes } from '@/app/constants';
import { useState } from "react";
import { DesignTypeModalProps, DesignTypeProps } from "@/lib/interfaces";


function DesignTypeOption (props:DesignTypeProps) {
    const {designType,togglePopUp,handleSelectDesignType} = props

    const handleSelect = ()=>{
        handleSelectDesignType(designType.name)
        togglePopUp()
    }
    return (
        <div onClick={handleSelect} className={`p-2 cursor-pointer border-y flex border-[#E3E3E3] hover:bg-[#A8A8A8] hover:text-white items-center justify-between  text-sm font-bold`}>
        <p className="font-normal sm:font-bold">{designType.name}</p>
    </div>
    )
}

function DesignTypeModal(props:DesignTypeModalProps){
    return(
        <div className="fixed px-4 top-0 z-[900] pt-20  left-0 w-full overflow-auto h-full">
            <div className="bg-white fixed z-[899] top-0 left-0 w-full h-full"></div>
            <div className="main-container sm:px-8 md:mt-[51px]">
                <div className="md:flex gap-4 sm:my-8">
                    <div className="flex-[3]">
                        <div className="relative mt-8 sm:my-8 z-[900] md:w-[80%]">
                            <header onClick={props.togglePopUp} className="border cursor-pointer h-9 sm:h-12 md:hover:bg-[#E3E3E3] border-[#333333] px-[14px] justify-between rounded-md flex items-center">
                                <p className="font-light text-sm sm:text-xl">Select Design Type</p>
                                <button className="ml-auto rotate-180">
                                <ChevronDown
                                    height={12}
                                    width={14}
                                />
                                </button>
                            </header>
                            <ul className="bg-[#F0F0F0] card">
                                {designTypes.map((designType) => (
                                    <DesignTypeOption
                                    handleSelectDesignType={props.handleSelectDesignType}
                                    key={designType.id}
                                    designType={designType}
                                    togglePopUp={props.togglePopUp}
                                    />
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="flex-[2]"></div>
                </div>
            </div>
        </div>
    )
}

interface Props{
    handleSelectDesignType: (type: string) => void,
    titleShown?:boolean,
    currentDesignType?:string,
}

export default function DesignTypeSelector(props: Props){
    const {handleSelectDesignType,titleShown,currentDesignType} = props
    const [shown,setShown] = useState(false)
    function togglePopUp(){
        setShown(!shown)
    }
    return(
        <div className="">
            {shown && <DesignTypeModal handleSelectDesignType={handleSelectDesignType} togglePopUp={togglePopUp}/>}
            <div onClick={togglePopUp} className="bg-[#E3E3E3] h-9 sm:h-[51px] px-[14px] justify-between cursor-pointer rounded-md flex items-center">
                <p className="font-light text-sm sm:text-lg">{titleShown ? currentDesignType || "Select Design Type" :"Select Design Type"}</p>
                <button className="ml-auto p-2" >
                    <ChevronDown height={12} width={14}/>
                </button>
            </div>
        </div>
    )
}