/** @format */
"use client";
import VoucherProvider, { Voucher } from "@/services/Voucher";
import { Image, Space, Input, notification } from "antd";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { DateTime } from "luxon";
import Spinner from "@/app/(home)/components/Spinner";

interface VoucherTextProps {
  loading: boolean;
  isError?: boolean;
  voucher: Voucher | null;
  error: string;
}

function VoucherText({
  loading = false,
  voucher,
  isError,
  error,
}: VoucherTextProps) {
  if (loading)
    return (
      <p className="leading-6 text-[10px] sm:leading-6 sm:text-sm text-setapat-black">
        <i>Loading Voucher Details</i>
      </p>
    );
  if (!voucher || isError) return <p className="text-[#FC0101] italic leading-6 text-[10px] sm:leading-6 sm:text-sm">{error}</p>;

  const uses = voucher?.used_discounts?.length ?? 0;
  const maxUses = voucher?.max_use ?? 2;
  const month = DateTime.now().monthLong;
  const year = DateTime.now().year;

  const availableBalance = parseFloat(voucher.amount) - voucher.used_discount_amount

  if(voucher.type == "FLAT"){
    return (
      <div className="flex  items-center">
      <p className="text-setapat-black leading-4 text-[10px] sm:leading-6 sm:text-base">
        {availableBalance.toLocaleString()}/{parseFloat(voucher.amount).toLocaleString()} Left
      </p>
      <p className="ml-auto text-setapat-black leading-4 text-[10px] sm:leading-6 sm:text-base">
        Amount
      </p>
    </div>
    )
  }

  return (
    <div className="flex  items-center">
      <p className="text-setapat-black leading-4 text-[10px] sm:leading-6 sm:text-base">
        {uses}/{maxUses} Left in {month} {year}
      </p>
      <p className="ml-auto text-setapat-black leading-4 text-[10px] sm:leading-6 sm:text-base">
        {voucher?.amount}
        {voucher?.type == "PERCENTAGE" ? "%" : ""}
      </p>
    </div>
  );
}

export default function PaymentMethods() {
  const { voucher,setVoucher, orderDetail } = useContext(OrderDetailsContext);
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [fetchingDiscount, setFetchingDiscount] = useState(false);
  const [voucherDetails, setVoucherDetails] = useState<Voucher | null>(null);

  const handleValidateCode = useCallback(async () => {
    setLoading(true);
    try {
      const res = await VoucherProvider.applyVoucher(
        code,
        orderDetail?.id as string
      );
      console.log(res);
      if (res?.status !== "success" && !res?.data?.voucher) {
        throw new Error(
          res?.message ?? "An error occured could not validate voucher"
        );
      }
      if (voucherDetails) {
        setVoucher(voucherDetails);
      }
    } catch (error) {
      notification.error({
        message: "Error",
        description:
          (error as Error)?.message ??
          "An error occured could not validate voucher",
      });
    } finally {
      setLoading(false);
    }
  }, [code, orderDetail, setVoucher,voucherDetails]);

  const handleValidateVoucher = useCallback(async () => {
    setFetchingDiscount(true);
    setIsError(false);

    try {
      const res = await VoucherProvider.validateVoucher(code);
      if (res?.status !== "success" && !res?.data?.voucher) {
        setErrorMessage(
          res?.message ?? "An error occurred could not validate voucher"
        );
        setIsError(true);
        return;
      }
      if (res?.data?.voucher) {
        setVoucherDetails(res?.data?.voucher);
        setIsError(false);
      }
    } catch (error) {
      setIsError(false);
      setErrorMessage(
        (error as Error)?.message ??
          "An error occurred could not validate voucher"
      );
    } finally {
      setFetchingDiscount(false);
    }
  }, [code]);

  const removeDiscount=()=>{
    setVoucher(null)
  }

  useEffect(() => {
    if (!code) return;
    const timeout = setTimeout(() => handleValidateVoucher(), 400);
    return () => clearTimeout(timeout);
  }, [code, handleValidateVoucher]);

  return (
    <>
      <div className="mb-4  px-[14px] max-w-[282px] sm:max-w-[100%] mx-auto">
        <p className="my-2 text-xs lg:text-base">Use A Voucher</p>
        <div className="flex">
          <div className="flex-1">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter Voucher Code"
              className="text-[10px] w-full h-[34px] lg:h-[51px] rounded-tl-md indent-3 rounded-bl-md border border-[#333333] text-base lg:text-lg outline-none"
            />
          </div>
          <div className="flex-1 max-w-[71px] sm:max-w-[185px]">
           {voucher ?(
             <button
              onClick={removeDiscount}
              disabled={loading || code.trim().length == 0}
              className="w-full py-1 text-sm text-white h-[34px] flex items-center justify-center lg:h-[51px] bg-[#333333] disabled:bg-[#A8A8A8] sm:text-lg rounded-r-md"
            >
              {loading
              ? <Spinner/>
              : <span>Cancel</span>}
            </button>
           )
           :(
             <button
              onClick={handleValidateCode}
              disabled={loading || code.trim().length == 0}
              className="w-full py-1 text-sm text-white h-[34px] flex items-center justify-center lg:h-[51px] bg-[#333333] disabled:bg-[#A8A8A8] sm:text-lg rounded-r-md"
            >
              {loading
              ? <Spinner/>
              : <span>Apply</span>}
            </button>
           )}
          </div>
        </div>
        {code && (
          <div className="mt-2">
            <VoucherText
              isError={isError}
              loading={fetchingDiscount}
              voucher={voucherDetails}
              error={errorMessage}
            />
          </div>
        )}
      </div>

      <div className="max-w-[242px] lg:max-w-[83.33%] lg:pt-6 mx-auto mt-6 hidden lg:block">
        <div className="flex items-center w-full gap-4 mx-auto my-4">
          <div className="sm:h-16 rounded-md flex items-center justify-center gap-[15px] mx-auto">
            <p className="text-[#A8A8A8] italic ml-auto text-base">
              Payment secured by
            </p>
            <div className="flex items-center">
              <Image
                alt="paystack-logo"
                height={"95px"}
                width={"138px"}
                preview={false}
                className="rounded-md"
                src="/icons/paystack.svg"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
