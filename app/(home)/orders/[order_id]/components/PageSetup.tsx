import { PageSetUp } from "@/lib/interfaces"
import { generateFullUnit } from '@/utils/helpers';

interface Props{
    pageSetup:PageSetUp
}

export default function PageSetupDetails(props: Props){
    const { pageSetup } = props
    const unit = generateFullUnit(pageSetup.unit)
    return (
        <div className=" bg-[#F0F0F0]">
        <div className="flex text-sm items-center gap-[4px] font-bold p-1">
            <div className="flex-1 p-1 bg-white">
                <p>{pageSetup.paperType}</p>
            </div>
            <div className="flex-1 p-1 bg-white">{pageSetup.width} x {pageSetup.height}</div>
            <div className="flex-1 p-1 bg-white">{unit}</div>
            <div className="">
                {
                    pageSetup.orientation === "landscape"
                    ?<div className="w-12 h-6 bg-[#A8A8A8]"></div>
                    :<div className="w-6 h-10 bg-[#A8A8A8]"></div>
                }
            </div>
            <div className="flex-1 p-1 bg-white flex items-center gap-2">
                <p>{pageSetup.pages} Page</p>
            </div>
        </div>
     </div>
    )
}