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

export default function Payment() {
	return (
		<div className="md:grid grid-cols-8 pt-5 min-h-[350px]">
			<div className="col-span-4">
				<PaymentMethods />
			</div>
			<div></div>
			<div className="md:my-1 col-span-3">
				<div className="">
					<OrderSummary />
					<PaymentContinueBtn />
				</div>
			</div>
			<hr className="bg-gray-400" />
		</div>
	);
}
