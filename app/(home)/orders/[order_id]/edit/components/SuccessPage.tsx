import { OrderDetailContext } from "@/app/contexts/OrderContext"
import Link from "next/link";
import { useContext } from "react"

export default function SuccessPage() {
    const { order } = useContext(OrderDetailContext)

    if (!order) return null;

    return (
        <div className="flex max-w-[1126px] mx-auto px-4 items-center justify-center h-[80vh] md:h-screen">
            <div className="flex-1 max-w-[500px]">
                <div className="">
                    <div className="p-2 text-center text-white rounded-md min-h-[274px] bg-setapat-black md:bg-black px-10 md:px-12">
                        <p className="text-base inline sm:text-2xl py-2 border-b border-[#FFFCFC]">
                            {order?.order_id}
                        </p>
                        <div className="max-w-xs mx-auto">
                            <p className="lg:my-4 my-[8px] font-normal text-sm sm:text-base">
                                Hi, your order has been confirmed and is been forwarded for
                                processing. Click on the button to view your order in the order
                                summary section of your cart.
                            </p>
                            <p className="my-4 mt-4 text-sm sm:text-base">
                                Thank you for choosing us!
                            </p>
                            <Link href={`/orders/${order?.order_id}`}>
                                <button className="w-10/12 md:w-full text-black bg-white rounded-md mt-4 lg:my-4 h-[48px] text-base sm:text-lg">
                                    View Order
                                </button>
                            </Link>
                        </div>
                    </div>
                    <Link href={`/design-plan/one-off`}>
                        <button className="w-full p-2 py-3 my-4 text-base text-white rounded-md bg-setapat-black sm:text-lg">
                            Order another <span className="font-bold">Design</span>
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    )
}