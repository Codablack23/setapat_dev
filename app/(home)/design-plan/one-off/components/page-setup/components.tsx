import ArrowLeftIcon from "@/app/icons/arrow-left";
import Pencil from "@/app/icons/pencil";
import { Orientation } from "../../interfaces";
import { useState } from "react";
import EditIcon from "@/app/icons/edit";
import PlusIcon from "@/app/icons/plus";

interface HeaderProps{
    action:()=>void
}

interface WidthFieldProps{
    value:number | string,
    paperType:string,
    handleInput:(value:number)=>void,
}

interface OrientationFieldProps{
    orientation:Orientation,
    changeOrientation:(orientation:Orientation)=>void,
}
interface PagesFieldProps{
    addPage:()=>void,
    pages:number,
}
export const Header = (props:HeaderProps)=>(
    <header className="flex h-[56] items-center items center">
        <button onClick={props.action}>
            <ArrowLeftIcon/>
        </button>
        <p className="text-base font-medium ml-4 md:hidden">Back</p>
        <p className="text-base font-light sm:font-medium ml-auto md:ml-[136px]">PAGE SETUP</p>
    </header>
)
export const WidthField = (props:WidthFieldProps)=>{
    const [editable,setEditable] = useState(false)
    return(
        <div className="flex-1 text-xs sm:text-sm md:text-lg">
        <div className="flex gap-2 sm:gap-0 justify-between items-center">
            <div className="sm:flex-1">
                <p className="font-normal sm:font-medium">Width</p>
            </div>
            <div className="flex-1  max-w-[155px] ml-auto flex items-center border rounded-md border-setapat-black p-2">
                <input
                    onChange={e=>props.handleInput(parseFloat(e.target.value))}
                    readOnly={props.paperType !== "custom" && !editable}
                    type="number"
                    value={props.value} className="w-full rounded-md outline-0"
                />
                {props.paperType === "custom" && (
                     <button onClick={()=>setEditable(prev=>!prev)}>
                     <Pencil
                     height={32}
                     width={32}
                     />
                 </button>
                )}
            </div>
        </div>
    </div>
    )
}
export const HeightField = (props:WidthFieldProps)=>{
    const [editable,setEditable] = useState(false)
    return (
        <div className="flex-1 text-xs sm:text-sm md:text-lg">
        <div className="flex gap-2 sm:gap-0 justify-between items-center">
            <div className="sm:flex-1">
                <p className="font-normal sm:font-medium">Height</p>
            </div>
            <div className="flex-1  max-w-[155px] ml-auto flex items-center border rounded-md border-setapat-black p-2">
                <input
                    type="number"
                    onChange={e=>props.handleInput(parseFloat(e.target.value))}
                    readOnly={props.paperType !== "custom" || !editable}
                    value={props.value}
                    className="w-full outline-0"
                />
                {props.paperType === "custom" && (
                     <button onClick={()=>setEditable(prev=>!prev)}>
                     <Pencil
                     height={32}
                     width={32}
                     />
                 </button>
                )}
            </div>
        </div>
    </div>
    )
}

export const OrientationField = (props:OrientationFieldProps)=>(
    <div className="flex gap-2 items-center">
            <p className="md:hidden font-normal sm:font-medium">Orientation</p>
            <button  onClick={()=>props.changeOrientation("portrait")} className="p-1 flex items-center h-9 w-9 sm:h-[51px] sm:w-[51px] justify-center rounded-md border border-[#A8A8A8]">
                <span className={`inline-block h-6 w-4 sm:h-[33px] sm:w-[24px] ${props.orientation === "portrait" ?"bg-setapat-black":"bg-[#A8A8A8]"} `}></span>
            </button>
            <button onClick={()=>props.changeOrientation("landscape")} className="p-1 flex items-center h-9 w-9 sm:h-[51px] sm:w-[51px] justify-center rounded-md border border-[#A8A8A8]">
                <span className={`inline-block h-4 w-6 sm:h-6 sm:w-[33px]  ${props.orientation === "landscape" ?"bg-setapat-black":"bg-[#A8A8A8]"} `}></span>
            </button>
            <p className="hidden md:block">Orientation</p>
    </div>
)

export const PagesField = (props:PagesFieldProps)=>(
    <div className="flex text-xs sm:text-sm lg:text-lg gap-2 border-t border-[#A8A8A8] sm:gap-4 items-center min-h-[65px] pt-[14px]">
        <div className="">
            <p className="font-normal sm:font-medium">Number of Pages</p>
        </div>
        <div className="flex-1 flex border px-[14px] max-w-[191px] border-setapat-black rounded-md items-center">
            <p  className="w-full p-2">{props.pages}</p>
            <button onClick={props.addPage} className="flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9">
                <PlusIcon
                className="hidden sm:inline-block"
                height={32}
                width={32}
                />
                <PlusIcon
                className="sm:hidden"
                height={18}
                width={18}
                />
            </button>
        </div>
    </div>
)