import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { EDIT_FEE } from "@/lib/constants";
import { RevisionCountObject, Data, ResizeExtra } from "@/lib/interfaces";
import { useState, useContext, useEffect, useMemo, useCallback } from "react";
import useModal from "./useModal";
import usePayment from "./usePayment";
import { AuthContext } from "@/app/contexts/AuthContext";
import OrdersService from "@/services/OrdersService";
import { useAlert } from "@/app/contexts/Alert";
import { FlutterWaveResponse } from "flutterwave-react-v3/dist/types";
import { closePaymentModal } from "flutterwave-react-v3";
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
  const [editExtras, setEditExtras] = useState<ResizeExtra[]>([]);
  const [currentResize, setCurrentResize] = useState<ResizeExtra | null>(null);

   const getEditFee = useCallback((pageNumber:number)=>{

      if(!order) return EDIT_FEE;

      const pageSetup = order.pageSetup.find(page =>page.pageNumber == pageNumber)
      const designType  = getDesignTypeDetailsByName(pageSetup?.designType ?? "Flyer")

      if(!designType) return EDIT_FEE;
      const pricing = designPlans[order.designPackage as DesignPackage ?? "basic"].price[designType._class] ?? designPlans.basic.price.A
      return pricing * 0.25;
    },[order])

  // Set default revision count to 1 for each page
  useEffect(() => {
    if (order) {
      setRevisions(
        order.pageSetup.reduce((acc, item) => {
          acc[item.pageNumber.toString()] = 1;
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
  const updateDesignExtra = (extra: ResizeExtra) => {
    setEditExtras((prev) => [...prev, extra]);
  };

  // Delete a resize extra
  const handleDeleteExtra = (id: string) => {
    setEditExtras((prev) => prev.filter((item) => item.id !== id));
  };

  // When selecting a resize, open the form
  const handleSelectResize = (extraDetails: ResizeExtra & { page?: number }) => {
    const unit = extraDetails.baseUnit;
    const id = v4();
    setCurrentResize({ ...extraDetails, id, unit });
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
        ? [...order.pageSetup].sort(
          (page1, page2) => page1.pageNumber - page2.pageNumber
        )
        : [],
    [order]
  );

  // Compute total cost (revision + extra resizes)
  const total = useMemo(() => {
    const selectedRevisionsTotal = Object.entries(revisions)
      .filter(([key]) => selectedPage.includes(parseInt(key)))
      .reduce((acc, [key, val]) => acc + val, 0);

      const totalEditCost = selectedPage.reduce((acc,item)=>getEditFee(item),0)

    const resizeTotal = editExtras.reduce((acc, item) => acc + item.price, 0);
    return (selectedRevisionsTotal * totalEditCost) + resizeTotal;
  }, [revisions, selectedPage, editExtras,getEditFee]);


  const onFlutterWave = async (res: any) => {
    try {
      if (res?.status === "error") {
        return;
      }
      const response = await OrdersService.createEdit(order?.order_id ?? "", {
        resizeExtras: editExtras,
        revisions,
        amount: total,
        pages: selectedPage,
      });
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
    email:user?.email,
    publicKey:process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY ?? ""
  });

  const handleSubmit = async () => {
    startSubmitting()
    try {
      const response = await OrdersService.checkEditStatus(order?.order_id ?? "");
      if (response.status !== "success") {
        throw new Error(response.message)
      }
      makPayment({
        onClose:()=>stopSubmitting(),
        onSuccess:onFlutterWave
      });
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