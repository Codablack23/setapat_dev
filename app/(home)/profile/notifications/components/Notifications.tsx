/** @format */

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
import NotificationHeader from "./NotificationHeader";
import { useEffect } from "react";

interface Props {
	notifications: NotificationData[];
	loading: boolean;
	refetch: () => void;
}

interface NotificationProps {
	notification: NotificationData;
	refetch: () => void;
}

function NotificationCard(props: NotificationProps) {
	const { openAlert } = useAlert();
	const { notification, refetch } = props;
	const date = DateTime.fromJSDate(new Date(notification.created_at));
	const { loading, deleteNotification } = useDeleteNotification(
		notification.id,
	);
	const [confirmationOpen, openConfirmation, closeConfirmation] = useModal();

	const handleDeleteNotification = () => {
		deleteNotification({
			onFinish: () => {
				closeConfirmation();
				refetch();
			},
			onError(error) {
				openAlert({
					alertType: "error",
					message:
						(error as string) ??
						"An error occurred could not delete notification",
				});
			},
		});
	};

	return (
		<div>
			<SetapatConfirmationModal
				isOpen={confirmationOpen}
				onCancel={closeConfirmation}
				onContinue={handleDeleteNotification}
				title={"Confirm Delete Notification"}
				description={
					"Are you sure you want to delete this Notification this cannot be reversed"
				}
				loadingContinue={loading}
			/>
			<li className="bg-[#e3e3e3] lg:px-4 pl-[31px] my-[7px] py-[6px] md:py-[30px]">
				<header className="flex items-center gap-2 sm:items-start">
					<div className="flex items-center justify-center w-6 h-6 pt-6 sm:pt-0 sm:h-12 sm:w-12 sm:items-start">
						<SetapatLogo className="hidden md:inline-block" />
						<SetapatLogo height={12} width={18} className="lg:hidden" />
					</div>
					<p className="font-bold text-[10px]  leading-3 sm:text-xl">
						{notification.caption}
					</p>
					<button
						onClick={openConfirmation}
						className="ml-auto mr-[12px] lg:mr-0 pt-[12px] lg:pt-0 h-6 w-6 sm:h-12 sm:w-12 flex items-start justify-center">
						<TrashIcon
							className="hidden lg:inline-block"
							height={24}
							width={20}
						/>
						<TrashIcon className="lg:hidden" height={18} width={14} />
					</button>
				</header>
				<div className="px-8 sm:px-14 mt-[5px] lg:mt-2">
					<li>
						<p className="font-light text-[10px] w-[200px] lg:w-[360px] leading-3 sm:text-lg">
							{notification.description}
						</p>
						<div className="flex text-[10px] leading-3 sm:text-base items-center mt-[32px] lg:mt-[18px]">
							<p className="flex-1 font-normal capitalize lg:font-bold">
								{date.toRelativeCalendar()}
							</p>
							<div className="flex-1">
								{notification.type === "ORDER" && notification.order.id && (
									<Link href={`/orders/${notification.order.id}`}>
										<button className="font-normal lg:font-bold">
											View Order
										</button>
									</Link>
								)}
							</div>
						</div>
					</li>
				</div>
			</li>
		</div>
	);
}

export default function Notifications(props: Props) {
	const { notifications, loading, refetch } = props;

	useEffect(()=>{
		refetch()
	},[refetch])

	if (loading) return <Loader />;
	if (notifications.length == 0) return <EmptyNotication />;
	return (
		<div className="max-w-[615px] mx-auto">
			<NotificationHeader />
			<ul className="px-4 lg:px-0">
				{notifications
					.sort((a, b) => {
						const dateA = new Date(a.createdAt).getTime();
						const dateB = new Date(b.createdAt).getTime();

						return dateB - dateA;
					})
					.map((notification) => (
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
