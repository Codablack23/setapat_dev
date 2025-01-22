"use client";

import { useContext } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import ContinueButton from "./ContinueButton";
import PagesOrderSummary from "./PagesOrderSummary";


export default function DesignOrderSummary(){
    const { orderDetail:orderDetails, designExtras, designBrief,pageSetup} = useContext(OrderDetailsContext)

    console.log(orderDetails)

    const designType = designTypes.find(design=>design.name === orderDetails?.designType);
    const designClass = designType?.class as string
    const designPlan:DesignPlanKeys = orderDetails?.designPackage.toLowerCase();
    const price = designPlans[designPlan].price[designClass]


    const quickDeliveryAmount  = price * 0.25 * pageSetup.length
    const designExtrasTotal = designExtras.length * 1000
    const total = (orderDetails?.amount + designExtrasTotal )
    return (
        <div>
             <div className="w-full py-2 hidden md:flex bg-gray-300 font-meduim border-b-4 border-gray-500  items-center justify-center">
                <p className="text-2xl font-bold">Order Items</p>
            </div>
             <ul className="sm:my-8 min-h-[100px]">
             <PagesOrderSummary/>
             {/* <li className="flex text-sm sm:text-base justify-between font-medium py-3 px-3 sm:px-6 border-y sm:border border-gray-200">
                <div className="flex items-center text-sm sm:text-base">
                    <p className="font-medium">{orderDetails?.designType} Design</p>
                    <p className="font-normal ml-1 text-sm capitalize">- {orderDetails?.designPackage}</p>
                </div>
                <p className="font-bold">N{price.toLocaleString(undefined,{maximumFractionDigits:4})}</p>
            </li> */}
            {orderDetails?.quickDelivery &&
                (<div className="flex text-sm sm:text-base justify-between font-medium border-b sm:border border-gray-200  py-3 px-3 sm:px-6">
                    <p className="font-medium">Quick Delivery Cost ({pageSetup.length > 1 && pageSetup.length})</p>
                    <p className="font-bold">N{quickDeliveryAmount.toLocaleString(undefined,{maximumFractionDigits:4})}</p>
                </div>)
            }
            {/* {designExtras?
            designExtras.map(extra=>(
                <li className="flex justify-between sm:text-base font-medium  py-2 px-3 sm:px-6 sm:border border-gray-200" key={extra.value}>
                    <div className="flex items-center">
                    <p className="text-sm sm:text-base font-medium">Resize Cost - </p>
                    <p className="font-normal ml-1 text-xs sm:text-sm">{extra.label} ({extra.height} x {extra.width} {generateFullUnit(extra.unit)})</p> 
                    </div>
                    <p className="text-sm sm:text-base font-bold">N{extra.price.toLocaleString(undefined,{maximumFractionDigits:4})}</p>
                </li>
            ))
            :null} */}
             </ul>
              <div className="flex uppercase md:capitalize justify-between mb-2 sm:mt-8 text-[#333333] md:text-white bg-[#E3E3E3] md:bg-[#333333] text-sm sm:text-lg py-2 px-3 sm:px-6 border-2 border-gray-200">
                <p className="md:hidden">Total Cost</p>
                <p className="hidden md:block">Total</p>
                <p className="font-bold">N{total.toLocaleString(undefined,{maximumFractionDigits:4})}</p>
            </div>
            <ContinueButton
                isValid={designBrief.trim().length > 1  && designBrief.length > 80}
            />
        </div>
    )
}