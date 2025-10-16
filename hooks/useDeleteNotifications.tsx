import Accounts from "@/services/Auth";
import Notifications from "@/services/Notifications";
import { useCallback, useState } from "react";

type DeleteNotificationParams = {
    onFinish?: () => void;
    onError?: (error: unknown) => void;
}

export default function useDeleteNotification(id: string) {
    const [loading, setLoading] = useState(false);

    const deleteNotification = useCallback(async (params?: DeleteNotificationParams) => {
        setLoading(true);
        try {

            const res = await Notifications.deleteNotification(id);
            if (res?.status !== "success") {
                params?.onError?.(res.message ?? "An unknown error occured please try again later");
                return;
            }
            params?.onFinish?.();
        } catch (error) {
            params?.onError?.((error as Error).message ?? "An unknown error occured please try again later");

        } finally {
            setLoading(false);
        }

    }, [id])

    return {
        loading,
        deleteNotification
    }

}