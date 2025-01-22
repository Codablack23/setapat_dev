import { Size, UnitsType } from "@/app/constants";
import { NewOrderData, NewOrderDesignPackage, NewOrderPageSetUp, Package, PageSetupUpdateData } from "@/lib/interfaces";
import { ReactElement, JSXElementConstructor } from "react";


export interface AdjustSizeParameters {
    _paperType:string,
    _orientation:"portrait" | "landscape",
    _unit:UnitsType,
    _width:number,
    _height:number,
    _pages:number
}
export type DesignClass = "A" | "B" | "C" | "D"
export type DesignPackage = "basic" | "standard" | "premium"
export type Orientation = "portrait" | "landscape"
export interface OneOffOrderContextObject{
    handleSelectDesignType:(type: string) => void,
    handleSetQuickDelivery:() => void,
    handleSelectPackage:(designPackage: DesignPackage) => () => void,
    submit:  () => Promise<any>,
    newOrder:NewOrderData,
    pageSetup:NewOrderPageSetUp[],
    packageDetails:NewOrderDesignPackage,
    addPage:(data:NewOrderPageSetUp)=>void,
    addPages:(data:NewOrderPageSetUp[])=>void,
    removePage:(id:string | number)=>void,
    updateCurrentPage:(id:string | number,data:PageSetupUpdateData)=>void,
    updateOrder:<T>(key:string,value:T)=>void,
    showPageErr:boolean,
    setShowPageErr:(value:boolean)=>void,
}