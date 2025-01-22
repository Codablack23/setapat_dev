import ConfirmationModal from "@/app/(home)/components/ConfirmationModal"
import SetapatCheckBox from "@/app/(home)/components/SetapatCheckbox"
import Spinner from "@/app/(home)/components/Spinner"
import { OrderDetailContext } from "@/app/contexts/OrderContext"
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots"
import OrdersService from "@/services/OrdersService"
import { notification } from "antd"
import { useContext, useState } from "react"
import RateOrderForm from "./RateOrderForm"


export default function CompleteOrderButton() {

    const [loading,setLoading] = useState(false)
    const [notificationAPI, contextHolder] = notification.useNotification()

    const {order,completeOrder} = useContext(OrderDetailContext)
    const [modalShown, setModalShown] = useState(false)


    const handleMarkAsCompleted = () => {
        setModalShown(true)
    }

    const closeModal = () => setModalShown(false)

    const handleCompleteOrder = async () => {
        try{
            setLoading(true)
            const res = await OrdersService.completeOrder(order?.order_id as string)
            if (res.status == "failed") {
                notificationAPI.error({
                    message: "Could not Complete Order",
                    description: res.error_message ?? res.message
                })
                return;
            }
            completeOrder()
            closeModal()
        }
        finally{
            setLoading(false)
        }
    }

    const getCompleteOrderButtonClass  = () => {
        if(order?.completed){
            const className = "bg-[#333333] text-white"
            return className
        }

        return "bg-[#E3E3E3] text-[#333333]"
    }

    return (
        <>
            {contextHolder}
            {modalShown && (
                <ConfirmationModal
                    onCancel={closeModal}
                    onContinue={handleCompleteOrder}
                    title={order?.order_id}
                    description={<p>Are you sure you want <br /> to complete this order?</p>}
                    continueButton={
                        <button disabled={loading} onClick={handleCompleteOrder} className="h-12 disabled:opacity-50 sm:h-14 rounded-md bg-primary w-full flex items-center justify-center">
                            {loading
                            ?<Spinner/>
                            :<span>Continue</span>}
                        </button>
                    }
                />
            )}
            <div className={`${getCompleteOrderButtonClass()} px-4 mt-[7px] sm:mt-4 flex gap-4 items-center h-6 md:h-11 capitalize md:font-semibold`}>
                <SetapatCheckBox fillColor="#ffffff" checkColor="#333333" checked={order?.completed as boolean} onClick={handleMarkAsCompleted} />
                {
                    order?.completed
                    ?<p className="text-xs md:text-base">Marked as Completed</p>
                    :<p className="text-xs md:text-base">Mark as Completed</p>
                }
                <button className="ml-auto">
                    <ThreeDotsHorizontalIcon className="md:hidden" width={16} fillColor={order?.completed?"#ffffff":undefined} />
                    <ThreeDotsHorizontalIcon className="hidden md:inline-block" fillColor={order?.completed?"#ffffff":undefined}/>
                </button>
            </div>
            <p className="font-bold text-[10px] leading-3 sm:text-base mt-[7px] px-4">Automatically completes order after time elapse</p>
            <RateOrderForm/>
        </>
    )
}