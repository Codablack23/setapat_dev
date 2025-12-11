import { OrderDetailData } from "@/lib/interfaces";
import OrdersService from "@/services/OrdersService";
import { useState, useEffect, useCallback, useRef, useMemo } from "react";

interface Query {
  status?: string;
  page?: number;
  limit?: number;
}

const  initialQuery: Query = { status: "PENDING", limit: 20, page: 1 }

export default function useGetOrders() {
  // --- State ---
  const [query, setQuery] = useState<Query>(initialQuery);
  const [orders, setOrders] = useState<OrderDetailData[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [totalOrders, setTotalOrders] = useState(0);
  const [nextPage, setNextPage] = useState<number | null>(null);
  const loadingMoreRef = useRef(false);
  const loadedPagesRef = useRef<Set<number>>(new Set());
  const lastOrderRef = useRef<HTMLDivElement | null>(null)
  const [totalOrderAmount,setTotalOrderAmount] = useState(0)

  useEffect(() => {
  const limit = query.limit ?? 10;
  const loadedOrders = orders.length;

  // Calculate how many pages are remaining
  const remainingPages = Math.ceil((totalOrders - loadedOrders) / limit);

  // Determine the next page number
  const next = remainingPages > 0 ? (query.page ?? 1) + Math.floor(loadedOrders / limit) : null;

  console.log({next,totalOrders,loadedOrders})

  setNextPage(next);
}, [orders, query, totalOrders]);


  // --- Fetch first page ---
  const fetchOrders = useCallback(async () => {
    setLoading(true);
    loadedPagesRef.current.clear(); // reset loaded pages
    try {
      const res = await OrdersService.getOrders(query);

      if (res.data?.orders) {
        setOrders(res.data.orders);
        setTotalOrders(res.data.pagination?.total ?? res.data.orders.length);
      }
      if(res?.data?.orders_total){
        setTotalOrderAmount(res?.data?.orders_total)
      }

      const firstPage = query.page ?? 1;
      setNextPage(res.data?.pagination?.next_page ?? null);
      loadedPagesRef.current.add(firstPage);
    } finally {
      setLoading(false);
    }
  }, [query]);

  // --- Load more for infinite scroll ---
  const loadMore = useCallback(async () => {
    const pageToLoad = nextPage;

    if (
      !pageToLoad ||
      loadingMoreRef.current ||
      loadedPagesRef.current.has(pageToLoad)
    )
      return;

    loadingMoreRef.current = true;
    setLoadingMore(true);

    try {
      const res = await OrdersService.getOrders({ ...query, page: pageToLoad });

      if (res.data?.orders) {
        setOrders((prev) => [
          ...prev,
          ...res.data?.orders.filter(
            (order: OrderDetailData) => !prev.some((o) => o.id === order.id)
          ),
        ]);
        loadedPagesRef.current.add(pageToLoad);
        window.scrollBy(0,-200)
      }
    } finally {
      loadingMoreRef.current = false;
      setLoadingMore(false);
    }
  }, [query, nextPage]);

  // --- Fetch on mount or query change ---
  useEffect(() => {
    setOrders([]);
    setNextPage(null);
    fetchOrders();
  }, [fetchOrders]);

  // --- Scroll listener for infinite scroll ---
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        if (documentHeight - (scrollTop + windowHeight) < 700) {
          loadMore();
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loadMore]);

  // --- Memo: check if more pages exist ---
  const hasMore = useMemo(() => Boolean(nextPage), [nextPage]);

  return {
    refetch: fetchOrders,
    orders,
    totalOrders,
    loading,
    loadingMore,
    hasMore,
    totalOrderAmount,
    setQuery,
    lastOrderRef,
  };
}
