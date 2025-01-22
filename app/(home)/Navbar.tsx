"use client"
import Link from "next/link"
import React, { useContext, useState } from "react"
import { Image } from "antd"
import { AuthContext } from "../contexts/AuthContext"
import CartIconOutlined from "../icons/cart-outline"
import QuestionMarkIcon from "../icons/question-mark"
import AvatarIcon from "../icons/avatar"

import SearchByDesignType, { SearchDesignTypeModal } from "./components/SearchDesignType"
import { SideBar } from "./components/SideBar"
import { SidebarContext } from "../contexts/SidebarContext"


export default function Navbar(){
    const [shown,setShown] = useState(false)
    const {shown:open,closeSidebar,openSidebar} = useContext(SidebarContext)

    function togglePopUp(){
        setShown(!shown)
    }
    const {user,loading} = useContext(AuthContext)
    return (
     <>
        <SideBar open={open} closeModal={closeSidebar}/>
        <nav className="md:shadow sticky top-0 bg-white z-[1000]">
        <div className="flex shadow md:shadow-none items-center justify-center md:justify-between p-2 sm:p-4 main-container">
            <div className={`flex flex-1 items-center ${user?"justify-center":null} md:justify-start`}>
                <button onClick={openSidebar} className="md:inline-flex items-center hidden mr-4">
                    <Image
                    src="/icons/menu.svg"
                    alt="menu"
                    width={24}
                    height={24}
                    preview={false}
                    />
                </button>
                <Link href={"/"}>
                    <div className="max-w-[500px]">
                        <Image
                        src="/icons/logo.svg"
                        alt="menu"
                        width={"100%"}
                        height={"100%"}
                        className="mt-2"
                        preview={false}
                        />
                    </div>
                </Link>
            </div>
            <SearchByDesignType
            togglePopUp={togglePopUp}
            />
            {user && !loading?
            (<div className="hidden md:flex flex-1 items-center gap-4 justify-end">
            <Link href={"/cart/"}>
                <CartIconOutlined
                height={22}
                width={22}
                />
            </Link>
            <Link href={"/help/"}>
                <QuestionMarkIcon
                width={32}
                height={32}
                />
            </Link>
            <Link href={"/profile/"}>
                <AvatarIcon/>
            </Link>
            </div>)
            :( <div className="flex flex-1 items-center justify-end">
                <Link href={"/accounts/create/"}>
                    <p className="cursor-pointer mr-5 text-base font-medium">Sign up</p>
                </Link>
                <Link href={"/accounts/login/"}>
                    <p className="cursor-pointer text-base font-medium">Log in</p>
                </Link>
            </div>)
            }
        </div>
        <div className="main-container hidden">
        <div className="flex items-center w-full mx-auto">
                <div className="flex 100 bg-gray-200 p-2 w-full rounded-md  items-center">
                    <input type="text" placeholder="Search for Design Type" className="bg-gray-200"  />
                    <button className="ml-auto">
                        <i className="bi bi-search"></i>
                    </button>
                </div>
            </div>
        </div>
      </nav>
      {
        shown?
        <SearchDesignTypeModal togglePopUp={togglePopUp}/>
        :null
      }
     </>
    )
}