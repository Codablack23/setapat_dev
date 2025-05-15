/** @format */

import NotificationBellICon from "@/app/icons/notification-bell";
import EmptyNotication from "./EmptyNotifications";
import Loader from "./Loader";
import SetapatLogo from "@/app/icons/logo";
import { NotificationData } from "@/lib/interfaces";
import TrashIcon from "@/app/icons/trash";
import { DateTime } from "luxon";
import Link from "next/link";
import useDeleteNotification from "@/hooks/useDeleteNotifications";
import useModal from "@/hooks/useModal";
import SetapatConfirmationModal from "@/app/setapat-components/SetapatConfirmation";
import { useAlert } from "@/app/contexts/Alert";

interface Props {
	notifications: NotificationData[];
	loading: boolean;
	refetch:()=>void;
}

interface NotificationProps {
	notification: NotificationData;
	refetch:()=>void;
}

function NotificationCard(props: NotificationProps) {
	const {openAlert} = useAlert()
	const { notification,refetch } = props;
	const date = DateTime.fromJSDate(new Date(notification.createdAt));
	const {loading,deleteNotification} = useDeleteNotification(notification.id);
	const [confirmationOpen,openConfirmation,closeConfirmation] = useModal()

	const handleDeleteNotification = () => {
		deleteNotification({
			onFinish:()=>{
				closeConfirmation()
				refetch()
			},
			onError(error) {
				openAlert({
					alertType: "error",
					message:error as string ?? "An error occurred could not delete notification"
				})
			},
		})
	}

	return (
		<>
		<SetapatConfirmationModal
		    isOpen={confirmationOpen}
			onCancel={closeConfirmation}
			onContinue={handleDeleteNotification}
			title={"Confirm Delete Notification"}
			description={"Are you sure you want to delete this Notification this cannot be reversed"}
			loadingContinue={loading}
		/>
		<li className="bg-[#e3e3e3] lg:px-4 pl-[31px] my-[7px] py-[6px] md:py-[30px]">
			<header className="flex items-center sm:items-start gap-2">
				<div className="h-6 w-6 pt-6 sm:pt-0 sm:h-12 sm:w-12 flex items-center sm:items-start justify-center">
					<SetapatLogo className="hidden md:inline-block" />
					<SetapatLogo height={12} width={18} className="lg:hidden" />
				</div>
				<p className="font-bold text-[10px]  leading-3 sm:text-xl">
					{notification.title}
				</p>
				<button onClick={openConfirmation} className="ml-auto mr-[12px] lg:mr-0 pt-[12px] lg:pt-0 h-6 w-6 sm:h-12 sm:w-12 flex items-start justify-center">
					<TrashIcon
						className="hidden lg:inline-block"
						height={24}
						width={20}
					/>
					<TrashIcon className="lg:hidden" height={18} width={14} />
				</button>
			</header>
			<div className="px-8 sm:px-12 mt-[5px] lg:mt-2">
				<p className="font-light text-[10px] w-[200px] lg:w-[360px] leading-3 sm:text-lg">
					{notification.message}
				</p>
				<div className="flex text-[10px] leading-3 sm:text-base items-center mt-[32px] lg:mt-[18px]">
					<p className="flex-1 font-normal lg:font-bold capitalize">
						{date.toRelativeCalendar()}
					</p>
					<div className="flex-1">
						{(notification.type === "ORDER" && notification.payload.order_id) && (
							<Link href={`/orders/${notification.payload.order_id}`}>
								<button className=" font-normal lg:font-bold">View Order</button>
							</Link>
						)}
					</div>
				</div>
			</div>
		</li>
		</>
	);
}

export default function Notifications(props: Props) {
	const { notifications, loading,refetch } = props;

	if (loading) return <Loader />;
	if (notifications.length === 0) return <EmptyNotication />;
	return (
		<div className="max-w-[724px] mx-auto">
			<header className="my-[7px]">
				<div className="flex items-center mx-4 h-14 sm:h-20 my-2 px-4 bg-[#e3e3e3]">
					<NotificationBellICon className="hidden lg:inline-block" />
					<NotificationBellICon height={24} width={24} className="lg:hidden" />
					<p className="ml-2 text-base sm:text-lg font-bold">Notifications</p>
				</div>
			</header>
			<ul className="sm:px-4">
				{notifications.map((notification) => (
					<NotificationCard
						key={notification.id}
						notification={notification}
						refetch={refetch}
					/>
				))}
			</ul>
		</div>
	);
}
