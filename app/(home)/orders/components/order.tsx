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

  if(order.status == "EDIT") return <EditOrder order={order}/>
  if(order.status === "COMPLETED") return <CompletedOrder order={order} />
  if(order.status == "DRAFT") return <DraftOrder order={order} refetchOrders={props.refetch}/>;
  if(order.status === "IN_PROGRESS") return <ProgressOrder order={order}/>
  return <PendingOrder order={order}/>;
  
}