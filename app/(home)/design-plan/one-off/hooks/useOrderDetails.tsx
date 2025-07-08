import OrdersService from "@/services/OrdersService";
import { useParams, usePathname, useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import lodash from "lodash";
import {
  BriefAttachment,
  Data,
  ErrorHandle,
  OrderDetail,
  OrderDetailsObject,
  PageSetUp,
  UseOrderDetailFunction,
} from "../interfaces";
import { designPlans, designTypes } from "@/app/constants";
import { getDesignTypeDetails } from "@/app/constants/designTypes";
import { DesignPackage } from "@/app/contexts/one-off-order/interface";
import { OrderDetailData } from "@/lib/interfaces";

export const useOrderDetails: UseOrderDetailFunction = () => {
  // ─── Routing & Params ─────────────────────────────────────────────
  const pathName = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams();
  const orderId = params.oid as string;
  const stepParams = searchParams.get("step");

  // ─── State ────────────────────────────────────────────────────────
  const [step, setStep] = useState(1);
  const [completedStep, setCompletedStep] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [designBrief, setDesignBrief] = useState("");
  const [orderDetail, setOrderDetail] = useState<OrderDetail | null>(null);
  const [designExtras, setDesignExtras] = useState<Data[]>([]);
  const [designSamples, setDesignSamples] = useState<string[]>([]);
  const [designPreference, setDesignPreferences] = useState<string[]>([]);
  const [designUploads, setDesignUploads] = useState<string[]>([]);
  const [confidential, setConfidential] = useState(false);
  const [pageSetup, setPageSetup] = useState<PageSetUp[]>([]);
  const [briefAttachment, setBriefAttachment] = useState<BriefAttachment[]>([]);

  const lastSavedPayload = useRef<string>(""); // Prevents unnecessary API calls

  // ─── Step Navigation ──────────────────────────────────────────────
  const nextStep = () => setStep((prev) => prev + 1);
  const goToStep = (_step: number) => {
    setStep(_step);
    router.push(`${pathName}?step=${_step}`);
  };

  // ─── Updaters ─────────────────────────────────────────────────────
  const updateDesignSamples = (_samples: string[]) => {
    console.log(_samples)
    setDesignSamples(_samples)
  };
  const updateDesignPreference = (_preferences: string[]) =>setDesignPreferences(_preferences);
  const updateDesignUploads = (_uploads: string[]) => setDesignUploads(_uploads);
  const updateDesignExtras = (_extras: Data[]) => setDesignExtras(_extras);

  // ─── Fetch Order Details ─────────────────────────────────────────
  useEffect(() => {
    const getOrder = async () => {
      setLoading(true);
      const res = await OrdersService.getOrder(orderId);
      setLoading(false);

      if (res.status === "success") {
        const order = res.data?.order;
        setOrderDetail(order);
        setBriefAttachment(order.briefAttachments)

        setPageSetup(order?.pageSetup.sort((a:PageSetUp, b:PageSetUp) => a.pageNumber - b.pageNumber) || []);

        if (order.designBrief) setDesignBrief(order.designBrief);
        if (order.designExtras) setDesignExtras(order.designExtras);

        if (order.designAssets) {
          const { designSamples: samples, images, preferences } = order.designAssets;
          if (samples?.length) setDesignSamples(samples);
          if (images) setDesignUploads(images);
          if (preferences) setDesignPreferences(preferences);
        }
      }
    };
    getOrder();
  }, [orderId]);

  // ─── Sync Step From URL ──────────────────────────────────────────
  useEffect(() => {
    const stepFromURL = parseFloat(stepParams as string);
    if (!isNaN(stepFromURL)) setStep(stepFromURL);
  }, [stepParams]);

  // ─── Track Completed Steps ───────────────────────────────────────
  useEffect(() => {
    const updateCompletedSteps = () => {
      if (step === 2) setCompletedStep([1]);
      if (step === 3) setCompletedStep([1, 2]);
      if (step === 4) setCompletedStep([1, 2, 3]);
    };
    updateCompletedSteps();
  }, [step]);

  // ─── Draft-Saving Logic ──────────────────────────────────────────
  const updateDesignBrief = useCallback(async () => {
    if (!orderDetail?.order_id) return;

    const payloadObj = {
      designBrief,
      briefAttachment,
      amount: orderDetail.amount + designExtras.length * 1000,
      designExtras,
      designAssets: {
        images: designUploads,
        preferences: designPreference,
        designSamples,
      },
    };

    const payload = JSON.stringify(payloadObj);
    if (payload === lastSavedPayload.current) return;

    setSubmitting(true);
    await OrdersService.addDesignBrief(orderDetail.order_id, payloadObj);
    lastSavedPayload.current = payload;
    setSubmitting(false);
  }, [
    briefAttachment,
    designBrief,
    designExtras,
    designPreference,
    designSamples,
    designUploads,
    orderDetail?.amount,
    orderDetail?.order_id,
  ]);

  // Memoized debounce function
  const debouncedUpdate = useMemo(() => lodash.debounce(updateDesignBrief, 1000), [updateDesignBrief]);


   const baseOrderAmount = useMemo(()=>{

    if(orderDetail){
      const order = orderDetail as OrderDetailData
      return order.pageSetup.reduce((total,page)=>{
        const designType = designTypes.find((dType)=>dType.name.toLowerCase() == page.designType.toLowerCase())

        if(designType){
          const {_class} = getDesignTypeDetails(designType)
          const designPrice = designPlans[order.designPackage as DesignPackage].price[_class]

          return total + designPrice

        }

        const designPrice = designPlans[order.designPackage as DesignPackage].price.A

        return total + designPrice

      },0)
    }

    return 5000;
  },[orderDetail])

  
  const quickDeliveryAmount = useMemo(()=>{
    return baseOrderAmount * 0.25;
  },[baseOrderAmount])


  const amount = useMemo(()=>{
      const total = (baseOrderAmount) + (designExtras.length * 1000)
      if(orderDetail?.quickDelivery){
        return total + (baseOrderAmount * 0.25)
      }
      return total;
  },[designExtras,baseOrderAmount,orderDetail])

  // Auto-save on relevant state changes
  useEffect(() => {
    debouncedUpdate();

    return () => {
      debouncedUpdate.cancel();
    };
  }, [
    designBrief,
    debouncedUpdate,
    briefAttachment,
    designExtras,
    designUploads,
    designPreference,
    designSamples,
  ]);

 

  // ─── Manual Submit Handlers ───────────────────────────────────────
  const addDesignBrief = async (onError: ErrorHandle) => {
    setSubmitting(true);
    const response = await OrdersService.addDesignBrief(orderDetail?.order_id, {
      designBrief,
      briefAttachment,
      amount,
      designExtras,
      designAssets: {
        images: designUploads,
        preferences: designPreference,
        designSamples,
      },
    });
    setSubmitting(false);

    if (response.status === "success") {
      router.push(`/design-plan/one-off/order-details/${orderId}?step=2`);
    } else {
      onError(response);
    }
  };

  const submitDesignReview = async (onError: ErrorHandle) => {
    setSubmitting(true);
    const response = await OrdersService.update(orderDetail?.order_id, {
      confidential,
    });
    setSubmitting(false);

    if (response.status === "success") {
      router.push(`/design-plan/one-off/order-details/${orderId}?step=3`);
    } else {
      onError(response);
    }
  };

  // ─── Return Hook API ─────────────────────────────────────────────
  return {
    step,
    quickDeliveryAmount,
    nextStep,
    goToStep,
    completedStep,
    submitting,
    loading,
    orderDetail,
    designBrief,
    setDesignBrief,
    designExtras,
    updateDesignExtras,
    designSamples,
    updateDesignSamples,
    designPreference,
    updateDesignPreference,
    designUploads,
    updateDesignUploads,
    confidential,
    setConfidential,
    pageSetup,
    briefAttachment,
    setBriefAttachment,
    addDesignBrief,
    submitDesignReview,
    baseOrderAmount,
    amount,
  };
};
