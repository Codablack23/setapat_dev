"use client"
import DraftOrder from "./DraftOrder"
import { OrderDetailData } from "@/lib/interfaces"
import PendingOrder from "./PendingOrder"
import ProgressOrder from "./ProgressOrder"
import CompletedOrder from "./CompletedOrder"


interface Order{
  [key:string]:any
}


export function Order(props:{order:OrderDetailData}){
  const {order} = props

  if(order.completed) return <CompletedOrder order={order} />
  if(!order.deliveryDate || order.isDraft) return <DraftOrder order={order}/>;
  if(order.designer === null) return <PendingOrder order={order}/>;
  return <ProgressOrder order={order}/>
}