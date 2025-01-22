import { getDesignAssets } from "@/services/Contentful";
import { useEffect, useState } from "react";

interface Data{
    [key:string]:any
}

interface DesignSamples{
    basic:Data[],
    standard:Data[],
    premium:Data[]
}

export default function useDesignSamples(){
    const [designSamples,setDesignSamples] = useState<DesignSamples|null>(null)
    useEffect(()=>{
        async function getDesignSamples(){
            const res = await getDesignAssets()
            if(res.status === "success"){
              const allDesigns = res.content.fields
              setDesignSamples(
                {
                    basic:allDesigns.basic_designs.map((d:Data)=>d.fields.file),
                    standard:allDesigns.standard_designs.map((d:Data)=>d.fields.file),
                    premium:allDesigns.premium_designs.map((d:Data)=>d.fields.file),
                })
            }
        }
        getDesignSamples()
    },[])

    return designSamples
}