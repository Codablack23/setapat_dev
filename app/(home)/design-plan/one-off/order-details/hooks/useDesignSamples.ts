import { Favourite } from "@/lib/interfaces";
import { getDesignAssets } from "@/services/Contentful";
import Designs from "@/services/Designs";
import {useCallback, useEffect, useState} from "react";

interface Data{
    [key:string]:any
}

interface DesignSamples{
    basic:Favourite[],
    standard:Favourite[],
    premium:Favourite[]
}

export default function useDesignSamples(){
    const [loading,setLoading] = useState(true);
    const [designSamples,setDesignSamples] = useState<DesignSamples>({
        basic: [],
        standard: [],
        premium:[]
    })

    const getDesignSamples = useCallback(async function(){
        const res = await Designs.getDesignSamples({
            category: "design-sample",
        })
        if(res?.status === "success"){
            const basic:Favourite[] = [...res?.data?.designSamples].filter((sample:Favourite)=>sample.designPackage === "basic").sort((a,b)=>a.order-b.order)
            const standard:Favourite[] = [...res?.data?.designSamples].filter((sample:Favourite)=>sample.designPackage === "standard").sort((a,b)=>a.order - b.order)
            const premium:Favourite[] = [...res?.data?.designSamples].filter((sample:Favourite)=>sample.designPackage === "premium").sort((a,b)=>a.order - b.order)
            setDesignSamples({basic,premium,standard})
            setLoading(false);
        }
    },[])

    useEffect(()=>{
        getDesignSamples()
    },[getDesignSamples])

    return {designSamples,loading}
}