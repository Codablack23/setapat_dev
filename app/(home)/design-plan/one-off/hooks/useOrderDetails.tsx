import OrdersService from "@/services/OrdersService"
import { useParams, usePathname, useSearchParams } from "next/navigation"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { BriefAttachment, Data, ErrorHandle, OrderDetail, PageSetUp, UseOrderDetailFunction } from '../interfaces';




export const useOrderDetails:UseOrderDetailFunction =()=>{
    const pathName = usePathname()
    const router = useRouter()
    const [completedStep,setCompletedStep] = useState<number[]>([])
    const [designBrief, setDesignBrief] = useState("")
    const [loading,setLoading] = useState(false)
    const [submitting,setSubmitting] = useState(false)
    const [orderDetail,setOrderDetail] = useState<OrderDetail | null>(null)
    const [step,setStep] = useState(1)
    const [designExtras,setDesignExtras] = useState<Data[]>([])
    const [designSamples,setDesignSamples] = useState<string[]>([])
    const [designPreference,setDesignPreferences] = useState<string[]>([])
    const [designUploads,setDesignUploads] = useState<string[]>([])
    const [confidential,setConfidential] = useState(false)
    const [pageSetup,setPageSetup] = useState<PageSetUp[]>([])
    const [briefAttachment,setBriefAttachment] = useState<BriefAttachment[]>([])

    const searchParams = useSearchParams()
    const params = useParams()
    const stepParams = searchParams.get("step")
    const orderId = params.oid as string

    const parseJSON = (jsonData:string)=>{
        try {
            const data = JSON.parse(jsonData)
            return data
        } catch (error) {
            return null
        }
    }

    const nextStep=()=>{
        setStep(prev=> prev + 1)
    }
    const goToStep = (_step:number)=> {
        setStep(_step)
        router.push(`${pathName}?step=${_step}`)
    }

    const updateDesignSamples = (_samples:string[])=>{
        setDesignSamples(_samples)
    }
    const updateDesignPreference = (_preferences:string[])=>{
        setDesignPreferences(prev=>[...prev,..._preferences])
    }
    const updateDesignUploads = (_uploads:string[])=>{
        setDesignUploads(prev=>[...prev,..._uploads])
    }
    const updateDesignExtras = (_extras:Data[])=>{
        setDesignExtras(_extras)
    }

    useEffect(() => {
        const getOrder = async ()=>{
            const res = await OrdersService.getOrder(orderId as string)
            setLoading(false)

            if(res.status === "success"){
                const order = res.data?.order
                setOrderDetail(order)
                console.log({pageSetup:order.pageSetup})
                setPageSetup(
                    order.pageSetup?
                    order.pageSetup.sort((page1:any,page2:any)=>page1.pageNumber - page2.pageNumber)
                    :[]
                )
                if(order.designBrief){
                    setDesignBrief(order.designBrief)
                }
                if(order.designExtras){
                    const _designExtras = parseJSON(order.designExtras)
                    setDesignExtras(_designExtras)
                }
                if(order.designAssets){
                    const _designAssets = parseJSON(order.designAssets)
                    console.log(_designAssets)
                    const {designSamples:samples,images,preferences} = _designAssets
                    if(samples && samples.length > 0){
                        setDesignSamples(samples)
                    }
                    if(images){
                        setDesignUploads(images)
                    }
                    if(preferences){
                        setDesignPreferences(preferences)
                    }
                }
            }
        }
        getOrder()
    },[orderId])

    useEffect(()=>{

    },[step])

    useEffect(() => {
        if(parseFloat(stepParams as string)){
            setStep(parseFloat(stepParams as string))
        }
        const addFinishedStep = ()=>{
            if(step === 2) setCompletedStep([1]);
            if(step === 3) setCompletedStep([1,2]);
            if(step === 4) setCompletedStep([1,2,3]);
        }
        addFinishedStep()
    },[orderId,stepParams,step])

    async function addDesignBrief(onError:ErrorHandle){
            setSubmitting(true)
            const response = await OrdersService.addDesignBrief(orderDetail?.order_id,{
                designBrief,
                amount:orderDetail?.amount + (designExtras.length * 1000),
                designExtras,
                designAssets:{
                    images:designUploads,
                    preferences:designPreference,
                    designSamples
                },
            })
            setSubmitting(false)
            if(response.status === "success"){
                router.push(`/design-plan/one-off/order-details/${params.oid}?step=2`)
            }else{
               onError(response) // openNotification(response.error_code,response.error)
        }
    }
    async function submitDesignReview(onError:ErrorHandle){
            setSubmitting(true)
            const response = await OrdersService.update(orderDetail?.order_id,{
                confidential
            })
            setSubmitting(false)
            if(response.status === "success"){
                router.push(`/design-plan/one-off/order-details/${params.oid}?step=3`)
            }else{
               onError(response) // openNotification(response.error_code,response.error)
            }
    }
    // }
    return {
        nextStep,
        submitDesignReview,
        completedStep,
        submitting,
        goToStep,
        updateDesignExtras,
        updateDesignPreference,
        updateDesignUploads,
        designBrief,
        setDesignBrief,
        updateDesignSamples,
        confidential,
        setConfidential,
        step,
        pageSetup,
        loading,
        orderDetail,
        designExtras,
        designPreference,
        designSamples,
        designUploads,
        addDesignBrief,
        briefAttachment,
        setBriefAttachment,
    }

}