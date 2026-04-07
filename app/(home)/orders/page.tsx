/** @format */

"use client";

import React, { useCallback, useEffect, useState } from "react";
import OrdersLoader from "./components/OrdersLoader";
import OrdersTabHeader from "./components/OrdersTabHeader";
import AllOrders from "./components/AllOrders";
import OrderSearch from "./components/OrderSearch";
import { BackHeaderWithoutArrow } from "../components/shared/BackHeader";
import useGetOrders from "@/hooks/useGetOrders";
import { useRouter, useSearchParams } from "next/navigation";

export default function Page() {
  const {
    orders,
    loading,
    totalOrderAmount,
    refetch,
    setQuery,
    lastOrderRef,
    totalOrders,
    loadingMore,
  } = useGetOrders();

  const router = useRouter();
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState("pending");
  const [initialized, setInitialized] = useState(false); // prevent redirect loops

  const handleSearch = useCallback(
    (order_number: string) => {
      setQuery((prev) => ({
        ...prev,
        order_number,
      }));
    },
    [setQuery],
  );

  const handleSelectTab = useCallback(
    (tab: string) => {
      router.push(`/orders?status=${tab}`);
      setActiveTab(tab); // sync immediately for UI
    },
    [router],
  );

  // Sync URL status to internal state + query
  useEffect(() => {
    const status = searchParams.get("status");

    // Initial redirect if missing ?status
    if (!initialized) {
      if (!status) {
        router.replace("/orders?status=pending");
        return;
      }
      setInitialized(true);
    }

    if (status) {
      setActiveTab(status);

      // Only affect status, do NOT override other query values
      setQuery((prev) => ({
        ...prev,
        status: status === "pending" ? "PENDING" : undefined,
      }));
    }
  }, [searchParams, router, setQuery, initialized]);

  return (
    <div>
      <div className="mx-auto sm:max-w-[600px] md:max-w-[1126px] px-4">
        <BackHeaderWithoutArrow backButtonHidden title="Order Summary" />
      </div>

      <section className="mx-auto lg:max-w-[800px]">
        <div className="px-4">
          <OrdersTabHeader
            activeTab={activeTab}
            setActiveTab={handleSelectTab}
          />
          <OrderSearch searchOrder={handleSearch} />
        </div>

        {loading ? (
          <OrdersLoader />
        ) : (
          <AllOrders
            lastOrderRef={lastOrderRef}
            refetch={refetch}
            totalOrderAmount={totalOrderAmount}
            orders={orders}
            loadingMore={loadingMore}
            totalOrders={totalOrders}
          />
        )}
      </section>
    </div>
  );
}
