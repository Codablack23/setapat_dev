import CopyIcon from "@/app/icons/copy"
import { OrderDetailData } from "@/lib/interfaces"


interface Props{
    order:OrderDetailData,
    copyId:()=>void
}

export default function OrderNumber(props: Props){
    const { order } = props
    return (
        <div className="md:flex items-center gap-4">
            <div className="min-w-[148px]"><p className="font-semibold text-[10px] text-right sm:text-left sm:text-base">Order Number</p></div>
            <div className="bg-[#E3E3E3] rounded-md flex p-2 flex-1 items-center justify-between">
                <p className="text-[10px] sm:text-base md:text-lg">{order.order_id}</p>
                <button onClick={props.copyId} className="ml-6 sm:ml-4 md:ml-0">
                    <CopyIcon height={"28px"} width={"28px"}/>
                </button>
            </div>
        </div>
    )
}