'use client';

import { DropDown2 } from "@/app/(home)/design-plan/one-off/components/DropDown";
import Header from "../components/header";
import {useState} from 'react'
import ComplaintReason from "../components/ComplaintReasons";
import { BackHeader2 } from "../../components/shared/BackHeader";

export default function Page(){
    const [current,setCurrent] = useState({
        value:"A5",
        id:1
      })
      interface Option{
        value:string,
        label:string
      }
     
      
      const [reason,setReason] = useState("")
      const [isEditing,setIsEditing] = useState(false)
      const handleSelect = (value:string) => {
        setReason(value)
      }

    return (
        <section className="text-xs mx-3 sm:mx-auto sm:text-base">
         <BackHeader2
         title="Report an Issue"
         />
        <div className="my-8 max-w-[560px] mx-auto">
           <div>
           <header className="h-14 px-[14px] sm:h-[51px] my-2 flex items-center gap-2 bg-[#E3E3E3]">
              <div className="h-6 w-6 flex items-center justify-center">
                <i className="bi bi-exclamation-triangle-fill text-xl inline-block"></i>
              </div>
              <p className="font-semibold text-sm md:text-lg">Report an Issue</p>
            </header>
            <div className="my-3">

                <ComplaintReason
                value={reason}
                onSelect={handleSelect}
                // isEditing={isEditing}
              />
              
               <p className="my-4 text-xs font-light sm:text-lg">Please be as detailed as possible and let us know if you expect or require any specific benefits. Response will be forwarded to your email address used in your account registration</p>
               <textarea style={{outline:"none"}} placeholder="Write us a message" className="p-3 text-setapat-black border rounded-md my-3 border-[#A8A8A8] bg-[#F0F0F0] w-full resize-none" id=""  rows={7}></textarea>
               <button className="bg-setapat-black h-12 flex items-center justify-center text-base sm:text-lg text-center rounded-md text-white w-full">Submit</button>
            </div>
           </div>
        </div>
        </section>
    )
}