import OrdersService from "@/services/OrdersService";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  BriefAttachment,
  Data,
  ErrorHandle,
  OrderDetail,
  PageSetUp,
  UseOrderDetailFunction,
} from "../interfaces";

export const useOrderDetails: UseOrderDetailFunction = () => {
  // Router and Navigation Hooks
  const pathName = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams();
  const orderId = params.oid as string;
  const stepParams = searchParams.get("step");

  // State Management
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

  // Navigation Helpers
  const nextStep = () => setStep((prev) => prev + 1);

  const goToStep = (_step: number) => {
    setStep(_step);
    router.push(`${pathName}?step=${_step}`);
  };

  // Data Updaters
  const updateDesignSamples = (_samples: string[]) => setDesignSamples(_samples);
  const updateDesignPreference = (_preferences: string[]) =>
    setDesignPreferences((prev) => [...prev, ..._preferences]);
  const updateDesignUploads = (_uploads: string[]) =>
    setDesignUploads((prev) => [...prev, ..._uploads]);
  const updateDesignExtras = (_extras: Data[]) => setDesignExtras(_extras);

  // Fetch order details
  useEffect(() => {
    const getOrder = async () => {
      const res = await OrdersService.getOrder(orderId);
      setLoading(false);

      if (res.status === "success") {
        const order = res.data?.order;
        setOrderDetail(order);

        // Set page setup sorted by page number
        setPageSetup(
          order.pageSetup
            ? order.pageSetup.sort(
                (page1: any, page2: any) => page1.pageNumber - page2.pageNumber
              )
            : []
        );

        if (order.designBrief) setDesignBrief(order.designBrief);
        if (order.designExtras) setDesignExtras(order.designExtras);

        if (order.designAssets) {
          const { designSamples: samples, images, preferences } =
            order.designAssets;

          if (samples?.length) setDesignSamples(samples);
          if (images) setDesignUploads(images);
          if (preferences) setDesignPreferences(preferences);
        }
      }
    };
    getOrder();
  }, [orderId]);

  // Sync step from URL
  useEffect(() => {
    if (parseFloat(stepParams as string)) {
      setStep(parseFloat(stepParams as string));
    }
  }, [stepParams]);

  // Track completed steps
  useEffect(() => {
    const updateCompletedSteps = () => {
      if (step === 2) setCompletedStep([1]);
      if (step === 3) setCompletedStep([1, 2]);
      if (step === 4) setCompletedStep([1, 2, 3]);
    };
    updateCompletedSteps();
  }, [step]);

  // Add or update design brief data
  const addDesignBrief = async (onError: ErrorHandle) => {
    setSubmitting(true);
    const response = await OrdersService.addDesignBrief(orderDetail?.order_id, {
      designBrief,
      briefAttachment,
      amount: orderDetail?.amount + designExtras.length * 1000,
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

  // Submit confidentiality selection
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

  // Hook return API
  return {
    step,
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
  };
};