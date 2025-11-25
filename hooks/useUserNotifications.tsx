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
            setNotifications([]); // Optional: Set empty notifications in case of an error.
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        getNotificationsData();
    }, [getNotificationsData]);

    const profileNotifications = notifications.filter(({ type }) => type === NotificationType.PROFILE);
    const disputeNotifications = notifications.filter(({ type }) => type === NotificationType.DISPUTE);
    const orderNotifications = notifications.filter(({ type }) => type === NotificationType.ORDER);
    const othersNotification = notifications.filter(({ type }) => type === NotificationType.OTHERS);

    useEffect(() => {
        if (user) {
            const connectUser = async () => {
                try {
                    await SocketProvider.connectUser(user.email, user.id);
                    SocketProvider.eventListener("connected user", (data) => {
                        // Handle connection response if needed
                    });

                    const unsubscribeFromNotification = SocketProvider.eventListener("notify-user", () => {
                        getNotificationsData();
                    });

                    const unsubscribeFromMessageNotification = SocketProvider.eventListener("message", () => {
                        getNotificationsData();
                    });

                    return () => {
                        unsubscribeFromNotification();
                        unsubscribeFromMessageNotification();
                    };
                } catch (error) {
                    console.error("Socket connection error", error);
                }
            };

            connectUser();
        }
    }, [user, getNotificationsData]);

    return {
        notifications: {
            profile: profileNotifications,
            dispute: disputeNotifications,
            order: orderNotifications,
            all: notifications,
            others: othersNotification,
        },
        loading,
        refetch: getNotificationsData, // Optionally expose refetch function
    };
}
