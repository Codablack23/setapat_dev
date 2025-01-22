"use client";
import { Data } from "../../interfaces";
import useAdjustDesign from "../hooks/useAdjustDesignExtra";
import EditIcon from "@/app/icons/edit";
import { SetapatDropDown } from "@/app/(home)/components/shared/SetapatDropDown";
import { convertDimensions } from "../../lib/utils";
interface AdjustDesignExtraProps{
    designExtra:Data,
    updateDesignExtra:(designExtra:Data)=>void,
    closeModal:()=>void
}

export default function AdjustDesignExtra(props:AdjustDesignExtraProps){
    const unitOptions = [
        // {value:"mm",label:"Millimeter",conversion:1},
        // {value:"cm",label:"Centimeter",conversion:0.1},
        {value:"ft",label:"Feet",conversion:0.0032808399},
        // {value:"px",label:"Pixels",conversion:3.780},
        // {value:"inch",label:"Inches",conversion:0.0393700787},
    ]

    /**
     * hook for functionalities related to updating
     * the width, height, orientation and unit of a specific design extra *
     * */
    const {
        width,
        height,
        orientation,
        unit,
        handleSelect,
        handleSubmit,
        changeOrientation,
        handleInput,
        setHeight,
        setWidth,
    } = useAdjustDesign(props)

    return (
        <div className="main-container">
        <div className="max-w-xl mx-auto mt-[102px]">
          <header className="bg-dark rounded-t-md flex items-center px-4 min-h-[24px] md:min-h-[44px] text-white uppercase text-xs sm:text-lg">ADD DESIGN EXTRAS</header>
          <header className="flex items-center min-h-[24px] md:min-h-[44px] bg-[#E3E3E3] px-4 justify-between">
            <p className="text-xs sm:text-lg">{props.designExtra.label}</p>
            <p className="text-sm sm:text-lg font-black">₦{props.designExtra.price.toLocaleString(undefined)}</p>
          </header>
          <form  onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 pl-[7px] sm:pl-4 pt-[7px] sm:pt-4 gap-2 sm:gap-4">
                <div className="gap-4">
              <div className="flex justify-between flex-[3] items-center">
                  <p  className="flex-1 text-xs sm:font-medium">Width</p>
                  <div className="flex flex-1 items-center justify-between gap-4 border w-full max-w-[191px] border-black rounded-md min-h-[36px] px-2">
                      <input
                      onChange={handleInput(setWidth)}
                      type="number"
                      className="w-11/12 text-xs sm:text-lg outline-0"
                      value={orientation === "portrait"
                        ?convertDimensions(width,unit)
                        :convertDimensions(height,unit)
                      }
                      />
                      <button type="button">
                          <EditIcon className="hidden md:inline-block"/>
                          <EditIcon height={18} width={18} className="md:hidden"/>
                      </button>
                  </div>
              </div>
              <div className="flex justify-between mt-[7px] sm:mt-[15px] items-center">
                  <p  className="flex-1 text-xs sm:font-medium">Height</p>
                  <div className="flex flex-1 items-center justify-between gap-4 border w-full max-w-[191px] border-black rounded-md min-h-[36px] px-2">
                      <div>
                        <input
                        onChange={handleInput(setHeight)}
                        type="number"
                        className="w-11/12 text-xs sm:text-lg outline-0"
                        value={orientation === "portrait"
                          ?convertDimensions(height,unit)
                          :convertDimensions(width,unit)
                        }
                        />
                      </div>
                      <button type="button" className="">
                          <EditIcon className="hidden md:inline-block"/>
                          <EditIcon height={18} width={18} className="md:hidden"/>
                      </button>
                  </div>
              </div>
            </div>
            <div className="">
            <div className="mb-[7px] sm:mb-4 relative z-40">
                <SetapatDropDown
                  value={unit}
                  onSelect={handleSelect}
                  options={unitOptions}
                />
              </div>
              <div className="relative flex flex-row-reverse sm:flex-row gap-1 sm:gap-2 items-center justify-end sm:justify-normal">
                <div className="flex gap-1 sm:gap-2">
                  <button type="button" onClick={changeOrientation("portrait")} className="p-2 border rounded-lg h-9 w-9 flex items-center justify-center border-gray-400">
                      <span className={`inline-block ${orientation === "portrait"?"bg-dark":"bg-gray-300"}  w-4 h-6`}></span>
                  </button>
                    <button type="button" onClick={changeOrientation("landscape")} className="h-9 w-9 flex items-center justify-center border rounded-lg border-gray-400">
                      <span className={`inline-block ${orientation === "landscape"?"bg-dark":"bg-gray-300"}  w-6 h-4`}></span>
                  </button>
                </div>
                <p className="text-xs sm:text-lg sm:font-medium">Orientation</p>
              </div>
            </div>
            </div>
                <button className="bg-setapat-black mt-5 w-full py-2 rounded-md my-2 text-white">Apply</button>
          </form>
         </div>
        </div>
    )
}