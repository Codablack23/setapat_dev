import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { EDIT_FEE } from "@/lib/constants";
import { RevisionCountObject, Data } from "@/lib/interfaces";
import { useState, useContext, useEffect, useMemo, useCallback } from "react";
import useModal from "./useModal";
import usePayment from "./usePayment";
import { AuthContext } from "@/app/contexts/AuthContext";
import OrdersService from "@/services/OrdersService";
import { useAlert } from "@/app/contexts/Alert";
import { FlutterWaveResponse } from "flutterwave-react-v3/dist/types";
import { closePaymentModal } from "flutterwave-react-v3";

export default function useEditForm(){

  const {openAlert} = useAlert()
  const {user} = useContext(AuthContext)
  const [paymentOpen,openPayment,closePayment] = useModal(false)
  const [isSuccess,openSuccess,closeSuccess] = useModal(false)
  const [errorMessage,setErrorMessage] = useState("")
  const [submitting,startSubmitting,stopSubmitting] = useModal(false)
  const [resizeFormOpen, setResizeFormOpen] = useState(false);
  const { order, loading,refetch } = useContext(OrderDetailContext);
  const [selectedPage, setSelectedPage] = useState<number[]>([]);
  const [revisions, setRevisions] = useState<RevisionCountObject>({});
  const [editExtras, setEditExtras] = useState<Data[]>([]);
  const [currentResize, setCurrentResize] = useState<Data | null>(null);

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
  const updateDesignExtra = (extra: Data) => {
    setEditExtras((prev) => [...prev, extra]);
  };

  // Delete a resize extra
  const handleDeleteExtra = (id: number) => {
    setEditExtras((prev) => prev.filter((item) => item.id !== id));
  };

  // When selecting a resize, open the form
  const handleSelectResize = (extraDetails: Data & { page?: number }) => {
    const unit = extraDetails.defaultUnit;
    const id = editExtras.length + 1;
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
  }, [resizeFormOpen,paymentOpen]);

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

    const resizeTotal = editExtras.reduce((acc, item) => acc + item.price, 0);
    return selectedRevisionsTotal * EDIT_FEE + resizeTotal;
  }, [revisions, selectedPage, editExtras]);


  const onFlutterWave = async (res: FlutterWaveResponse) => {
        try {
            if (res.status === "error") {
            return;
        }
        closePaymentModal()
        const response = await OrdersService.createEdit(order?.order_id ?? "",{
            resizeExtras:editExtras,
            revisions,
            amount:total,
            pages:selectedPage,
        });
        if (response.status !== "success") {
            throw new Error(response.message)
        }
        openSuccess()
        refetch()

        } catch (error) {
            openAlert({
                alertType:"error",
                message:(error as Error).message ?? "An error occurred could not process your payments"
            })
        }
        finally{
            stopSubmitting()
        }
    };
  
    const makPayment = usePayment({
        amount: total,
        orderID: order?.order_id ?? "",
        userDetails: {
            email: user?.email,
            name: user?.name,
        },
        onClose: () => {},
        callBack: onFlutterWave,
    });
  
    const handleSubmit = async() => {
        startSubmitting()
        try {
            const response = await OrdersService.checkEditStatus(order?.order_id ?? "");
            if (response.status !== "success") {
                throw new Error(response.message)
            }
            makPayment();
        } catch (error) {
            stopSubmitting()
            openAlert({
                alertType:"error",
                message:(error as Error).message ?? "An error occured could not process your payment"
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
    closeResizeForm:useCallback(()=>setResizeFormOpen(false),[]),
    isSuccess,
    handleSubmit,
  }
}