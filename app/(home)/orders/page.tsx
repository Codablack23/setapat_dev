"use client"
import React, { useContext, useEffect, useState } from "react"
import { OrdersContext } from "../../contexts/OrdersContext"
import OrdersLoader from "./components/OrdersLoader"
import EmptyOrders from "./components/Empty"
import OrdersTabHeader from "./components/OrdersTabHeader"
import OrderTotal from "./components/OrderTotal"
import AllOrders from "./components/AllOrders"
import OrderSearch from "./components/OrderSearch"
import Header from "../cart/components/header"
import { OrderDetailData } from "@/lib/interfaces"

interface OrderData {
    [key: string]: any
}

export default function Page() {
    const [totalOrders, setTotalOrders] = useState<OrderDetailData[]>([])
    const { orders, loading } = useContext(OrdersContext)
    const [activeTab, setActiveTab] = useState("pending")
    const [searchQuery, setSearchQuery] = useState("")


    useEffect(() => {
        function getOrders() {
            if (activeTab === "pending") return orders.filter((order: OrderData) => order.orderStatus === activeTab && !order.completed);
            if (activeTab === "billing") return []
            return orders
        }
        const updatedOrders = getOrders()
        setTotalOrders(updatedOrders)
    }, [orders, activeTab])

    const getSearchedOrders = () => totalOrders.length > 0 ? totalOrders.filter((order: OrderData) => order.order_id.toLowerCase().includes(searchQuery)) : totalOrders
    const allOrders = getSearchedOrders()

    return (
        <>
            <div className="px-4 lg:px-1">
                <Header title="Order Summary" />
            </div>
            <section className="order-container">
                <div className="px-4">
                    <OrdersTabHeader activeTab={activeTab} setActiveTab={setActiveTab} />
                    <OrderSearch searchOrder={setSearchQuery} />
                </div>
                {loading ? <OrdersLoader /> : <AllOrders orders={allOrders} />}
            </section>
        </>
    )
}