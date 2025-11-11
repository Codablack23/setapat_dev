"use client";
import { AuthContext } from "@/app/contexts/AuthContext";
import SocketProvider from "@/services/Socket";
import { ReactNode, useCallback, useEffect, useContext } from "react";
import useNotification, {
  MessageNotificationData,
} from "@/hooks/useNotification";
import { ConfigProvider } from "antd";
import { MessageType } from "@/services/Chat";
import useUserNotifications from "@/hooks/useUserNotifications";

interface Props {
  children: ReactNode;
}

export default function AuthSocketProvider(props: Props) {
  const { user } = useContext(AuthContext);
  const {refetch} = useUserNotifications()
  const { context, getMessageNotication, getNotification } = useNotification();

  const notifyUsers = useCallback(getNotification, [getNotification]);
  const listenforMessage = useCallback(getMessageNotication, [
    getMessageNotication,
  ]);

  useEffect(() => {
    if (user) {
      SocketProvider.connectUser(user.email, user.id ?? user.id);
      SocketProvider.eventListener("connected", (data) => {
        console.log(data);
      }); 
      SocketProvider.eventListener("notifications", (data) => {
        refetch()
      });
      const unsubscribeFromNotification = SocketProvider.eventListener(
        "notify-user",
        notifyUsers
      );
      const unsubscribeFromMessageNotification = SocketProvider.eventListener(
        "new-message",
        (data) => {
          listenforMessage(data as MessageNotificationData);
        }
      );

      return () => {
        unsubscribeFromNotification();
        unsubscribeFromMessageNotification();
      };
    }
  }, [notifyUsers, listenforMessage, user,refetch]);

  return (
    <>
      {context}
      {props.children}
    </>
  );
}
