import {OneOffOrderContext} from "@/app/contexts/one-off-order/OneOffOrderContext"
import { useContext, useEffect, useState } from "react"
import { designTypes } from "@/app/constants"
import { Orientation } from "../interfaces"
import { getConversionByDefaultUnit, getDefaultDesignType, getDesignTypeDetails } from "@/app/constants/designTypes"
import { UnitsType } from "@/lib/interfaces"

export default function usePageSetup(pageNumber:number){
    const {pageSetup,updateCurrentPage,setShowPageErr} = useContext(OneOffOrderContext)

    const getPageSetupDetails = ()=>{
        const page = pageSetup.find((page,index)=>(index+1) == pageNumber)
        if(page != null) return page;
        return pageSetup[0]
    }

    const getOrientation = ():Orientation=>{
        return "portrait"
    }

    const currentPage = getPageSetupDetails()

    const [currentPageSetup,setCurrentPageSetup] = useState(currentPage)

    const handleUpdatePageSetup = (key:string,value:string | number | boolean)=>{
        const updatedPageSeup = {
            ...currentPageSetup,
            [key]:value
        }
        setCurrentPageSetup(updatedPageSeup)
        updateCurrentPage(pageNumber,updatedPageSeup)

    }

    const [pageEdit,setPageEdit] = useState(false)



    const updateDesignType = (designType:string)=>{

        const selectedDesignType = designTypes.find(type=>type.name === designType)
        if(!selectedDesignType) return;

        const {_unit,_paperType,_width,_height,_name,_class} = getDesignTypeDetails(selectedDesignType)


        if(_class === "A1") {
            setShowPageErr(true)
            return;
        };

        const updatedPageSetup = {
            ...currentPageSetup,
            width:_width,
            unit:_unit,
            height:_height,
            paperType:_paperType,
            designType:_name
        }

        setCurrentPageSetup(updatedPageSetup)
        updateCurrentPage(pageNumber,updatedPageSetup)


    }

    const updatePaperType = (paper:string)=>{

        if(paper.toLowerCase() === "custom"){
            const updatedPageSetup = {
                ...currentPageSetup,
                paperType:paper,
            }
            setCurrentPageSetup(updatedPageSetup)
            updateCurrentPage(pageNumber,updatedPageSetup)
            return;
        }


        const selectedDesignType = designTypes.find(type=>type.name === currentPageSetup.designType)
        if(!selectedDesignType) return;

        const { _paperSizes } = getDesignTypeDetails(selectedDesignType)
        const _paper = _paperSizes.find(size=>size.slug === paper)


        if(!_paper) return;

        const dimensions = _paper.dimensions[currentPageSetup.unit]
        if(!dimensions) return;


        const [w,h] = dimensions

        const updatedPageSetup = {
            ...currentPageSetup,
            width:w,
            height:h,
            paperType:_paper.slug,
        }

        setCurrentPageSetup(updatedPageSetup)
        updateCurrentPage(pageNumber,updatedPageSetup)

    }

    const updateUnit = (designUnit:UnitsType)=>{
        const selectedDesignType = designTypes.find(type=>type.name === currentPageSetup.designType)
        const conversion = getConversionByDefaultUnit(designUnit, currentPageSetup.unit)
        if(currentPageSetup.paperType == "custom"){

            const updatedPageSetup = {
                ...currentPageSetup,
                width:(parseFloat(currentPageSetup.width as string) * conversion).toFixed(2),
                height:(parseFloat(currentPageSetup.height as string) * conversion).toFixed(2),
                unit:designUnit,
            }

            setCurrentPageSetup(updatedPageSetup)
            updateCurrentPage(pageNumber,updatedPageSetup)
            return;
        }

        if(!selectedDesignType) return;

        const { _units,_paperSizes } = getDesignTypeDetails(selectedDesignType)
        const _unit = _units.find(size=>size == designUnit)
        if(!_unit) return;

        const _paper = _paperSizes.find(size=>size.slug === currentPageSetup.paperType)
        if(!_paper) return;

        const dimensions = _paper.dimensions[_unit]

        if(!dimensions) return;

        const [w,h] = dimensions

        const updatedPageSetup = {
            ...currentPageSetup,
            width:w,
            height:h,
            unit:_unit,
        }


        setCurrentPageSetup(updatedPageSetup)
        updateCurrentPage(pageNumber,updatedPageSetup)
    }

    const getDesignOptions = ()=>{
        const selectedDesignType = designTypes.find(type=>type.name === currentPageSetup.designType)
        if(!selectedDesignType) return getDefaultDesignType();
        return getDesignTypeDetails(selectedDesignType)
    }


    const setWidth = (width:number | string)=>{
        handleUpdatePageSetup("width",width)
    }
    const setHeight =(height:number | string)=>{
        handleUpdatePageSetup("height",height)
    }
    const  setOrientation = (orientation:Orientation)=>{
        if(orientation == "portrait" && currentPageSetup.width > currentPageSetup.height){
            setCurrentPageSetup(prev=>{
                updateCurrentPage(pageNumber,{
                    ...prev,
                    orientation:orientation,
                    height:currentPageSetup.width,
                    width:currentPageSetup.height,
                })
                return {
                    ...prev,
                    orientation:orientation,
                    height:currentPageSetup.width,
                    width:currentPageSetup.height,
                }
            })
            return;
        }
        if(orientation == "landscape" && currentPageSetup.height > currentPageSetup.width){
            setCurrentPageSetup(prev=>{
                updateCurrentPage(pageNumber,{
                    ...prev,
                    orientation:orientation,
                    height:currentPageSetup.width,
                    width:currentPageSetup.height,
                })
                return {
                    ...prev,
                    orientation:orientation,
                    height:currentPageSetup.width,
                    width:currentPageSetup.height,
                }
            })
            return;
        }
        setCurrentPageSetup(prev=>{
            return {
                ...prev,
                orientation:orientation,
            }
        })
    }

    useEffect(()=>{
        if(currentPageSetup.height > currentPageSetup.width){
            setCurrentPageSetup(prev=>{
                updateCurrentPage(pageNumber,{
                    ...prev,
                    orientation:"portrait"
                })
                return({
                ...prev,
                orientation:"portrait"
            })})
           return;
        }
        setCurrentPageSetup(prev=>{
            updateCurrentPage(pageNumber,{
                ...prev,
                orientation:"landscape"
            })
            return({
                ...prev,
                orientation:"landscape"
            })
        })


    },[currentPageSetup.height,currentPageSetup.width,updateCurrentPage,pageNumber])

    return {
        ...currentPageSetup,
        updateDesignType,
        pageEdit,
        setWidth,
        setHeight,
        updateUnit,
        setPageEdit,
       setOrientation,
        updatePaperType,
        getDesignOptions,
    }

}