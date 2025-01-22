"use client";
import Link from "next/link";
import Header from "./components/header";
import CartIcon from "@/app/icons/cart";
import CardIcon from "@/app/icons/card";
import RightIcon from "@/app/icons/right-icon";
import BottomBar from "../BottomBar";
import LinedTitle from "../profile/components/LinedTitle";

const helpLinks=[
    {
      id:1,
      href:"/orders/",
      title:"Orders Summary",
      Icon: CartIcon
    },
    {
      id:2,
      href:"/profile/payment-method",
      title:"Payment Method",
      Icon: CardIcon
    },
]

export default function Page(){
  return(
    <section className="px-4 md:mx-auto min-h-[80vh]">
      <Header
       title="Cart"/>
      <section className="max-w-[580px] mx-0 md:mx-auto">
        <LinedTitle title={"My Cart"}/>
       <div>
        <ul className="">
            {helpLinks.map(link=>(
               <Link key={link.id} href={link.href}>
                <li className="flex px-[14px] sm:px-[14px] gap-[7px] sm:gap-3 h-9 sm:h-[51px] mb-[7px] hover:bg-[#333333] hover:text-white transition-all text-sm md:text-lg items-center bg-gray-200 font-bold">
                    <span className="inline-flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9">
                        <link.Icon className="md:hidden" height={"18px"} width={"18px"}/>
                        <link.Icon className="hidden md:inline" height={"24px"} width={"24px"}/>
                    </span>
                    <p className="flex items-center font-medium text-xs sm:text-lg">{link.title}</p>
                    <button className="ml-auto flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9">
                      <RightIcon className="hidden md:inline" height={"24px"} width={"24px"} />
                      <RightIcon className="md:hidden" height={"12px"} width={"12px"} />
                    </button>
                </li>
               </Link>
            ))}
        </ul>
       </div>
      </section>
    </section>
  )
}