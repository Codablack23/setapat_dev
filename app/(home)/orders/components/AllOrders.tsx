import EmptyOrders from "./Empty"
import { Order } from "./order"
import { OrderDetailData } from "@/lib/interfaces"
import OrderTotal from "./OrderTotal"
interface Props{
    orders:OrderDetailData[],
    refetch:()=>void
}

export default function AllOrders(props: Props) {
    if(props.orders.length === 0) {
        return (
            <section className="px-4">
                <EmptyOrders/>
            </section>
        )
    }
    const totalPrice = props.orders.map(((item)=>item.amount)).reduce((a:number,b:number)=>a+b,0)

    return (
        <section>
            <div className="lg:px-4">
                {props
                .orders
                .sort((a,b)=>{
                    const dateA = new Date(a.createdAt).getTime()
                    const dateB = new Date(b.createdAt).getTime()

                    return dateB - dateA
                })
                .map((order:OrderDetailData)=>(
                    <Order refetch={props.refetch} key={order.order_id} order={order}/>
                ))}
            </div>
            <OrderTotal
                totalPrice={totalPrice.toLocaleString(undefined,{maximumFractionDigits: 2})}
                totalOrders={props.orders.length}
            />
        </section>
    )
}