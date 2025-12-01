"use client";
import Designs, { SampleData } from "@/services/Designs";
import { createContext, ReactNode, useEffect, useState } from "react"

interface ContextProvider{
    children:ReactNode
}

interface DesignSample{
    id: number,
    sampleId: string,
    designType:string,
    designPackage: 'premium'| 'standard'|'basic',
    likes: number,
    assetURL: string,
    category: string,
    [key:string]:any
}


interface ContextObject{
   basic:SampleData[],
   premium:SampleData[],
   standard:SampleData[],
}
export const DesignSamplesContext = createContext<ContextObject>({
   basic:[],
   standard:[],
   premium:[],
})

export default function DesignSamplesContextProvider(props:ContextProvider){
    const [basic,setBasic] = useState<SampleData[]>([])
    const [premium,setPremium] = useState<SampleData[]>([])
    const [standard,setStandard] = useState<SampleData[]>([])

    useEffect(()=>{
        async function getDesignSamples(){
            const res = await Designs.getDesignSamples()
            // console.log(res)
            if(res?.status !== "success"){
                return;
            }
            if(!res?.data?.samples) return null;
            const basicDesigns = res?.data?.samples.filter((design:any)=>design.designPackage === "basic")
            const standardDesigns = res?.data?.samples.filter((design:any)=>design.designPackage === "standard")
            const premiumDesigns = res?.data?.samples.filter((design:any)=>design.designPackage === "premium")
            setBasic(basicDesigns)
            setStandard(standardDesigns)
            setPremium(premiumDesigns)
        }
        getDesignSamples()
    },[])
    return (
        <DesignSamplesContext.Provider value={{basic,premium,standard}}>
            {props.children}
        </DesignSamplesContext.Provider>
    )
}