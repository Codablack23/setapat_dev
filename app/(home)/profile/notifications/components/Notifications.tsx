import NotificationBellICon from "@/app/icons/notification-bell";
import EmptyNotication from "./EmptyNotifications";
import Loader from "./Loader";
import SetapatLogo from "@/app/icons/logo";
import { NotificationData } from "@/lib/interfaces";
import TrashIcon from "@/app/icons/trash";
import { DateTime } from "luxon";
import Link from "next/link";


interface Props{
    notifications:NotificationData[],
    loading:boolean,
}

interface NotificationProps{
    notification:NotificationData,
}

function NotificationCard(props: NotificationProps) {
    const {notification} = props;
    const date = DateTime.fromJSDate(new Date(notification.createdAt))
    return (
        <li className="bg-[#e3e3e3] px-4 my-[7px] py-[6px] md:py-[30px]">
            <header className="flex items-center sm:items-start gap-2">
                <div className="h-6 w-6 pt-6 sm:pt-0 sm:h-12 sm:w-12 flex items-center sm:items-start justify-center">
                    <SetapatLogo className="hidden md:inline-block" />
                    <SetapatLogo height={12} width={18} className="md:hidden" />
                </div>
                <p className="font-bold text-[10px] leading-3 sm:text-xl">{notification.title}</p>
                <button className="ml-auto h-6 w-6 sm:h-12 sm:w-12 flex items-start justify-center">
                    <TrashIcon className="hidden md:inline-block" height={24} width={20}/>
                    <TrashIcon className="md:hidden" height={18} width={14}/>
                </button>
            </header>
            <div className="px-8 sm:px-12 mt-2">
                <p className="font-light text-[10px] leading-3 sm:text-lg">{notification.message}</p>
                <div className="flex text-[10px] leading-3 sm:text-base items-center mt-[18px]">
                    <p className="flex-1 font-bold">{date.toRelativeCalendar()}</p>
                    <div className="flex-1">
                        <Link href={`/orders/${notification.payload}`}>
                            <button className="font-bold">View Order</button>
                        </Link>
                    </div>
                </div>
            </div>
        </li>
    )
}

export default function Notifications(props:Props){

    const {notifications, loading} = props;

    if(loading) return <Loader/>
    if(notifications.length === 0) return <EmptyNotication/>
    return (
        <div className="max-w-[724px] mx-auto">
            <header className="my-[7px]">
                <div className="flex items-center mx-4 h-14 sm:h-20 my-2 px-4 bg-[#e3e3e3]">
                    <NotificationBellICon className="hidden md:inline-block"/>
                    <NotificationBellICon height={24} width={24} className="md:hidden"/>
                    <p className="ml-2 text-base sm:text-lg font-bold">Notifications</p>
                </div>
            </header>
            <ul className="sm:px-4" >
                {notifications.map((notification) => (
                    <NotificationCard key={notification.order_id} notification={notification}/>
                ))}
            </ul>
        </div>
    )
}