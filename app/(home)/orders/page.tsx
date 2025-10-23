/** @format */

"use client";
import React, { useMemo, useState } from "react";
import OrdersLoader from "./components/OrdersLoader";
import OrdersTabHeader from "./components/OrdersTabHeader";
import AllOrders from "./components/AllOrders";
import OrderSearch from "./components/OrderSearch";
import Header from "../cart/components/header";
import { OrderDetailData } from "@/lib/interfaces";
import {
	BackHeader2,
	BackHeaderWithoutArrow,
} from "../components/shared/BackHeader";
import useGetOrders from "@/hooks/useGetOrders";

export default function Page() {
	const { orders, loading, refetch } = useGetOrders();
	const [activeTab, setActiveTab] = useState("pending");
	const [searchQuery, setSearchQuery] = useState("");

	const totalOrders = useMemo(() => {
		if (activeTab === "pending") {
			return orders.filter((order: OrderDetailData) => {
				const isActiveEdit = order.status == "EDIT";
				const isPending = order.status === "PENDING";
				const isIncomplete = order.status != "COMPLETED";
				return isActiveEdit || isPending || isIncomplete;
			});
		}
		if (activeTab === "billing") return [];
		return orders;
	}, [orders, activeTab]);

	const allOrders = useMemo(() => {
		if (totalOrders.length === 0) return totalOrders;
		return totalOrders.filter((order) =>
			order.order_id.toLowerCase().includes(searchQuery),
		);
	}, [totalOrders, searchQuery]);

	return (
		<div>
			<div className="mx-auto sm:max-w-[600px] md:max-w-[1126px] px-4">
				<BackHeaderWithoutArrow backButtonHidden title="Order Summary" />
			</div>
			<section className="mx-auto lg:max-w-[800px]">
				<div className="px-4">
					<OrdersTabHeader activeTab={activeTab} setActiveTab={setActiveTab} />
					<OrderSearch searchOrder={setSearchQuery} />
				</div>
				{loading ? (
					<OrdersLoader />
				) : (
					<AllOrders refetch={refetch} orders={allOrders} />
				)}
			</section>
		</div>
	);
}
