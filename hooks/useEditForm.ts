import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { EDIT_FEE } from "@/lib/constants";
import { RevisionCountObject, Data, ResizeExtra, ResizeExtraItem } from "@/lib/interfaces";
import { useState, useContext, useEffect, useMemo, useCallback } from "react";
import useModal from "./useModal";
import { AuthContext } from "@/app/contexts/AuthContext";
import OrdersService from "@/services/OrdersService";
import { useAlert } from "@/app/contexts/Alert";
import { usePaystackPayment } from "react-paystack";
import { designPlans } from "@/app/constants/design-plans";
import { getDesignTypeDetailsByName } from "@/app/constants/designTypes";
import { DesignPackage } from "@/app/contexts/one-off-order/interface";
import { v4 } from "uuid";



export default function useEditForm() {

  const { openAlert } = useAlert()
  const { user } = useContext(AuthContext)
  const [paymentOpen, openPayment, closePayment] = useModal(false)
  const [isSuccess, openSuccess, closeSuccess] = useModal(false)
  const [submitting, startSubmitting, stopSubmitting] = useModal(false)
  const [resizeFormOpen, setResizeFormOpen] = useState(false);
  const { order, loading, refetch } = useContext(OrderDetailContext);
  const [selectedPage, setSelectedPage] = useState<number[]>([1]);
  const [revisions, setRevisions] = useState<RevisionCountObject>({});
  const [editExtras, setEditExtras] = useState<ResizeExtraItem[]>([]);
  const [currentResize, setCurrentResize] = useState<ResizeExtraItem | null>(null);
  const [paymentMade, setPaymentMade] = useState(false)

  const getEditFee = useCallback((pageNumber: number) => {

    if (!order) return EDIT_FEE;

    const pageSetup = order.pages.find(page => page.page_number == pageNumber)
    const designType = getDesignTypeDetailsByName(pageSetup?.design_type ?? "Flyer")

    if (!designType) return EDIT_FEE;
    const pricing = designPlans[order.design_package.toLowerCase() as DesignPackage ?? "basic"].price[designType._class] ?? designPlans.basic.price.A
    return pricing * 0.25;
  }, [order])

  // Set default revision count to 1 for each page
  useEffect(() => {
    if (order) {
      setRevisions(
        order.pages.reduce((acc, item) => {
          acc[item.page_number.toString()] = 1;
          return acc;
        }, {} as RevisionCountObject)
      );
    }
  }, [order]);

  // Handle page selection toggling
  const selectPage = (currentPage: number) => {
    setSelectedPage((prev) =>
      prev.includes(currentPage)
        ? prev.filter((page) => page !== currentPage)
        : [...prev, currentPage]
    );
  };

  // Increment revision count if the page is selected
  const increaseRevision = (page: string) => {
    if (!selectedPage.includes(parseInt(page))) return;
    setRevisions((prev) => ({
      ...prev,
      [page]: prev[page] + 1,
    }));
  };

  // Handle updating of a design extra
  const updateDesignExtra = (extra: ResizeExtraItem) => {
    setEditExtras((prev) => [...prev, extra]);
  };

  // Delete a resize extra
  const handleDeleteExtra = (id: string) => {
    setEditExtras((prev) => prev.filter((item) => item.id !== id));
  };

  // When selecting a resize, open the form
  const handleSelectResize = (extraDetails: ResizeExtraItem & { page?: number }) => {
    const id = v4();
    setCurrentResize({ ...extraDetails, id, });
    setResizeFormOpen(true);
  };


  // Redirect to orders if no data is found
  useEffect(() => {
    if (!loading && !order) {
      window.location.assign("/orders");
    }
  }, [order, loading]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [resizeFormOpen, paymentOpen]);

  const allPages = useMemo(
    () =>
      order
        ? [...order.pages].sort(
          (page1, page2) => page1.page_number - page2.page_number
        )
        : [],
    [order]
  );

  // Compute total cost (revision + extra resizes)
  const total = useMemo(() => {
    const selectedRevisionsTotal = Object.entries(revisions)
      .filter(([key]) => selectedPage.includes(parseInt(key)))
      .reduce((acc, [key, val]) => acc + val, 0);

    const totalEditCost = selectedPage.reduce((acc, item) => getEditFee(item), 0)

    const resizeTotal = editExtras.reduce((acc, item) => acc + item.price, 0);
    return (selectedRevisionsTotal * totalEditCost) + resizeTotal;
  }, [revisions, selectedPage, editExtras, getEditFee]);



  const editRequest = useMemo(() => {
    const pages = selectedPage.map(item => {
      return {
        page: item,
        revisions: revisions[item.toString()],
        price: getEditFee(item),
        page_resizes: editExtras
          .filter(extra => extra?.order_page?.page_number == item)
          .map((resize) => ({
            unit: resize.unit,
            page: resize.page,
            amount: resize.price,
            height: resize.height,
            width: resize.width,
            design_type: resize.design_type
          }))
      }
    })

    // Calculate delivery time: base time + (1 hour per resize)
    // Base time: 6hrs for quick delivery OR package time (Basic=24, Standard=21, Premium=18)
    const resizeCount = editExtras.length;
    let baseDeliveryTime: number;
    
    if (order?.quick_delivery) {
      baseDeliveryTime = 6; // Quick delivery base is 6 hours
    } else {
      // Get package delivery time based on design package
      const packageKey = order?.design_package?.toLowerCase() as DesignPackage;
      baseDeliveryTime = designPlans[packageKey]?.deliveryTime ?? 24; // Default to basic (24hrs)
    }
    
    return { pages }
  }, [selectedPage, revisions, editExtras, getEditFee])


  const onFlutterWave = async (res: any) => {
    try {
      if (res?.status === "error") {
        return;
      }

      setPaymentMade(true)

      console.log({ editExtras, total, revisions, selectPage })

      const response = await OrdersService.createEdit(order?.id as string, editRequest);
      if (response.status !== "success") {
        throw new Error(response.message)
      }
      openSuccess()
      refetch()

    } catch (error) {
      openAlert({
        alertType: "error",
        message: (error as Error).message ?? "An error occurred could not process your payments"
      })
    }
    finally {
      stopSubmitting()
    }
  };

  const makPayment = usePaystackPayment({
    amount: total * 100,
    reference: (new Date()).getTime().toString(),
    email: user?.email,
    publicKey: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY ?? ""
  });

  const handleSubmit = async () => {
    startSubmitting()
    try {
      const response = await OrdersService.checkEditStatus(order?.id ?? "");
      if (response.status !== "success") {
        throw new Error(response.message)
      }

      if (paymentMade) {
        const response = await OrdersService.createEdit(order?.id as string, editRequest);
        if (response.status !== "success") {
          throw new Error(response.message)
        }
        openSuccess()
        refetch()
      } else {
        makPayment({
          onClose: () => stopSubmitting(),
          onSuccess: onFlutterWave
        });
      }


    } catch (error) {
      stopSubmitting()
      openAlert({
        alertType: "error",
        message: (error as Error).message ?? "An error occured could not process your payment"
      })
    }
  };

  return {
    revisions,
    editExtras,
    handleDeleteExtra,
    total,
    selectPage,
    selectedPage,
    allPages,
    handleSelectResize,
    updateDesignExtra,
    order,
    increaseRevision,
    setResizeFormOpen,
    resizeFormOpen,
    currentResize,
    setCurrentResize,
    paymentOpen,
    closePayment,
    openPayment,
    submitting,
    closeResizeForm: useCallback(() => setResizeFormOpen(false), []),
    isSuccess,
    handleSubmit,
    loadingOrder: loading,
  }
}