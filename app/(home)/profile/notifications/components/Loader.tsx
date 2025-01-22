'use client';
import NotificationBellICon from "@/app/icons/notification-bell";
import { Skeleton } from "antd";

function NotificationLoader(){
    return (
        <div className="bg-gray-50 p-8 rounded-md my-8">
            <header className="flex items-center gap-4">
                <Skeleton.Avatar active/>
                <Skeleton.Button block active/>
                <Skeleton.Button/>
            </header>
            <div className="my-2 px-12 pr-20 py-8">
                <Skeleton paragraph={{rows:4}}/>
            </div>
        </div>
    )
}

export default function Loader(){
    return(
        <section className="max-w-[724px] px-4 mx-auto">
            <NotificationLoader/>
            <NotificationLoader/>
            <NotificationLoader/>
        </section>
    )
}