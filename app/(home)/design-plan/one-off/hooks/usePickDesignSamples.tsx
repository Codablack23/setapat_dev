import { useContext, useState } from "react"
import { OrderDetailsContext } from "../context/OrderDetailsContext"

export default function usePickDesignSamples(){
    const {designSamples} = useContext(OrderDetailsContext)
    const [selectedDesignSamples,setSelectedDesignSamples] = useState<string[]>(designSamples)
    const addDesignSample = (sample:string) => {
        if(!selectedDesignSamples.includes(sample)){
            setSelectedDesignSamples(prev=>[...prev,sample])
        }
    }
    const removeDesignSample = (sample:string) => {
        setSelectedDesignSamples(prev=>{
            return prev.filter(value=>value === sample)
        })
    }
    return {
        selectedDesignSamples,
        addDesignSample,
        removeDesignSample,
    }
}