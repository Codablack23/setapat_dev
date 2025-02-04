"use client";
import { useContext } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { stepComponents } from "../../lib/constants";

export default function CurrentStep(){
    const {step} = useContext(OrderDetailsContext)
    const Step = stepComponents[step - 1];
    return <Step/>
}
