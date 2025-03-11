import { designPlans, designTypes, } from "@/app/constants";
import { useState } from "react";
import { DesignPackage,} from "./interface";
import { getDefaultDesignType, getDesignTypeDetails } from "@/app/constants/designTypes";
import { NewOrderData, NewOrderDesignPackage, NewOrderPageSetUp,PageSetupUpdateData } from "@/lib/interfaces";
import { transformOrderData } from "@/app/(home)/design-plan/one-off/lib/utils";
import OrdersService from "@/services/OrdersService";


export default function useOneOffOrder(){
    const [showPageErr,setShowPageErr] = useState(false)
    const {
        _name,
        _unit,
        _width,
        _height,
        _paperType,
        _class,
    } = getDefaultDesignType()

    const defaultPageSetup:NewOrderPageSetUp = {
        unit:_unit,
        designType:_name,
        width: _width,
        height:_height,
        paperType:_paperType,
        orientation:"portrait"
    }

    const [newOrder,setNewOrder] = useState<NewOrderData>({
        designType:_name,
        designPackage:"basic",
        class:_class,
        confidential:false,
        deliveryTime:designPlans.basic.deliveryTime,
        quickDelivery:false,
        amount:designPlans.basic.price.A
    })
    const [pageSetup,setPageSetup] = useState<NewOrderPageSetUp[]>([defaultPageSetup])

    const [packageDetails,setPackageDetails] = useState<NewOrderDesignPackage>({
        revisions:designPlans.basic.revison,
        printReady:designPlans.basic.printReady,
        format:designPlans.basic.format,
        quality:designPlans.basic.quality,
        exportResolution:designPlans.basic.exportResolution,
    })

    function updateCurrentPage(id:string | number,data:PageSetupUpdateData){
        setPageSetup(prev=>{
            return prev.map((page,index)=>{
                const pageNumber = index + 1
                if(pageNumber !== id) return page;
                return {...page,...data}
            })
        })
    }

    const removePage =(pageNumber:string | number)=>{
        setPageSetup(prev=> {
            return prev.filter((page,pageIndex)=>{
                return (pageIndex + 1) != pageNumber
            })
        })
    }

    function getExtraDeliveryTime(extraPages:number,quickDelivery = false){
        if(extraPages == 0) return 0
        if(quickDelivery) return extraPages * 4
        return extraPages * 6
    }

    const addPage=(data:NewOrderPageSetUp)=>setPageSetup(prev=>[...prev,data])
    const addPages=(pages:NewOrderPageSetUp[])=>setPageSetup(prev=>[...prev,...pages])

    function updateOrder<T>(key:string,value:T) {
        setNewOrder(prev=>({
            ...prev,
            [key]:value,
        }))
    }

    const handleSelectDesignType = (type: string) => {
            const designType = designTypes.find(designType=>designType.name===type)
            // console.log({designType})
            if(designType){
                const {_unit,_paperType,_class,_height,_width} = getDesignTypeDetails(designType)
                const extraDeliveryTime = getExtraDeliveryTime(pageSetup.length - 1,newOrder.quickDelivery)
                setNewOrder({
                    designType:designType.name,
                    designPackage:"basic",
                    class:_class,
                    deliveryTime:designPlans.basic.deliveryTime + extraDeliveryTime,
                    quickDelivery:false,
                    amount:designPlans.basic.price[_class],
                    confidential:true,
                })
                const fourPageSetup:NewOrderPageSetUp[] = new Array(4).fill({
                    unit: _unit,
                    paperType: _paperType,
                    height: _height,
                    width: _width,
                    orientation: "portrait",
                    designType: designType.name,
                })
                const singlePageSetup:NewOrderPageSetUp[]  = [
                    {
                        unit: _unit,
                        paperType: _paperType,
                        height: _height,
                        width: _width,
                        orientation: "portrait",
                        designType: designType.name,
                    }
                ]

                if(designType.class.toLowerCase() === "a1"){
                    return setPageSetup(fourPageSetup)
                }

                setPageSetup(singlePageSetup)
                return;
            }

    }

    const handleSelectPackage = (designPackage:DesignPackage)=>{
        return () => {
            const currentDesignPackage = designPlans[designPackage]

            setPackageDetails({
                revisions:currentDesignPackage.revison,
                printReady:currentDesignPackage.printReady,
                format:currentDesignPackage.format,
                quality:currentDesignPackage.quality,
                exportResolution:currentDesignPackage.exportResolution,
            })

            const designType = designTypes.find(designType=>designType.name === newOrder.designType)

            if(!designType) return;
            const {_class} = getDesignTypeDetails(designType)
            setNewOrder(prev=>{
                return {
                    ...prev,
                    designPackage:designPackage,
                    amount:currentDesignPackage.price[_class]
                }
            })
        }
    }

    const handleSetQuickDelivery = ()=>{
        setNewOrder((prev)=>{
            const quickDelivery = !prev.quickDelivery
            return {...prev,quickDelivery}
        })
    }

    async function submit(){
        const requestData = transformOrderData(newOrder,pageSetup)
        return await OrdersService.createOrder(requestData)
    }

    return {
        newOrder,
        pageSetup,
        showPageErr,
        packageDetails,
        submit,
        addPage,
        removePage,
        handleSelectDesignType,
        handleSetQuickDelivery,
        handleSelectPackage,
        updateCurrentPage,
        updateOrder,
        addPages,
        setShowPageErr
    }

}