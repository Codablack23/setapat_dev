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
import { DesignPage, OrderDetailData, ResizeExtra, ResizeExtraItem } from "@/lib/interfaces";
import { notification } from "antd";
import { Voucher } from "@/services/Voucher";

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
  const [newOrderId, setNewOrderId] = useState<string|null>(null);
  const [completedStep, setCompletedStep] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [voucher, setVoucher] = useState<Voucher | null>(null)
  const [designBrief, setDesignBrief] = useState("");
  const [orderDetail, setOrderDetail] = useState<OrderDetailData | null>(null);
  const [designExtras, setDesignExtras] = useState<ResizeExtraItem[]>([]);
  const [designSamples, setDesignSamples] = useState<string[]>([]);
  const [designPreference, setDesignPreferences] = useState<string[]>([])
  const [designUploads, setDesignUploads] = useState<string[]>([]);
  const [confidential, setConfidential] = useState(false);
  const [pageSetup, setPageSetup] = useState<DesignPage[]>([]);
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
  const updateDesignPreference = (_preferences: string[]) => setDesignPreferences(_preferences);
  const updateDesignUploads = (_uploads: string[]) => setDesignUploads(_uploads);
  const updateDesignExtras = (_extras: ResizeExtraItem[]) => setDesignExtras(_extras);

  // ─── Fetch Order Details ─────────────────────────────────────────
  useEffect(() => {
    const getOrder = async () => {
      setLoading(true);
      try {
        const res = await OrdersService.getOrder(orderId);

        if (res.status === "success" && res.data?.order) {
          const order = res.data?.order;

          setOrderDetail(order ?? null)

          // setOrderDetail(order);
          setBriefAttachment(order?.brief_attachments.map((item: any) => {
            return {
              name: item.name,
              type: item.type.toLowerCase(),
              fileSize: item.file_size,
              caption:item.caption,
              extension: item.extension,
              audio_length: item.audio_length,
              fileURL: item.file_url
            }
          }))
          const pages = order.pages.sort((a: Record<string, any>, b: Record<string, any>) => a.page_number - b.pageNumber) || []
          setPageSetup(pages);

          console.log(order?.resize_extras)

          if (order.design_brief) setDesignBrief(order.design_brief);
          if (order.resize_extras) setDesignExtras(order.resize_extras);

          if (order?.design_samples?.length) setDesignSamples(order.design_samples);
          if (order?.design_assets) setDesignUploads(order.design_assets);
          if (order?.design_preferences) setDesignPreferences(order.design_preferences);

        }
      }
      finally {
        setLoading(false)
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
    if (!orderDetail?.id) return;

    const payloadObj = {
      design_brief: designBrief,
      brief_attachments: briefAttachment.map((attachment) => {
        return {
          name: attachment.name,
          type: attachment.type.toUpperCase(),
          file_size: attachment.fileSize,
          caption:attachment.caption,
          extension: attachment.extension,
          audio_length: attachment.audioLength,
          file_url: attachment.fileURL

        }
      }),
      amount: orderDetail.amount + designExtras.length * 1000,


      resize_extras: designExtras.map((item) => ({
        design_type: item.design_type,
        page: item.page,
        design_page:item.order_page.page_number,
        unit: item.unit,
        price: item.price,
        width: item.width,
        height: item.height
      })),
      design_assets: designUploads,
      design_preference: designPreference,
      design_samples: designSamples
    };

    const payload = JSON.stringify(payloadObj);
    if (payload === lastSavedPayload.current) return;


    setSubmitting(true);
    await OrdersService.updateDesignBrief(orderDetail.id, payloadObj);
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
    orderDetail?.id,
  ]);

  // Memoized debounce function
  const debouncedUpdate = useMemo(() => lodash.debounce(updateDesignBrief, 5000), [updateDesignBrief]);


  const baseOrderAmount = useMemo(() => {

    if (orderDetail) {
      const order = orderDetail as OrderDetailData
      return order.pages.reduce((total, page) => {
        const designType = designTypes.find((dType) => dType.name.toLowerCase() == page.design_type.toLowerCase())

        if (designType) {
          const { _class } = getDesignTypeDetails(designType)
          const designPrice = designPlans[order.design_package.toLowerCase() as DesignPackage].price[_class]

          if(voucher?.type == "FLAT") return total + designPrice;
          return total + designPrice - (voucher ? ((parseFloat(voucher.amount) / 100) * designPrice) : 0)

        }

        const designPrice = designPlans[order.design_package as DesignPackage].price.A

        if(voucher?.type == "FLAT") return total + designPrice;

        return total + designPrice - (voucher ? ((parseFloat(voucher.amount) / 100) * designPrice) : 0)

      }, 0)
    }

    if(voucher?.type == "FLAT") return 5000

    return 5000 - (5000 - (voucher ? ((parseFloat(voucher.amount) / 100) * 5000) : 0));
  }, [orderDetail, voucher])

  const baseOrderWithoutDiscount = useMemo(() => {

    if (orderDetail) {
      const order = orderDetail as OrderDetailData
      return order.pages.reduce((total, page) => {
        const designType = designTypes.find((dType) => dType.name.toLowerCase() == page.design_type.toLowerCase())

        if (designType) {
          const { _class } = getDesignTypeDetails(designType)
          const designPrice = designPlans[order.design_package.toLowerCase() as DesignPackage].price[_class]


          return total + designPrice

        }

        const designPrice = designPlans[order.design_package.toLowerCase() as DesignPackage].price.A

        return total + designPrice

      }, 0)
    }

    return 5000 - (5000 - (voucher ? ((parseFloat(voucher.amount) / 100) * 5000) : 0));
  }, [orderDetail, voucher])


  const quickDeliveryAmount = useMemo(() => {
    return baseOrderWithoutDiscount * 0.25;
  }, [baseOrderWithoutDiscount])


  const amount = useMemo(() => {
    const total = (baseOrderAmount) + (designExtras.length * 1000)
    if (orderDetail?.quick_delivery) {
      return total + (baseOrderWithoutDiscount * 0.25)
    }
    return total;
  }, [designExtras, baseOrderAmount, baseOrderWithoutDiscount, orderDetail])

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

    if (!orderDetail) {
      notification.error({
        message: "Error",
        description: "Order does not exist"
      })
      return;
    }

    setSubmitting(true);

    const payloadObj = {
      design_brief: designBrief,
      brief_attachments: briefAttachment.map((attachment) => {
        return {
          name: attachment.name,
          type: attachment.type.toUpperCase(),
          file_size: attachment.fileSize,
          caption:attachment.caption,
          extension: attachment.extension,
          audio_length: attachment.audioLength,
          file_url: attachment.fileURL

        }
      }),
      amount: orderDetail?.amount + designExtras.length * 1000,


      resize_extras: designExtras.map((item) => ({
        design_type: item.design_type,
        design_page: item.order_page.page_number,
        page: item.page,
        unit: item.unit,
        price: item.price,
        width: item.width,
        height: item.height
      })),
      design_assets: designUploads,
      design_preference: designPreference,
      design_samples: designSamples
    };


    const response = await OrdersService.addDesignBrief(orderDetail?.id, payloadObj);
    setSubmitting(false);

    if (response.status === "success") {
      router.push(`/design-plan/one-off/order-details/${orderId}?step=2`);
    } else {
      onError(response);
    }
  };

  const submitDesignReview = async (onError: ErrorHandle) => {
    setSubmitting(true);

    console.log({ confidential })

    const response = await OrdersService.updateConfidentiality(orderDetail?.id ?? "", confidential);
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
    voucher,
    setVoucher,
    newOrderId,
    setNewOrderId,
    addDesignBrief,
    submitDesignReview,
    baseOrderAmount,
    amount,
  };
};
