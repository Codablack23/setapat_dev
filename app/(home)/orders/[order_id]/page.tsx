"use client";
import OrderDetailLoader from "./components/Loader";
import OrderDetails from "./components/OrderDetails";
import ChatProvider, { ChatContext } from '@/app/contexts/ChatContext';
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { useContext } from "react";
import CompletedOrderDetails from '../components/CompletedOrderDetails';
import EditedOrderDetails from "./components/EditedOrder";
import NotFoundErrorPage from "@/app/setapat-components/NotFoundError";


function OrderDetailPage() {
  const { loading, order } = useContext(OrderDetailContext)

  if (loading) {
    return <OrderDetailLoader />
  }

  if (!order) {
    return (
      <NotFoundErrorPage />
    );
  }
  // if (order?.activeEdit && (order?.activeEdit?.status !== "COMPLETED")) {
  //   return (
  //     <div className="px-4 mx-auto sm:max-w-[600px] md:max-w-[1126px] pb-20">
  //       <EditedOrderDetails currentEdit={order.activeEdit} />
  //     </div>
  //   )
  // }

  if (order?.status == "COMPLETED") {
    return (
      <section className="mx-auto sm:max-w-[600px] md:max-w-[1126px] px-4 pb-20">
        <CompletedOrderDetails />
      </section>
    )
  }
  return (
    <section className="px-4 mx-auto sm:max-w-[600px] md:max-w-[1126px] pb-20">
      <OrderDetails />
    </section>
  )
}

export default function Page() {
  return (
    <OrderDetailPage />
  )
}