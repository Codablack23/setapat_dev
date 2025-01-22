
import { useContext, useEffect, useState } from "react";
import { PageSetupProps } from "../interfaces";
import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";

const  generateFullUnit=(unit:string)=>{
    if(unit === "cm") return "Centimeter";
    if(unit === "inch") return "Inches";
    if(unit === "ft") return "Feet";
    if(unit === "px") return "Pixels";
    return "Millimeter"
  }

export default function PageSetupDisplay() {

      const {newOrder,pageSetup} = useContext(OneOffOrderContext)
      const {orientation,designType,paperType,width,height,unit} = pageSetup[0]
      const [isOpen, setIsOpen] = useState(false);
    

  return (
    <section className="p-2 text-gray-40 bg-gray-100 flex rounded-b-md">
              <div className="p-2 flex-1 bg-white mr-1"><p>{paperType}</p></div>
              <div className="p-2 flex-1 bg-white mr-1"><p>{width} x {height}</p></div>
              <div className="p-2 flex-1 bg-white mr-1"><p>{generateFullUnit(unit)}</p></div>
              <div className="px-1 flex items-center mr-1">
                {orientation === "portrait"
                ?<div className="h-[22px] w-[15px] bg-gray-500 mr-1"></div>
                :<div className="h-[15px] w-[22px] bg-gray-500 mr-1"></div>}
              </div>
              <div className="p-2 flex-1 flex items-center bg-white mr-1">
                <p >{pageSetup.length} page</p>
              </div>
            </section>

  )
}
