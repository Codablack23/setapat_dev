"use client";
import {useRef} from 'react'
import { DropDownProps, ListObject } from '../interfaces';
import ChevronDown from '@/app/icons/chevron-down';


export default function DropDown({title,items,selectItem}:DropDownProps){
    const dropdownRef = useRef<HTMLDivElement>(null)
    const toggleRef = (e:any)=>{
        dropdownRef.current?.classList.toggle("max-h-0")
        dropdownRef.current?.classList.toggle("overflow-y-hidden")
        dropdownRef.current?.classList.toggle("max-h-[300px]")
        dropdownRef.current?.classList.toggle("overflow-y-scroll")
        e.target.classList.toggle("bi-chevron-down")
        e.target.classList.toggle("bi-chevron-up")
    }

    function pickItem(item:ListObject){
        return (e:any)=>{
            console.log(item)
            selectItem(item)
            dropdownRef.current?.classList.add("max-h-0")
            dropdownRef.current?.classList.add("overflow-y-hidden")
            dropdownRef.current?.classList.remove("max-h-[300px]")
            dropdownRef.current?.classList.remove("overflow-y-scroll")
        }
    }
    return (
        <div className="w-full bg-[#E3E3E3] text-gray-800 rounded-md py-[8px] px-[14px] relative flex justify-between items-center">
            <p className="">{title}</p>
            <button onClick={toggleRef}>
                <ChevronDown/>
            </button>
            <div ref={dropdownRef} className="absolute top-8 z-[30] max-h-0 overflow-y-hidden  left-0 bg-gray-50  rounded-sm w-full drop-down-transition">
                <ul className="p-2">
                   {items.map(item=>(
                    <li onClick={pickItem(item)} className="my-2 text-lg cursor-pointer hover:bg-gray-200 p-2" key={item.id}>{item.label}</li>
                   ))}
                </ul>
            </div>
        </div>
    )
}
export  function DropDown2({title,active,items,selectItem}:DropDownProps){
    const dropdownRef = useRef<HTMLDivElement>(null)
    const buttonRef = useRef<HTMLButtonElement>(null)
    const toggleRef = (e:any)=>{
        dropdownRef.current?.classList.toggle("max-h-0")
        dropdownRef.current?.classList.toggle("overflow-y-hidden")
        dropdownRef.current?.classList.toggle("max-h-screen")
        dropdownRef.current?.classList.toggle("overflow-y-scroll")
        buttonRef.current?.classList.toggle("bi-chevron-down")
        buttonRef.current?.classList.toggle("bi-chevron-up")
    }
    return (
        <div className="w-full text-sm border border-gray-200 text-gray-800 rounded-md py-1 px-2 relative flex justify-between items-center">
            <p className="">{active?.value}</p>
            <button ref={buttonRef} onClick={toggleRef}>
                <ChevronDown/>
            </button>
            <div ref={dropdownRef} className="absolute top-8 max-h-0 overflow-y-hidden card left-0 bg-white  rounded-sm w-full drop-down-transition">
                <ul className="p-2">
                   {items.map(item=>(
                    <li className="cursor-pointer p-2 my-1 hover:bg-gray-100" onClick={(e)=>{selectItem(item);toggleRef(e)}} key={item.id}>{item.value}</li>
                   ))}
                </ul>
            </div>
        </div>
    )
}