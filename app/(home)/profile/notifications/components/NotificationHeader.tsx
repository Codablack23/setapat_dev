import NotificationBellICon from "@/app/icons/notification-bell";

export default function NotificationHeader() {
    return (
        <header className="my-[7px] mx-auto px-4 lg:px-0 max-w-[1126px]">
            <div className="flex items-center h-14 sm:h-20 my-2 px-4 bg-[#e3e3e3]">
                <NotificationBellICon className="hidden lg:inline-block" />
                <NotificationBellICon height={24} width={24} className="lg:hidden" />
                <p className="ml-2 text-base font-bold sm:text-lg">Notifications</p>
            </div>
        </header>
    )
}