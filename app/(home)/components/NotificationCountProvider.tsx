"use client";

import { NotificationContext } from "@/app/contexts/notifications";
import { NotificationData } from "@/lib/interfaces";
import SocketProvider from "@/services/Socket";
import { ReactNode, useContext, useEffect } from "react";

interface NotificationCountProviderProps {
  children: ReactNode;
}

interface NewNotificationData {
  notification: NotificationData;
}

export default function NotificationCountProvider({
  children,
}: NotificationCountProviderProps) {
  const { refetch } = useContext(NotificationContext);

  // Subscribe to socket notifications
  useEffect(() => {
    const unsubscribe = SocketProvider.eventListener(
      "notifications",
      (data: any) => {
        const notificationData = data as NewNotificationData;
        refetch();
      }
    );

    return () => unsubscribe();
  }, [refetch]);

  return <>{children}</>;
}
