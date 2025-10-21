/** @format */
"use client";
import VoucherProvider from "@/services/Voucher";
import { Image, Space, Input, notification } from "antd";
import { useCallback, useContext, useState } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";

export default function PaymentMethods() {
	const { setVoucher, orderDetail } = useContext(OrderDetailsContext);
	const [loading, setLoading] = useState(false);
	const [code, setCode] = useState("");

	const handleValidateCode = useCallback(async () => {
		setLoading(true);
		try {
			const res = await VoucherProvider.applyVoucher(
				code,
				orderDetail?.id as string,
			);
			console.log(res);
			if (res?.status !== "success" && !res?.data?.voucher) {
				throw new Error(
					res?.message ?? "An error occured could not validate voucher",
				);
			}
			if (res?.data?.voucher) {
				setVoucher(res?.data?.voucher);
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
	}, [code, orderDetail, setVoucher]);

	return (
		<>
			<div className="mb-4 max-w-full px-[14px] lg:max-w-[100%] mx-auto">
				<p className="my-2 text-xs lg:text-base">Use A Voucher</p>
				<Space.Compact style={{ width: "100%" }}>
					<input
						value={code}
						onChange={(e) => setCode(e.target.value)}
						placeholder="Enter Voucher Code"
						className="text-[10px] w-full h-[48px] rounded-tl-md indent-3 rounded-bl-md border border-[#333333] lg:text-lg outline-none"
					/>
					<button
						onClick={handleValidateCode}
						disabled={loading || code.trim().length == 0}
						className="px-8 py-1 text-sm text-white  bg-[#333333] disabled:bg-gray-300 sm:text-base rounded-r-md">
						{loading ? "Appying" : "Apply"}
					</button>
				</Space.Compact>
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
