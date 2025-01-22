import ChevronDown from "@/app/icons/chevron-down"
import SelectPageResizeModal from "./SelectPageResizeModal";
import { useState } from "react";

interface Data{
    [key:string]:any
}

interface Props {
    disabled?:boolean,
    handleSelect:(extra:Data)=>void,
}

export default function PageDesignExtraSelector(props:Props){
    const [open,setOpen] = useState(false)
    const {disabled,handleSelect} = props

    const openModal = () =>setOpen(true)
    const closeModal = () =>setOpen(false)

    const toggleDropdown = ()=>{
        if(disabled) return;
        openModal()
    }

    const selectDesignExtraOption = (extra:Data)=>{
        handleSelect(extra)
        closeModal()
    }

    return (
        <>
        {open &&
        <SelectPageResizeModal
            handleSelect={selectDesignExtraOption}
            closeModal={closeModal}
        />}
        <div className={`relative`}>
            <header onClick={toggleDropdown} className={`gap-2 rounded-lg flex text-sm sm:text-base items-center justify-between border ${disabled?"border-[#A8A8A8] cursor-not-allowed":"sm:hover:bg-[#E3E3E3] border-[#333333] cursor-pointer"} w-full h-9 px-4`}>
                <div className="flex-1 sm:font-bold">
                    <p className={`text-sm leading-6 ${disabled?"text-[#A8A8A8]":"text-black"} `}>Select Page to Resize</p>
                </div>
                <button disabled={disabled}  className="rotate-0">
                    <ChevronDown height={"10px"} width={"12px"} className="md:hidden" fillColor={disabled?"#A8A8A8":""}/>
                    <ChevronDown className="hidden md:inline-block" fillColor={disabled?"#A8A8A8":""}/>
                </button>
            </header>
        </div></>
    )
}