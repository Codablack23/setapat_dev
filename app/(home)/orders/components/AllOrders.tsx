/** @format */
"use client";
import EmptyOrders from "./Empty";
import { Order } from "./order";
import { OrderDetailData } from "@/lib/interfaces";
import OrderTotal from "./OrderTotal";
import { MutableRefObject, useCallback, useEffect, useRef, useState } from "react";
import OrdersLoader from "./OrdersLoader";
interface Props {
  orders: OrderDetailData[];
  refetch: () => void;
  loadingMore?: boolean;
  totalOrderAmount:number,
  totalOrders?: number;
  lastOrderRef:MutableRefObject<HTMLDivElement | null>
}

export default function AllOrders(props: Props) {
  if (props.orders.length === 0) {
    return (
      <section className="lg:px-4">
        <EmptyOrders />
      </section>
    );
  }
  const totalPrice = props.orders
    .map((item) => item.amount)
    .reduce((a: number, b: number) => a + b, 0);

  return (
    <section>
      <div>
        {props.orders
          .sort((a, b) => {
            const dateA = new Date(
              a.last_edited_at ?? a.started_at ?? a.created_at
            ).getTime();
            const dateB = new Date(
              b.last_edited_at ?? b.started_at ?? b.created_at
            ).getTime();

            return dateB - dateA;
          })
          .map((order: OrderDetailData,index) => (
            <div key={order.id} ref={index === props.orders.length - 1 ? props.lastOrderRef : null}>
				<Order refetch={props.refetch} key={order.order_id} order={order} />
			</div>
          ))}
        {props.loadingMore && <OrdersLoader />}
      </div>
      <OrderTotal
        totalPrice={props.totalOrderAmount?.toLocaleString() ?? totalPrice.toLocaleString(undefined, {
          maximumFractionDigits: 2,
        })}
        totalOrders={props.totalOrders ?? props.orders.length}
      />
    </section>
  );
}
