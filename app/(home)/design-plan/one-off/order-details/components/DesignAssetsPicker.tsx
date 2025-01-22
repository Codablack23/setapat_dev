import UploadIcon from "@/app/icons/upload";
import UploadDesignIcon from "@/app/icons/upload design";
import CustomModal from "@/app/(home)/components/shared/Modal";
import { ReactNode, useContext, useState } from "react";
import { UploadImage, UploadPreference } from "./UploadFiles";
import DesignSamplesPicker from "./DesignSamplesPicker";
import useDesignSamples from "../hooks/useDesignSamples";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { DesignSamplesContext } from "@/app/contexts/DesignSamplesContext";

interface Props {
    readonly?: boolean;
}
interface AssetOptionsProps{
    handleClick:()=>void;
    designUploads:number,
    title:string,
    icon:ReactNode
}

function AssetOption({handleClick,designUploads,title,icon}:AssetOptionsProps){
    return (
        <div className="flex items-center gap-[7px] sm:gap-4">
            <button onClick={handleClick} className="card-inner min-w-[175px] rounded-md text-left sm:text-center flex items-center flex-1 px-[7px] h-[34px] font-medium">
                {icon}
                <span className="ml-2 text-xs sm:text-base">{title}</span>
            </button>
            { designUploads > 0
                ?(
                <div className="flex-1">
                    <p className="text-[10px] leading-[1.25] sm:text-base font-normal sm:font-medium">Uploaded</p>
                    <p className="text-[10px] leading-[1.25] sm:text-base font-normal sm:font-medium">({designUploads} Item{designUploads > 1 && "s"})</p>
                </div>
                )
                :(<div className="flex-1">
                    <p className="text-[10px] max-w-[107px] sm:max-w-[100%] leading-[1.25] sm:text-base font-normal sm:font-medium">Upload images/pictures to be used in the design </p>
                </div>)
            }
        </div>
    )
}

export default function DesignAssetPicker(props:Props){
    const [uploadImageModalOpen,setUploadImageModalOpen] = useState(false)
    const [uploadPrefModalOpen,setUploadPrefModalOpen] = useState(false)
    const [sampleModalOpen,setSampleModalOpen] = useState(false)
    const {designSamples:selectedDesignSamples,designUploads,designPreference} = useContext(OrderDetailsContext)
    const {designSamples} = useDesignSamples()
    const closeSampleModal = () => {setSampleModalOpen(false)}


    const handleOpenUploadImage = ()=>{
        if(!props.readonly){
            setUploadImageModalOpen(true)
        }
    }
    const handleOpenPreference = ()=>{
        if(!props.readonly){
            setUploadPrefModalOpen(true)
        }
    }
    const handleOpenPickSample = ()=>{
        if(!props.readonly){
            setSampleModalOpen(true)
        }
    }
    return (
        <>
         <UploadImage
            open={uploadImageModalOpen}
            closeModal={()=>setUploadImageModalOpen(false)}
            uploads={[]}
        />
        <UploadPreference
            open={uploadPrefModalOpen}
            closeModal={()=>setUploadPrefModalOpen(false)}
            uploads={[]}
        />
        <CustomModal isOpen={sampleModalOpen} closeModal={()=>setSampleModalOpen(false)} theme="light">
            {designSamples?
                <DesignSamplesPicker
                    designSamples={designSamples}
                    closeModal={closeSampleModal}
                />
            :null}
            <div></div>
        </CustomModal>
        <div className="mb-[1px] mt-[7px] sm:my-3">
            <AssetOption
                title="Upload Images"
                handleClick={handleOpenUploadImage}
                icon={
                    <>
                        <UploadIcon className="hidden md:inline-block"/>
                        <UploadIcon className="md:hidden" width={16} height={16}/>
                    </>
                }
                designUploads={designUploads.length}
            />
            <AssetOption
                title="Upload Preferences"
                handleClick={handleOpenPreference}
                icon={
                    <>
                        <UploadIcon className="hidden md:inline-block"/>
                        <UploadIcon className="md:hidden" width={16} height={16}/>
                    </>
                }
                designUploads={designPreference.length}
            />
            <AssetOption
                title="Select Design Samples"
                handleClick={handleOpenPickSample}
                icon={
                    <>
                        <span className="hidden md:inline-block"><UploadDesignIcon /></span>
                        <span className="md:hidden"><UploadDesignIcon width={16} height={16}/></span>
                    </>
                }
                designUploads={selectedDesignSamples.length}
            />
        </div>
        </>
    )
}