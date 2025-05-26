"use client"
import DraftOrder from "./DraftOrder"
import { OrderDetailData } from "@/lib/interfaces"
import PendingOrder from "./PendingOrder"
import EditOrder from "./EditOrder"
import ProgressOrder from "./ProgessOrder"
import CompletedOrder from "./CompletedOrder"


interface Props{
  order:OrderDetailData,
  refetch:()=>void,
}

export function Order(props:Props){
  const {order} = props

  if(!!order.activeEdit) return <EditOrder order={order}/>
  if(order.completed) return <CompletedOrder order={order} />
  if(!order.deliveryDate || order.isDraft) return <DraftOrder order={order} refetchOrders={props.refetch}/>;
  if(order.order_assignments.length > 0) return <ProgressOrder order={order}/>
  return <PendingOrder order={order}/>;
  
}