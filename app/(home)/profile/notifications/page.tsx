/** @format */

"use client";
import { useState } from "react";
import { BackHeader2 } from "../../components/shared/BackHeader";
import Notifications from "./components/Notifications";
import {useNotificationContext} from "@/app/contexts/notifications";

// //  <Link href={`/orders/${link.order_id}`}>
// <button>View Order</button>
// </Link>

export default function Page() {
	const {notifications,loading,refetch} = useNotificationContext()

	return (
		<section>
			<div className="max-w-[1126px] mx-auto px-4">
				<BackHeader2 title="Notification" />
			</div>
			<section className="min-h-screen lg:my-8">
				<Notifications
					notifications={notifications.all}
					loading={loading}
					refetch={refetch}
				/>
			</section>
		</section>
	);
}
