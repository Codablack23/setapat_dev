import { OrderDetailData } from "@/lib/interfaces";
import OrdersService from "@/services/OrdersService";
import { useState, useMemo, useEffect } from "react";

export default function useGetOrders() {
    const [orders, setOrders] = useState<OrderDetailData[]>([])
    const [loading, setLoading] = useState(true)

    const fetchOrders = useMemo(() => async function fetchOrders() {
        try {
            const res = await OrdersService.getOrders()
            if (res.status !== "success") return;
            if (res.data == null) return;
            if (res.data?.orders) {
                setOrders(res.data.orders)
            }
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchOrders()
    }, [fetchOrders])

    
    return {
        refetch: fetchOrders,
        orders,
        loading,
    }
}