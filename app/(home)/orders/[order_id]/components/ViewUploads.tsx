import ArrowLeftIcon from "@/app/icons/arrow-left"
import { DesignAssets } from "@/lib/interfaces"
import { useEffect, useState } from "react";
import { Image } from "antd";
import ArrowRightIcon from "@/app/icons/arrow-right";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";

type AssetsKeys  = "images" | "preferences" | "designSamples"


interface UploadProps{
    src:string,
    total:number,
    index:number
}
interface Props {
    designAssets:DesignAssets
    openModal: () => void,
}
interface UploadModalProps{
    open:boolean,
    onClose: () => void,
    designAssets:DesignAssets
}
interface HeaderProps{
    activeTab:string
    changeTab:(tab:string)=>void,
}
const tabs = [
    {label:"Image",value:"images"},
    {label:"Preference",value:"preferences"},
    {label:"Design Sample",value:"designSamples"},
]
function UploadsHeader(props:HeaderProps){
    return (
        <header className="flex w-full items-stretch gap-[1px] sm:gap-2">
         {tabs.map(tab=>(
            <div className="flex-1" key={tab.value}>
                <button onClick={()=>props.changeTab(tab.value)} className={`flex-1 border-b-8 ${props.activeTab === tab.value?"border-[#FFCC00] text-black":"border-gray-300 text-gray-300"}  w-full py-2 bg-grey-100 uppercase text-xs sm:text-lg`}>
                    <span>{tab.label}</span>
                    <br />
                    <span>UPLOAD</span>
                </button>
            </div>
         ))}
        </header>
    )
}
const EmptyUpload = ()=>(
    <div className="h-[300px] flex w-[80%] mx-auto rounded-md bg-gray-200 relative">
        <Image
            height={"300px"}
            width={"100%"}
            className="object-cover object-top"
            src="/images/empty-order-image.png"
            alt="empty-upload"
            preview={false}
        />
        <div className="bg-black text-white p-1 px-4 absolute bottom-2 rounded-md left-2 text-lg">0/0</div>
    </div>
)

const UploadItem = (props:UploadProps)=>{
    return (
        <div className="sm:w-[80%] mx-auto">
            <div className="h-[308px] card p-1 flex bg-white relative">
                <Image
                    height={"300px"}
                    width={"100%"}
                    className="object-cover rounded-md"
                    src={props.src}
                    alt="empty-upload"
                    preview={false}
                />
                <div className="bg-black card text-white h-[14px] sm:h-9 sm:w-14 w-7 items-center justify-center flex absolute bottom-3 rounded-md left-3 text-[10px] sm:text-base">{props.index}/{props.total}</div>
            </div>
            <button className="bg-setapat-black max-w-[156px] mx-auto h-6 flex items-center justify-center sm:h-12 sm:max-w-full text-white mt-6 font-medium text-sm sm:text-lg w-full rounded-md">Download</button>
        </div>
    )
}

export function UploadModal(props:UploadModalProps){
  const [currentItem,setCurrentItem] = useState(0)
  const [activeTab, setActiveTab] = useState(tabs[0].value)
  const uploads = props.designAssets?props.designAssets[activeTab as AssetsKeys]:[]

  const next = ()=>{
    if(currentItem < uploads.length - 1 ){
        setCurrentItem(currentItem + 1)
    }
  } 
  const prev = ()=>{
    if(currentItem > 0 ){
        setCurrentItem(currentItem - 1)
    }
  }

  useEffect(()=>{
    setCurrentItem(0)
  },[activeTab])

  if(!props.open) return null;
  return (
    <div className="fixed bg-white top-0 pt-14 sm:pt-[75px] z-[999] py-4 left-0 w-full h-full">
        <div className="main-container px-4">
            <BackHeader2 action={props.onClose} title="VIEW IMAGE UPLOADS"/>
            <div className="max-w-[756px] mx-auto">
                <UploadsHeader changeTab={setActiveTab} activeTab={activeTab}/>
                <div className="mt-8 relative">
                    <button onClick={prev} className="absolute flex items-center justify-center h-10 w-10 rounded-full top-40 left-0 bg-[#ffcc00]">
                        <ArrowLeftIcon iconColor={currentItem > 0?"#000000":"#A8A8A8"} />
                    </button>
                    <button onClick={next} className="absolute flex items-center justify-center h-10 w-10 rounded-full top-40 right-0 bg-[#ffcc00]">
                        <ArrowRightIcon iconColor={currentItem < uploads.length - 1?"#000000":"#A8A8A8"}/>
                    </button>
                   {
                    uploads.length > 0
                    ? (
                        <UploadItem
                            src={uploads[currentItem]}
                            index={currentItem + 1}
                            total={uploads.length}
                        />
                    )
                    :<EmptyUpload/>
                   }
                </div>
            </div>
        </div>
    </div>
  )
}
export default function ViewUploads(props:Props){
    const {designAssets} = props
    return(
        <div className="flex items-center gap-2 my-2">
        <button onClick={props.openModal} className="card-inner min-w-[298px] inline-flex items-center rounded-lg px-4 h-8 md:h-12">
             <i className="bi bi-eye-fill text-xl mr-2"></i>
             <span className="text-xs sm:text-base">View Image Uploads</span>
         </button>
         <div className="text-[10px] leading-3 sm:text-sm">
             <p>Uploaded</p>
             <p>({designAssets?designAssets.images.length + designAssets.preferences.length + designAssets.designSamples.length:0} items)</p>
         </div>
      </div>
    )
}
