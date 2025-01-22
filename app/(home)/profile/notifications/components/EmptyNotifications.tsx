import NotificationBellICon from "@/app/icons/notification-bell";

export default function EmptyNotication(){
    return (
        <div className="max-w-xl mx-auto">
            <header className="">
                <div className="flex items-center sm:h-20 my-2 px-4 bg-[#e3e3e3]">
                    <i className="text-3xl bi bi-exclamation-triangle-fill"></i>
                    <p className="ml-5 text-lg font-bold">Notifications</p>
                </div>
            </header>
            <div className="min-h-[500px] w-full mt-[14px] bg-[#F0F0F0] rounded-md flex items-center justify-center">
                <div className="text-center">
                    <NotificationBellICon className="mx-auto" fillColor="#D2D2D2" height={284} width={284}/>
                    <p className="mt-[14px] font-bold text-4xl">No Notification</p>
                    <p className="mt-[7px] text-xl">Hi John, you have no notifications here.</p>
                </div>
            </div>
        </div>
    )
}