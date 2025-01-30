import { SetapatDropDown } from "@/app/(home)/components/shared/SetapatDropDown";
import { WidthField, HeightField, OrientationField } from "./components";
import usePageSetup from "../../hooks/usePageSetup";
import {OneOffOrderContext} from "@/app/contexts/one-off-order/OneOffOrderContext";
import { useContext, useEffect, useState } from "react";
import CircleCloseIcon from "@/app/icons/close-circle";
import DesignTypeSelector from "../DesignTypeSelector";
import ConfirmationModal from "../PackageModal";

interface Props{
    pageNumber:number,
}

interface PageSetupFormHeaderProps{
    pageNumber:number,
}

interface PageSetupFormDesignTypeProps{
    designType:string,
    pageNumber:number,
    updateDesignType: (type:string)=>void
}

function PageSetupFormHeader(props:PageSetupFormHeaderProps){
    const [isOpen,setIsOpen] = useState(false);
    const {pageNumber} = props
    const {removePage,pageSetup:allPagesSetup} = useContext(OneOffOrderContext);
    const pages = allPagesSetup.length
    if(pageNumber > 1){
        return (
            <>
            {isOpen && (
                 <ConfirmationModal
                 title={`Page ${pageNumber}`}
                 description="Are you sure you want to remove this page?"
                 onCancel={()=>{setIsOpen(false)}}
                 onContinue={()=>removePage(pageNumber)}
             />
            )}
            <header className="bg-black text-white justify-between rounded-t-[7px] px-4 mb-4 h-11 flex items-center text-lg">
                <p className="uppercase">Page {pageNumber}</p>
                <button onClick={()=>setIsOpen(true)}><CircleCloseIcon fillColor="white"/></button>
            </header>
            </>
        )
    }
    if(pages >  1){
        return (
            <header className="bg-black text-white justify-between rounded-t-[7px] px-4 mb-4 h-11 flex items-center text-lg">
                <p className="uppercase">Page {pageNumber}</p>
            </header>
        )
    }
    return null;
}



function PageSetupFormDesignType(props:PageSetupFormDesignTypeProps){
   
    if(props.pageNumber > 1){
        return (
            <DesignTypeSelector
                titleShown
                currentDesignType={props.designType}
                handleSelectDesignType={props.updateDesignType}
            />
        )
    }
    return (
        <header className="flex items-center justify-between">
                <p className="text-[18px] pl-2 sm:pl-0 sm:text-[24px] md:text-[48px] sm:font-light text-setapat-black">{props.designType}</p>
                <p className="text-xs sm:text-[28px] font-light italic">Default</p>
        </header>
    )
}


export default function PageSetupForm(props:Props) {
    const { pageNumber } = props;

    const {
        width,
        height,
        unit,
        orientation,
        paperType,
        setWidth,
        setHeight,
        updatePaperType,
        getDesignOptions,
        updateDesignType,
        designType,
        updateUnit,
        setOrientation,
    } = usePageSetup(props.pageNumber)
    const data = getDesignOptions()



    return (
        <div className="max-w-[650px] pt-14 mx-auto">
            <PageSetupFormHeader pageNumber={pageNumber}/>
            <PageSetupFormDesignType
                updateDesignType={updateDesignType}
                pageNumber={pageNumber}
                designType={designType}
            />
            <div className="pb-4 sm:py-6">
                <SetapatDropDown
                value={paperType}
                containerClass="text-sm sm:text-xl"
                onSelect={updatePaperType}
                options={[
                    ...data?._paperSizesOptions,
                    {label:"Custom",value:"custom"}
                ]}
                />
            </div>
            <div className="pl-2 grid grid-cols-2 gap-2 sm:pl-3">
            <div className="text-sm sm:text-base font-bold">
                <WidthField
                paperType={paperType}
                handleInput={orientation == "portrait"?setWidth:setHeight}
                value={orientation == "portrait"?width:height}
                />
                <div className="mb-[7px] sm:mb-[14px]"></div>
                    <HeightField
                    paperType={paperType}
                    handleInput={orientation == "landscape"? setWidth :setHeight}
                    value={orientation == "landscape"? width :height}
                />
            </div>

            <div className="text-xs sm:text-lg font-bold">
                <div className="flex-1">
                    <SetapatDropDown
                        value={unit}
                        containerClass="text-xs sm:text-lg"
                        onSelect={(value,option)=>{
                            if(option?.disabled) return false;
                            updateUnit(value);
                        }}
                        options={[
                            ...data._unitsOptions.map(option=>{
                                if(option?.disabled && paperType !== "custom") return option;
                                return{
                                    ...option,
                                    disabled:false
                                }
                            }),
                        ]}
                    />
                </div>
                <div className="mb-[7px] sm:mb-[14px]"></div>
                <div className="flex-1 text-sm sm:text-base">
                    <OrientationField
                        orientation={orientation}
                        changeOrientation={setOrientation}
                    />
                </div>
            </div>
            </div>
        </div>
    )
}