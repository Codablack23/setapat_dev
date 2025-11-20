/** @format */
"use client";
import CircleCloseIcon from "@/app/icons/close-circle";
import SetapatLogo from "@/app/icons/setapat logo";
import { MessageType } from "@/services/Chat";
import { notification } from "antd";
import Link from "next/link";
import { v4 } from "uuid";

interface Data {
  [key: string]: any;
}

export interface MessageNotificationData {
  type?: string;
  message: {
    from: string;
    content: string;
    order_id?: string;
    caption?: string;
    messageType: MessageType;
    target: string;
  };
}

export default function useNotification() {
  const [api, context] = notification.useNotification();

  const getNotification = (data?: Data) => {
  const key = v4();
  const closeNotification = () => api.destroy(key);

  api.success({
    key, // <-- FIXED
    message: <h4 className="font-medium">{data?.title}</h4>,
    description: (
      <div>
        <p className="my-4">{data?.message}</p>
        <Link onClick={closeNotification} href={`/orders/${data?.order_id}`}>
          <button
            style={{ background: "#FFCC00", color: "#000000" }}
            className="px-6 py-2 text-sm font-medium rounded-md"
          >
            View Order
          </button>
        </Link>
      </div>
    ),
    closeIcon: <CircleCloseIcon />,
    placement: "bottomRight",
    duration: 0,
    icon: <SetapatLogo />,
  });
};


  const getMessageNotication = (data?: MessageNotificationData) => {
    const key = v4();
    const closeNotification = () => {
      api.destroy(key);
    };

    const url = window?.location?.href;

    const notificationUrl = `orders/${data?.message.order_id}`;

    if (
      url.toLowerCase().includes(notificationUrl) &&
      data?.type != "NOTIFICATION"
    )
      return;

    if (
      url.toLowerCase().includes(notificationUrl) &&
      data?.message.caption?.toLowerCase().includes("your order is completed")
    ) {
      window?.location.reload();
      return;
    }

    api.success({
	  key,
      message: (
        <h4 className="font-bold lg:text-lg text-xs">
          {data?.message.caption ?? "Message from Setapat"}
        </h4>
      ),
      description: (
        <div>
          <p className="my-4 text-xs lg:text-lg">{data?.message?.content}</p>
          <div className="flex items-center gap-2">
            <div className="w-[180px] text-[#ffffff]">
              <Link
                href={`/orders/${data?.message.order_id}#chatroom`}
                className="text-[#ffffff] w-full"
              >
                <button
                  onClick={closeNotification}
                  style={{ background: "#333333", color: "#ffffff" }}
                  className="px-8 py-1 lg:py-2 w-[180px] text-sm font-medium rounded-lg lg:rounded-md"
                >
                  Reply
                </button>
              </Link>
            </div>

            <div>
              <Link
                onClick={closeNotification}
                href={`/orders/${data?.message?.order_id}`}
              >
                <button
                  onClick={closeNotification}
                  style={{ background: "#FFCC00", color: "#000000" }}
                  className="lg:px-6 px-5 py-1 lg:py-2 text-sm lg:w-[160px] font-medium rounded-lg lg:rounded-md"
                >
                  View Order
                </button>
              </Link>
            </div>
          </div>
        </div>
      ),
      closeIcon: <CircleCloseIcon />,
      placement: "bottomRight",
      duration: 0,
      icon: <SetapatLogo />,
    });
  };

  return {
    context,
    getMessageNotication,
    getNotification,
  };
}
