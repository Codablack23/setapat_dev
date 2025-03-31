import CircleCloseIcon from "@/app/icons/close-circle";
import SetapatLogo from "@/app/icons/setapat logo";
import { notification } from "antd"
import Link from "next/link"

interface Data{
    [key: string]: any;
}

export default function useNotification(){
    const [api,context] = notification.useNotification()
    const getNotification = (data:Data) => {
        console.log({notification:data});
        api.success({
            message:<h4 className="font-medium">{data.title}</h4>,
            description:(
              <div>
                <p className="my-4">{data.message}</p>
                <Link href={`/orders/${data.payload.order_id}`}>
                 <button style={{background:"#000000",color:"#ffffff"}} className="px-6 py-2 text-sm font-medium rounded-md">View Order</button>
                </Link>
              </div>
            ),
            closeIcon:<CircleCloseIcon/>,
            placement:"bottomRight",
            duration:0,
            icon:<SetapatLogo/>
          })
    }
    const getMessageNotication = (data:Data) => {
      console.log({notification:data});

            api.success({
              message:<h4 className="font-medium">Message from {data.from}</h4>,
              description:(
                <div>
                    <p className="my-4">{data.message}</p>
                    <div className="flex items-center gap-2">
                      <Link href={`/orders/${data.order_id}/chat`}>
                        <button style={{background:"#000000",color:"#ffffff"}} className="px-6 py-2 text-sm font-medium rounded-md">Reply</button>
                      </Link>
                      <Link href={`/orders/${data.order_id}`}>
                        <button style={{border:"0.5px solid #000000",color:"#000000"}} className="px-6 py-2 text-sm font-medium rounded-md">View Order</button>
                      </Link>
                    </div>
                  </div>
              ),
              closeIcon:<CircleCloseIcon/>,
              placement:"bottomRight",
              duration:0,
              icon:<SetapatLogo/>
            })
          
    }
    return {
        context,
        getMessageNotication,
        getNotification,
    }
}