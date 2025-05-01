/** @format */

"use client";
import Accounts from "@/services/Accounts";
import { useState, useEffect } from "react";
import { BackHeader2 } from "../../components/shared/BackHeader";
import Notifications from "./components/Notifications";
import { NotificationData } from "@/lib/interfaces";

// //  <Link href={`/orders/${link.order_id}`}>
// <button>View Order</button>
// </Link>

export default function Page() {
	const [loading, setLoading] = useState(true);
	const [notifications, setNotifications] = useState<NotificationData[]>([]);
	useEffect(() => {
		const getNotificationsData = async () => {
			const res = await Accounts.getNotifications();
			setLoading(false);
			if (res.status === "success" && res.data.notifications) {
				setNotifications(res.data.notifications);
			}
		};
		getNotificationsData();
	}, []);
	return (
		<section>
			<div className="lg:mx-4">
				<BackHeader2 title="Notification" />
			</div>
			<section className="my-8 min-h-screen">
				<Notifications notifications={notifications} loading={loading} />
			</section>
		</section>
	);
}
