"use client";

import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "@/app/contexts/AuthContext";
import Accounts from "@/services/Accounts";
import { useRouter } from "next/navigation";
import { message } from "antd";
import CartIcon from "@/app/icons/cart";
import LockIcon from "@/app/icons/lock";
import BellIcon from "@/app/icons/bell";
import FavIcon from "@/app/icons/fav";
import CardIcon from "@/app/icons/card";
import RightIcon from "@/app/icons/right-icon";
import LinedTitle from "./LinedTitle";
import Header from "../../help/components/header";
import EditIcon from "@/app/icons/edit";
import ItemLink from "../../components/shared/ItemLink";


const AccountLinks=[
    {id:1,href:"/orders",title:"Order Summary", Icon: CartIcon},
    {id:2,href:"/profile/favorite",title:"Favourite", Icon: FavIcon},
    {id:3,href:"/profile/notifications",title:"Notifications", Icon: BellIcon},
]

const SettingsLinks=[
    {id:1,href:"/profile/edit",title:"Change Password", Icon: LockIcon},
    {id:2,href:"/profile/payment-method",title:"Payment", Icon: CardIcon},
]

export default function ProfileDetails(){
    const {user} = useContext(AuthContext)
    const router = useRouter()
    const logout = async()=>{
        const res = await Accounts.logout()

        if(res.status === "success"){
            return window.location.assign("/accounts/login")
        }
        message.error("Sorry could not log you out try again")
    }
    return(
       user?
       <section className="min-h-[80vh] sm:min-h-[100vh]">
        <Header
            title="Profile"
            />
            <section className="text-[#333333]">

               <div className="max-w-xl mx-auto">
               <div className="flex text-sm items-center h-[56px] sm:h-[79px] px-[14px]  bg-[#E3E3E3] font-semibold justify-between">
                    <div className="flex items-center gap-4">
                        <div>
                            <div className="h-10 w-10 rounded-full bg-gray-500"></div>
                        </div>
                        <p className="text-sm md:text-xl font-bold">Hi, {user.firstName}</p>
                    </div>
                    <Link href={"/profile/edit"}>
                    <button className="flex items-center gap-2">
                        <span className="text-xs font-light sm:font-normal md:text-lg">Edit Profile</span>
                        <span className="inline-flex items-center justify-center h-6 w-6 sm:h-12 md:h-12">
                            <EditIcon className="md:hidden" height={"18px"} width={"18px"}/>
                            <EditIcon className="hidden md:inline-block" width={"36px"} height={"36px"}/>
                        </span>
                    </button>
                    </Link>
                </div>
               <div className="sm:mt-5">
                    <LinedTitle title="My Account"/>
                    <ul className="">
                        {AccountLinks.map (link=>(
                            <Link key={link.id} href={link.href}>
                                <ItemLink {...link}/>
                            </Link>
                        ))}
                    </ul>
                </div>
                <div className="mt-[14px] sm:mt-8">
                    <LinedTitle title="My Settings"/>
                    <ul className="">
                        {SettingsLinks.map(link=>(
                            <Link key={link.id} href={link.href}>
                                <ItemLink {...link}/>
                            </Link>
                        ))}
                    </ul>
                </div>
                <div className="flex mb-auto text-sm md:text-base mt-[100px] sm:mt-[89px] font-light sm:font-semibold items-center justify-between my-5">
                    <button onClick={logout}>Logout</button>
                    <Link href={"/accounts/confirm-delete"}>
                        <button >Delete My Account</button>
                    </Link>
                </div>
               </div>
            </section>
       </section>
       :null
    )
}