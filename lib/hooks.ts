import { AuthContext } from "@/app/contexts/AuthContext"
import DesignService from '@/services/Designs';
import OrdersService from "@/services/OrdersService";
import { message } from "antd"
import { useState, useContext, useEffect, ChangeEventHandler, useMemo, useCallback } from "react"
import { OrderDetailData } from "./interfaces";
import { fileFormats } from "./constants";
import { useParams } from "next/navigation";
import { ChatContext } from "@/app/contexts/ChatContext";
import { useRouter } from "next/navigation";
import { designTypes, designPlans } from "@/app/constants";
import { getDesignTypeDetails } from "@/app/constants/designTypes";
import { DesignPackage } from "@/app/contexts/one-off-order/interface";

interface ReactionParams {
  likes: number,
  likedUsers: string[],
  sampleId: string,
}

export default function useReaction(reactionData: ReactionParams) {

  const { user } = useContext(AuthContext)
  const [likes, setLikes] = useState<number>(reactionData.likes)
  const [likedUsers, setLikedUsers] = useState<string[]>(reactionData.likedUsers)

  const handleStateReaction = (userId: string) => {
    if (likedUsers.includes(userId)) {
      setLikes(prev => prev - 1)
      setLikedUsers(prev => {
        return prev.filter(u => u !== user?.userId)
      })
      return;
    }
    setLikes(prev => prev + 1)
    setLikedUsers(prev => [...prev, userId])
  }
  const handleReaction = async () => {
    if (!user) return;
    handleStateReaction(user.userId)
    try {
      const res = await DesignService.react(reactionData.sampleId)
      if (res.status !== "success") {
        setLikes(prev => prev - 1)
        setLikedUsers(prev => {
          return prev.filter(u => u !== user.userId)
        })
        return;
      }
    } catch (error) {
      setLikes(prev => prev - 1)
      setLikedUsers(prev => prev.filter(u => u !== user.userId))
    }
  }

  return {
    likes,
    liked: user ? likedUsers.includes(user.userId) : false,
    handleReaction,
  }
}

export function useOrderDetail() {
  const router = useRouter();
  const params = useParams();
  const order_id = params.order_id as string;

  const [order, setOrder] = useState<OrderDetailData | null>(null);
  const [loading, setLoading] = useState(true);

  const baseOrderAmount = useMemo(() => {

    const orderDetail = order
    if (orderDetail) {
      const order = orderDetail as OrderDetailData
      return order.pageSetup.reduce((total, page) => {
        const designType = designTypes.find((dType) => dType.name.toLowerCase() == page.designType.toLowerCase())

        if (designType) {
          const { _class } = getDesignTypeDetails(designType)
          const designPrice = designPlans[order.designPackage as DesignPackage].price[_class]

          return total + designPrice

        }

        const designPrice = designPlans[order.designPackage as DesignPackage].price.A

        return total + designPrice

      }, 0)
    }

    return 5000;
  }, [order])


  const quickDeliveryAmount = useMemo(() => {
    return baseOrderAmount * 0.25;
  }, [baseOrderAmount])

  const completeOrder = () => {
    if (order) {
      setOrder({
        ...order,
        completed: true,
        orderStatus: "COMPLETED"
      });
    }
  };

  const getOrders = useCallback(async () => {
    if (!order_id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const res = await OrdersService.getOrder(order_id);
      if (res.status === "success" && res.data?.order) {
        setOrder(res.data.order);
      }
    } catch (err) {
      console.error("Failed to fetch order:", err);
    } finally {
      setLoading(false);
    }
  }, [order_id]);

  const orderEditTotal = useMemo(()=>{

    console.log(order?.order_edits)

    if(order && order.order_edits?.length > 0){
      return order.order_edits.reduce((acc,item)=>(acc + item.amount),0)
    }
    return 0;
  },[order])


  useEffect(() => {
    getOrders();
  }, [getOrders, router]);

  return {
    loading,
    quickDeliveryAmount,
    order,
    orderEditTotal,
    completeOrder,
    refetch: getOrders
  };
}




export const useAttachment = () => {
  const [open, setOpen] = useState(false)
  const { setAsset: setAttachment } = useContext(ChatContext)
  const handleSelect: ChangeEventHandler<HTMLInputElement> = (e) => {
    try {
      const file = e.target.files?.item(0)
      if (file == null || file == undefined) return;
      const isFileAccepted = fileFormats.some(format => file.name.endsWith(format))
      if (!isFileAccepted) {
        const FileError = new Error(`Only ${fileFormats.join(",")} are accepted`)
        FileError.name = "File Format Error"
        throw FileError
      }
      const fileURL = URL.createObjectURL(file)
      const asset: any = {
        name: file.name,
        size: file.size,
        fileURL: fileURL,
        file
      }
      setAttachment(asset)
      setOpen(true)
    } catch (error: any) {
      message.error(error.message)
    }
  }

  const closeModal = () => {
    setOpen(false)
  }
  return {
    open,
    handleSelect,
    closeModal,
  }

}
