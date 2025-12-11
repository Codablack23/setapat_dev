import { designPlans, designTypes, } from "@/app/constants";
import { useCallback, useEffect, useState } from "react";
import { DesignPackage,} from "./interface";
import { getDefaultDesignType, getDesignTypeDetails, getDesignTypeDetailsByName } from "@/app/constants/designTypes";
import { DesignClassKeys, NewOrderData, NewOrderDesignPackage, NewOrderPageSetUp,PageSetupUpdateData } from "@/lib/interfaces";
import { transformOrderData } from "@/app/(home)/design-plan/one-off/lib/utils";
import OrdersService from "@/services/OrdersService";
import { useSearchParams } from "next/navigation";


export default function useOneOffOrder(){

    const searchParams = useSearchParams()

    const design_type = searchParams.get("design_type")
    const design_package = searchParams.get("package") as DesignPackage

    const designTypeFromParams = getDesignTypeDetailsByName(design_type)
    const defaultDesignType = getDefaultDesignType()

    const [showPageErr,setShowPageErr] = useState(false)

    const {
        _name,
        _unit,
        _width,
        _height,
        _paperType,
        _class,
    } = designTypeFromParams ?? defaultDesignType

    const defaultPageSetup:NewOrderPageSetUp = {
        unit:_unit,
        designType:_name,
        width: _width,
        height:_height,
        paperType:_paperType,
        orientation:_width > _height ? "landscape" : "portrait",
    }

    const [newOrder,setNewOrder] = useState<NewOrderData>({
        designType:_name,
        designPackage:design_package ?? "basic",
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

    useEffect(()=>{
        const designTypeFromParams = getDesignTypeDetailsByName(design_type)
        if(designTypeFromParams){
            setNewOrder(prev=>{
                return {
                    ...prev,
                    designType:designTypeFromParams._name,
                    amount:designPlans.basic.price[designTypeFromParams._class]
                }
            })
            const designFromParamsPageSetup:NewOrderPageSetUp = {
                unit:designTypeFromParams._unit,
                designType:designTypeFromParams._name,
                width: designTypeFromParams._width,
                height:designTypeFromParams._height,
                paperType:designTypeFromParams._paperType,
                orientation:designTypeFromParams._width > designTypeFromParams._height ? "landscape" : "portrait",
            }


            if(designTypeFromParams._class === "A1"){
                setPageSetup([
                    designFromParamsPageSetup,
                    designFromParamsPageSetup,
                ])
                return;
            }
            setPageSetup([designFromParamsPageSetup])
        }


    },[searchParams,design_type])

    const updateCurrentPage = useCallback((id:string | number,data:PageSetupUpdateData)=>{
        setPageSetup(prev=>{
            return prev.map((page,index)=>{
                const pageNumber = index + 1
                if(pageNumber !== id) return page;
                return {...page,...data}
            })
        })
    },[])

    const removePage = useCallback((pageIndex:number)=>{
        setPageSetup(prev=>prev.filter((_,index)=>{
                return pageIndex != index
            }))
    },[])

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
                const currentPackage = (designPlans[newOrder.designPackage] ?? designPlans.basic)
                const price = currentPackage.price[_class] ?? currentPackage.price.A

                setNewOrder({
                    designType:designType.name,
                    designPackage:"basic",
                    class:_class,
                    deliveryTime:designPlans.basic.deliveryTime + extraDeliveryTime,
                    quickDelivery:false,
                    amount:designPlans.basic.price[_class],
                    confidential:true,
                })
                const fourPageSetup:NewOrderPageSetUp[] = new Array(2).fill({
                    unit: _unit,
                    paperType: _paperType,
                    height: _height,
                    price,
                    width: _width,
                    orientation: _width > _height ? "landscape" : "portrait",
                    designType: designType.name,
                })
                const singlePageSetup:NewOrderPageSetUp[]  = [
                    {
                        unit: _unit,
                        paperType: _paperType,
                        height: _height,
                        width: _width,
                        price,
                        orientation: _width > _height ? "landscape" : "portrait",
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
        console.log({requestData})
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