import ChevronDown from "@/app/icons/chevron-down"
import { ReactNode, useRef } from "react"
import { Data } from "../../interfaces"


interface Options{
    value:string,
    label:string,
    render?:(options?:Data)=>ReactNode
    [key:string]:any,
}

interface DropDownProps{
    options:Options[],
    disabled?:boolean,
    placeHolder?:string,
    value:string,
    selectOption:(newValue:string,record:Data)=>void,
}

export function SetapatSelectDropdown(props:DropDownProps){
    const dropdownRef = useRef<HTMLUListElement>(null)
    const btnRef = useRef<HTMLButtonElement>(null)
    const {options,value,selectOption,placeHolder,disabled} = props
    const currentValue = options.find(option => option.value === value)

    const toggleDropdown = ()=>{
        dropdownRef.current?.classList.toggle("max-h-0")
        dropdownRef.current?.classList.toggle("max-h-screen")
        dropdownRef.current?.classList.toggle("overflow-hidden")
        dropdownRef.current?.classList.toggle("overflow-auto")
        btnRef.current?.classList.toggle("rotate-180")
        btnRef.current?.classList.toggle("rotate-0")
    }
    
    function handleSelect(option:Options){
        return function(){
            selectOption(option.value,option)
            toggleDropdown()
        }
    }
    return (
        <div className={`relative`}>
            <header onClick={disabled?undefined:toggleDropdown} className={`gap-2 rounded-lg flex text-sm sm:text-base items-center justify-between border ${disabled?"border-[#A8A8A8] cursor-not-allowed":"sm:hover:bg-[#E3E3E3] border-[#333333] cursor-pointer"} w-full h-9 px-4`}>
                <div className="flex-1 sm:font-bold">
                    <p className={`text-sm leading-6 ${disabled?"text-[#A8A8A8]":"text-black"} `}>{currentValue?currentValue.label:placeHolder?placeHolder:"Select Resize Option"}</p>
                </div>
                <button disabled={disabled} ref={btnRef} className="rotate-0">
                    <ChevronDown height={"10px"} width={"12px"} className="md:hidden" fillColor={disabled?"#A8A8A8":""}/>
                    <ChevronDown className="hidden md:inline-block" fillColor={disabled?"#A8A8A8":""}/>
                </button>
            </header>
            <ul ref={dropdownRef} className={"absolute z-[500] bg-[#E3E3E3] card w-full max-h-0 overflow-hidden rounded left-0 top-[37px]"}>
                {options.map(option => (
                    <li className="p-2 py-3 cursor-pointer text-xs sm:text-base font-bold border-b border-b-[#BDBDBD]" onClick={handleSelect(option)} key={option.value}>
                        {option.render
                        ?option.render(option)
                        :option.label
                        }
                    </li>
                ))}
            </ul>
        </div>
    )
}
