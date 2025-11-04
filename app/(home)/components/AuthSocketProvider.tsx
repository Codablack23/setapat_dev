"use client";
import { AuthContext } from "@/app/contexts/AuthContext";
import SocketProvider from "@/services/Socket";
import { ReactNode, useCallback, useEffect, useContext } from "react";
import useNotification, {
  MessageNotificationData,
} from "@/hooks/useNotification";
import { ConfigProvider } from "antd";
import { MessageType } from "@/services/Chat";

interface Props {
  children: ReactNode;
}

export default function AuthSocketProvider(props: Props) {
  const { user } = useContext(AuthContext);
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
  }, [notifyUsers, listenforMessage, user]);

  return (
    <>
      {context}
      {props.children}
    </>
  );
}
