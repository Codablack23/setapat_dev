/** @format */

"use client";
import Spinner from "@/app/(home)/components/Spinner";
import { Image, Input, Space } from "antd";
import { useContext, useState } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { checkJSON, generateFullUnit } from "@/utils/helpers";
import OrderSummary from "./OrderSummary";
import { PaymentContinueBtn } from "./ContinueButton";
import PaymentMethods from "./PaymentMethods";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import StepHeader from "../[oid]/StepHeader";

export default function Payment() {
	return (
		<>
			<BackHeader2 title="One - Off PLan" />
			<StepHeader />
			<div className="lg:grid lg:grid-cols-8 pt-5 min-h-[350px]">
				<div className="col-span-4">
					<PaymentMethods />
				</div>
				<div></div>
				<div className="lg:my-1 lg:col-span-3">
					<div className="p-0 m-0">
						<OrderSummary />
						<PaymentContinueBtn />
					</div>

					{/* PAYMENT SECURED FOR MOBILE */}
					<div className="mx-auto mt-[14px] lg:hidden">
						<div className="flex items-center my-4 gap-4 w-full mx-auto">
							<div className="h-16 rounded-md flex items-center justify-center gap-[15px] mx-auto">
								<div className="w-[52px] h-[34px] shadow-md mx-auto flex items-center justify-center rounded-[7px]">
									<Image
										alt="flutterwave"
										height={"34px"}
										width={"35px"}
										preview={false}
										className="rounded-md object-cover"
										src="/flutterwave-logo.svg"
									/>
								</div>
								<p className="text-[#A8A8A8] italic ml-auto text-xs">
									Payment secured by Flutterwave
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
