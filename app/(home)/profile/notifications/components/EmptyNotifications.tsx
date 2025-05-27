/** @format */

import NotificationBellICon from "@/app/icons/notification-bell";
import NotificationHeader from "./NotificationHeader";
import { useContext } from "react";
import { AuthContext } from "@/app/contexts/AuthContext";

export default function EmptyNotication() {
	const {user} = useContext(AuthContext)
	return (
		<div className="max-w-[600px] mx-auto">
			<NotificationHeader/>
			<div className="min-h-[500px] w-full pt-[74px] mt-[14px] lg:bg-[#F0F0F0] rounded-md flex lg:pt-[33px] justify-center">
				<div className="text-center">
					<NotificationBellICon
						className="mx-auto lg:hidden"
						fillColor="#D2D2D2"
						height={146}
						width={146}
					/>
					<NotificationBellICon
						className="hidden mx-auto lg:block"
						fillColor="#D2D2D2"
						height={284}
						width={283}
					/>
					<p className="mt-[14px] font-light lg:font-black text-[24px] lg:text-[48px]">
						No Notification
					</p>
					<p className="mt-[7px] lg:mt-[16px] text-xs lg:text-[24px]">
						Hi {user?.firstName ?? user?.lastName}, you have no notifications here.
					</p>
				</div>
			</div>
		</div>
	);
}
