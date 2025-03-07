import Designs from "@/services/Designs";
import { useEffect, useState } from "react";
import { Favourite } from "./interfaces";

interface Data{
    [key:string]:any
}

interface DesignSamples{
    basic:Favourite[],
    standard:Favourite[],
    premium:Favourite[]
}

export default function useDesignSamples(){
    const [designSamples,setDesignSamples] = useState<DesignSamples>({
        basic: [],
        standard: [],
        premium:[]
    })
    useEffect(()=>{
        async function getDesignSamples(){
            const res = await Designs.getDesignSamples()
            if(res?.status === "success"){
                const basic:Favourite[] = res?.data?.designSamples.filter((sample:Favourite)=>sample.designPackage === "basic")
                const standard:Favourite[] = res?.data?.designSamples.filter((sample:Favourite)=>sample.designPackage === "standard")
                const premium:Favourite[] = res?.data?.designSamples.filter((sample:Favourite)=>sample.designPackage === "premium")
                setDesignSamples({basic,premium,standard})
            }
        }
        getDesignSamples()
    },[])

    return designSamples
}