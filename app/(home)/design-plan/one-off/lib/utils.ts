import { designPlans,designTypes} from "@/app/constants"
import { getDesignTypeDetails } from "@/app/constants/designTypes"
import { NewOrderData, NewOrderPageSetUp } from "@/lib/interfaces"
import { QUICK_DELIVERY__TIME_PER_PAGE_IN_HRS, QUICK_DELIVERY__TIME_SINGLE_PAGE_IN_HRS } from "@/lib/constants"
import { DesignPlanKeys } from "@/app/constants/design-plans"
import { PageSetUp } from "../interfaces"

export const parseJSON = (jsonData:string)=>{
    try {
        const data = JSON.parse(jsonData)
        return data
    } catch (error) {
        console.log(error)
        return null
    }
}
export const  generateFullUnit=(unit:string)=>{
    if(unit === "cm") return "Centimeter";
    if(unit === "inch") return "Inches";
    if(unit === "ft") return "Feet";
    if(unit === "px") return "Pixels";
    return "Millimeter"
 }

 interface Conversions{
    [key:string]:number;
  }
const conversions:Conversions = {
    mm:304.8,
    cm:30.48,
    inch:12,
    in:12,
    px:1152,
    ft:1,
}

export const convertDimensions = (size:string,unit:string)=>{

    const res = (parseFloat(size) * conversions[unit])

    return res % 1 == 0? res.toString():res.toFixed(2)
}
export const convertDimensionsByBase = (size:string,unit:string,prevUnit:string)=>{

    const reverseConversion = parseFloat(size)/conversions[prevUnit]
    const res = reverseConversion * conversions[unit]

    return res % 1 == 0? res.toString():res.toFixed(2)
}

export function getOrderTotal(newOrder:NewOrderData,pageSetup:NewOrderPageSetUp[],isNumber?:boolean){


    const totalPrice = pageSetup?.reduce((total,page)=>{
        const currentDesignPackage = designPlans[newOrder.designPackage]
        const designType = designTypes.find(designType=>designType.name.toLowerCase() === page.designType.toLowerCase())

        if(designType){
            const {_class} = getDesignTypeDetails(designType)
            return currentDesignPackage.price[_class] + total
        }

        const price = currentDesignPackage.price.A
        return total + price
    },0)

    if(newOrder.quickDelivery){
        const orderTotal = totalPrice + (totalPrice * 0.25)
        return isNumber ? orderTotal : orderTotal.toLocaleString()
    }
    return isNumber? totalPrice : totalPrice.toLocaleString();
}


export function getPagePrice(orderDesignType:string,orderdesignPackage:DesignPlanKeys){
    const currentDesignPackage = designPlans[orderdesignPackage]
    const designType = designTypes.find(designType=>designType.name.toLowerCase() === orderDesignType.toLowerCase())

    if(!designType) {
        return currentDesignPackage.price.A.toLocaleString(undefined,{maximumFractionDigits:2})
    };
    const {_class} = getDesignTypeDetails(designType)
    const price = currentDesignPackage.price[_class]
    return price.toLocaleString(undefined,{maximumFractionDigits:2})
}
export function getPagePriceAsNumber(orderDesignType:string,orderdesignPackage:DesignPlanKeys){
    const currentDesignPackage = designPlans[orderdesignPackage]
    const designType = designTypes.find(designType=>designType.name.toLowerCase() === orderDesignType.toLowerCase())

    if(!designType) {
        return currentDesignPackage.price.A
    };
    const {_class} = getDesignTypeDetails(designType)
    const price = currentDesignPackage.price[_class]
    return price
}

export function getDeliveryTime(newOrder:NewOrderData,extraPages:number){
    const currentDesignPackage = designPlans[newOrder.designPackage]

    if(!newOrder.quickDelivery) return currentDesignPackage.deliveryTime;
    if(extraPages < 1) return QUICK_DELIVERY__TIME_SINGLE_PAGE_IN_HRS;
    return (QUICK_DELIVERY__TIME_PER_PAGE_IN_HRS * extraPages) + (QUICK_DELIVERY__TIME_SINGLE_PAGE_IN_HRS)
}

export function getQuickDeliveryCost(newOrder:NewOrderData,pages:NewOrderPageSetUp[],isNumber?:boolean){
     const totalPrice = pages?.reduce((total,page)=>{
        const currentDesignPackage = designPlans[newOrder.designPackage]
        const designType = designTypes.find(designType=>designType.name.toLowerCase() === page.designType.toLowerCase())

        if(designType){
            const {_class} = getDesignTypeDetails(designType)
            return currentDesignPackage.price[_class] + total
        }

        const price = currentDesignPackage.price.A
        return total + price
    },0)

    const quickDeliveryPrice = totalPrice * 0.25;

    return isNumber? quickDeliveryPrice : quickDeliveryPrice.toLocaleString();
}

export const transformOrderData = (newOrder:NewOrderData,pageSetup:NewOrderPageSetUp[])=>{
    const currentDesignPackage = designPlans[newOrder.designPackage]
        const amount = getOrderTotal(newOrder,pageSetup,true)
        const deliveryTime = getDeliveryTime(newOrder,pageSetup.length - 1)
        const requestData = {
            ...newOrder,
            deliveryTime,
            designPackageDetails:{
                ...currentDesignPackage,
                revisions:currentDesignPackage.revison,
                print_ready:currentDesignPackage.printReady,
                delivery_time:currentDesignPackage.deliveryTime,
            },
            pageSetup,
            amount,
        }
        return requestData;
}