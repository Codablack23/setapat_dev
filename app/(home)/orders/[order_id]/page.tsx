"use client";
import OrderDetailLoader from "./components/Loader";
import OrderDetails from "./components/OrderDetails";
import { BackHeader2 } from "../../components/shared/BackHeader";
import ChatProvider from '@/app/contexts/ChatContext';
import OrderDetailContextProvider, { OrderDetailContext } from "@/app/contexts/OrderContext";
import { useContext } from "react";
import CompletedOrderDetails from '../components/CompletedOrderDetails';


function OrderDetailPage(){
  const {loading,order} = useContext(OrderDetailContext)
  if(loading || order === null){
    return <OrderDetailLoader/>
  }
  if(order.completed && order.orderReviews.length > 0){
    return(
      <section className="px-4 pb-20">
        <BackHeader2 title="Order History"/>
        <CompletedOrderDetails/>
      </section>
    )
  }
  return (
    <section className="px-4 pb-20">
      <BackHeader2 title="Order Summary"/>
      <OrderDetails/>
    </section>
  )
}

export default function Page(){
    return (
      <OrderDetailContextProvider>
        <ChatProvider>
          <OrderDetailPage/>
        </ChatProvider>
      </OrderDetailContextProvider>
    )
}