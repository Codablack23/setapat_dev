/** @format */

import React from "react";
import Header from "@/app/(home)/cart/components/header";
import RateCard from "../components/RateCard";
import { BackHeader2 } from "../../components/shared/BackHeader";
import PlansAndPricingPage from "../components/PlansAndPricingPage";

function Hr() {
	return (
		<div className="h-[1px] w-full bg-[#D2D2D2] mt-[14px] mb-[7px] sm:mb-[31px]"></div>
	);
}

export default function Page() {
	return (<PlansAndPricingPage/>);
}
