/** @format */

import NotificationBellICon from "@/app/icons/notification-bell";

export default function EmptyNotication() {
	return (
		<div className="max-w-[600px] mx-auto">
			<header className="">
				<div className="flex items-center sm:h-20 my-2 px-4 bg-[#e3e3e3]">
					<i className="text-3xl bi bi-exclamation-triangle-fill"></i>
					<p className="ml-5 text-lg font-bold">Notifications</p>
				</div>
			</header>
			<div className="min-h-[500px] w-full pt-[74px] mt-[14px] lg:bg-[#F0F0F0] rounded-md flex lg:pt-[33px] justify-center">
				<div className="text-center">
					<NotificationBellICon
						className="mx-auto lg:hidden"
						fillColor="#D2D2D2"
						height={146}
						width={146}
					/>
					<NotificationBellICon
						className="mx-auto hidden lg:block"
						fillColor="#D2D2D2"
						height={284}
						width={283}
					/>
					<p className="mt-[14px] font-light lg:font-black text-[24px] lg:text-[48px]">
						No Notification
					</p>
					<p className="mt-[7px] lg:mt-[16px] text-xs lg:text-[24px]">
						Hi John, you have no notifications here.
					</p>
				</div>
			</div>
		</div>
	);
}
