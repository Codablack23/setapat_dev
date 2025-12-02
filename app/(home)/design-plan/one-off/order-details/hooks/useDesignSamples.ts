import Designs, { SampleData } from "@/services/Designs";
import {useCallback, useEffect, useState} from "react";

interface DesignSamples{
    basic:SampleData[],
    standard:SampleData[],
    premium:SampleData[]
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
            category: "design-samples",
        })

        const allSamples = res?.data?.samples ?? []

        if(res?.status === "success"){
            const basic = allSamples.filter((sample)=>sample.package === "BASIC").sort((a,b)=>a.order-b.order)
            const standard = allSamples.filter((sample)=>sample.package === "STANDARD").sort((a,b)=>a.order - b.order)
            const premium = allSamples.filter((sample)=>sample.package === "PREMIUM").sort((a,b)=>a.order - b.order)
            setDesignSamples({basic,premium,standard})
            setLoading(false);
        }
    },[])

    useEffect(()=>{
        getDesignSamples()
    },[getDesignSamples])

    return {designSamples,loading}
}