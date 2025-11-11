"use client";

import { AuthContext } from "@/app/contexts/AuthContext";
import { NotificationData, NotificationType } from "@/lib/interfaces";
import Notifications from "@/services/Notifications";
import SocketProvider from "@/services/Socket";
import { useState, useEffect, useContext, useCallback, useMemo } from "react";

export default function useUserNotifications() {
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<NotificationData[]>([]);

  const getNotificationsData = useCallback(async () => {
    try {
      const res = await Notifications.getNotifications();
      if (res.status === "success" && res.data.notifications) {
        setNotifications(res.data.notifications);
      }
    } catch (error) {
      console.error("Failed to fetch notifications", error);
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch initial notifications
  useEffect(() => {
    getNotificationsData();
  }, [getNotificationsData]);

  interface NewNotificationData {
    notification: NotificationData;
  }

  // Subscribe to socket notifications
  useEffect(() => {
    if (!user) return;

    const unsubscribe = SocketProvider.eventListener(
      "notifications",
      (data: any) => {
        console.log({ data });
        const notification = (data as NewNotificationData).notification;
        console.log("New Notification Event");

        setNotifications((prev) => [...prev, notification]);
      }
    );

    return () => unsubscribe();
  }, [user]); // ✅ removed getNotificationsData

  const profileNotifications = notifications.filter(
    ({ type }) => type === NotificationType.PROFILE
  );
  const disputeNotifications = notifications.filter(
    ({ type }) => type === NotificationType.DISPUTE
  );
  const orderNotifications = notifications.filter(
    ({ type }) => type === NotificationType.ORDER
  );
  const othersNotification = notifications.filter(
    ({ type }) => type === NotificationType.OTHERS
  );

  const notificationData = useMemo(() => {
    return {
      profile: profileNotifications,
      dispute: disputeNotifications,
      order: orderNotifications,
      all: notifications,
      others: othersNotification,
    };
  }, [
    disputeNotifications,
    notifications,
    orderNotifications,
    othersNotification,
    profileNotifications,
  ]);

  return {
    notifications: notificationData,
    loading,
    refetch: getNotificationsData,
  };
}
