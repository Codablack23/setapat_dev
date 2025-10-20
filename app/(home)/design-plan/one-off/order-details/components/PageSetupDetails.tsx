import { useContext } from "react"
import { generateFullUnit} from "../../lib/utils"
import { OrderDetailsContext } from "../../context/OrderDetailsContext"


export default function PageSetupDetails(){
    const {pageSetup:pages} = useContext(OrderDetailsContext)
    const pageSetup = pages[0]
    return(
        <div className="flex items-center gap-2 p-2 bg-gray-100 mb-8">
        <div className="flex-1 bg-white p-1 text-gray-400 text-xs">{pageSetup.paper_type}</div>
        <div className="flex-1 bg-white p-1 text-gray-400 text-xs">{pageSetup.height} x {pageSetup.width}</div>
        <div className="flex-1 bg-white p-1 text-gray-400 text-xs">{generateFullUnit(pageSetup.unit)}</div>
        <div className="flex-1 flex items-center gap-2 bg-white p-1 text-gray-400 text-xs">
            {pageSetup.orientation.toLowerCase() === "portrait"
            ?<div className="w-5 h-7 bg-gray-400"></div>
            :<div className="w-7 h-5 bg-gray-400"></div>
            }
            {pageSetup.page_number} Page
        </div>
    </div>
    )
}