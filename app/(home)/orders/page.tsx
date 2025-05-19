/** @format */

"use client";
import React, { useContext, useEffect, useState } from "react";
import { OrdersContext } from "../../contexts/OrdersContext";
import OrdersLoader from "./components/OrdersLoader";
import OrdersTabHeader from "./components/OrdersTabHeader";
import AllOrders from "./components/AllOrders";
import OrderSearch from "./components/OrderSearch";
import Header from "../cart/components/header";
import { OrderDetailData } from "@/lib/interfaces";
import { BackHeader2 } from "../components/shared/BackHeader";

interface OrderData {
	[key: string]: any;
}

export default function Page() {
	const [totalOrders, setTotalOrders] = useState<OrderDetailData[]>([]);
	const { orders, loading } = useContext(OrdersContext);
	const [activeTab, setActiveTab] = useState("pending");
	const [searchQuery, setSearchQuery] = useState("");

	useEffect(() => {
		function getOrders() {
			if (activeTab === "pending")
				return orders.filter(
					(order: OrderData) =>
						order.orderStatus === activeTab && !order.completed,
				);
			if (activeTab === "billing") return [];
			return orders;
		}
		const updatedOrders = getOrders();
		setTotalOrders(updatedOrders);
	}, [orders, activeTab]);

	const getSearchedOrders = () =>
		totalOrders.length > 0
			? totalOrders.filter((order: OrderData) =>
					order.order_id.toLowerCase().includes(searchQuery),
			  )
			: totalOrders;
	const allOrders = getSearchedOrders();

	return (
		<div >
			<div className="mx-auto sm:max-w-[600px] md:max-w-[1126px] px-4">
				<BackHeader2 backButtonHidden title="Order Summary" />
			</div>
			<section className="mx-auto lg:max-w-[600px]">
				<div className="px-4">
					<OrdersTabHeader activeTab={activeTab} setActiveTab={setActiveTab} />
					<OrderSearch searchOrder={setSearchQuery} />
				</div>
				{loading ? <OrdersLoader /> : <AllOrders orders={allOrders} />}
			</section>
		</div>
	);
}
