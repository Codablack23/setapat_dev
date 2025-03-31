import {AuthContext} from "@/app/contexts/AuthContext"
import DesignService from '@/services/Designs';
import OrdersService from "@/services/OrdersService";
import { message } from "antd"
import { useState, useContext, useEffect, ChangeEventHandler, useMemo } from "react"
import { OrderDetailData } from "./interfaces";
import { fileFormats } from "./constants";
import { useParams } from "next/navigation";
import { ChatContext } from "@/app/contexts/ChatContext";

interface ReactionParams{
    likes:number,
    likedUsers:string[],
    sampleId:string,
}

export default function useReaction(reactionData:ReactionParams){

    const {user} = useContext(AuthContext)
    const [likes,setLikes] = useState<number>(reactionData.likes)
    const [likedUsers,setLikedUsers] = useState<string[]>(reactionData.likedUsers)

    const handleStateReaction =(userId:string)=>{
      if(likedUsers.includes(userId)){
        setLikes(prev=>prev - 1)
        setLikedUsers(prev=>{
          return prev.filter(u=>u !== user?.userId)
        })
        return;
      }
      setLikes(prev=>prev + 1)
      setLikedUsers(prev=>[...prev,userId])
    }
    const handleReaction = async()=>{
      if(!user) return;
      handleStateReaction(user.userId)
      try {
        const res = await DesignService.react(reactionData.sampleId)
        if(res.status !== "success"){
          setLikes(prev=>prev - 1)
          setLikedUsers(prev=>{
            return prev.filter(u=>u !== user.userId)
          })
          return;
        }
      } catch (error) {
        setLikes(prev=>prev - 1)
        setLikedUsers(prev=>prev.filter(u=>u !== user.userId))
      }
    }

    return {
        likes,
        liked:user?likedUsers.includes(user.userId):false,
        handleReaction,
    }
}

export function useOrderDetail(){
  const params = useParams()
    const order_id = params.order_id as string;
    const [order,setOrder] = useState<OrderDetailData | null>(null)
    const [loading,setLoading] = useState(true)

    const completeOrder = ()=>{
      if(order){
        setOrder({
          ...order,
          completed:true,
          orderStatus:"COMPLETED"
        })
      }
    }

    const getOrders = useMemo(()=>{
      return  async function (){
        if(!order_id){
          return setLoading(false)
        }
        setLoading(true)
        const res = await OrdersService.getOrder(order_id)
        setLoading(false)
        if(res.status != "success") return;
        if(res.data == null) return;
        if(res.data.order)return setOrder(res.data.order);
      }
    },[order_id])

    useEffect(()=>{
      getOrders()
    },[getOrders])

    return {
      loading,
      order,
      completeOrder,
      refetch:getOrders
    }
}


export const useAttachment = ()=>{
  const [open,setOpen] = useState(false)
  const {setAsset:setAttachment} = useContext(ChatContext)
  const handleSelect:ChangeEventHandler<HTMLInputElement> = (e)=>{
      try {
          const file = e.target.files?.item(0)
          if(file == null || file == undefined) return;
          const isFileAccepted = fileFormats.some(format => file.name.endsWith(format))
          if(!isFileAccepted) {
              const FileError = new Error(`Only ${fileFormats.join(",")} are accepted`)
              FileError.name = "File Format Error"
              throw FileError
          }
          const fileURL = URL.createObjectURL(file)
          const asset:any = {
              name: file.name,
              size:file.size,
              fileURL:fileURL,
              file
          }
          setAttachment(asset)
          setOpen(true)
      } catch (error:any) {
          message.error(error.message)
      }
  }

  const closeModal = ()=>{
      setOpen(false)
  }
  return {
      open,
      handleSelect,
      closeModal,
  }

}
