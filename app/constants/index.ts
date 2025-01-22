import { DesignPackage } from "../contexts/one-off-order/interface";

export {designTypes} from "./designTypes"
export {designPlans} from './design-plans';
export type {DesignType,Size,UnitsType,DesignSubType} from "@/lib/interfaces"
export type {DesignPlans} from "./design-plans"

export interface DesignPlanData{
    label:string,
    value:DesignPackage
}

export const designPlansData:DesignPlanData[] = [
    {label: "BASIC", value: "basic"},
    {label: "STANDARD", value: "standard"},
    {label: "PREMIUM", value: "premium"},
]

export const A1_DESIGNS = [
    "brochure",
    "programme",
    "program",
    "jotter"
]