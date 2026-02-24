/** @format */

"use client";
import Link from "next/link";
import React, { useContext, useState } from "react";
import { Image, Skeleton } from "antd";
import { AuthContext } from "../contexts/AuthContext";
import QuestionMarkIcon from "../icons/question-mark";
import AvatarIcon from "../icons/avatar";
import SearchByDesignType, {
  SearchDesignTypeModal,
} from "./components/SearchDesignType";
import { SideBar } from "./components/SideBar";
import { SidebarContext } from "../contexts/SidebarContext";
import Cart from "../icons/cart";
import NotificationContext from "../contexts/notifications/NotificationContext";

interface AuthUserNavProps {
  isLoggedIn: boolean;
}

export interface NotificationBadgeProps {
  hasNotification: boolean;
  count: number;
}

export function NotificationBadge({
  hasNotification,
  count,
}: NotificationBadgeProps) {
  if (!hasNotification) return null;
  return (
    <div className="absolute -top-1 -right-2 h-6 w-6 bg-[#FC0101] rounded-full flex items-center justify-center">
      <p className="text-[6px] lg:text-[12px] font-bold text-white">
        {count < 100 ? count : "99+"}
      </p>
    </div>
  );
}

function AuthUserNav(props: AuthUserNavProps) {
  const { user } = useContext(AuthContext);
  const { notifications } = useContext(NotificationContext);
  const { all } = notifications;
  const hasNotifications = all.length > 0;

  if (props.isLoggedIn) {
    return (
      <div className="hidden lg:flex items-center flex-1 gap-[13px] justify-end">
        <div className="relative">
          <Link href={"/cart/"} className="">
            <Cart height={36} width={36} />
          </Link>
          {/* <NotificationBadge
						hasNotification={hasOrderNotification}
						count={order.length}
					/> */}
        </div>
        <div className="relative">
          <Link href={"/help/"}>
            <QuestionMarkIcon width={36} height={36} />
          </Link>
          {/* <NotificationBadge
						hasNotification={hasDisputeNotification}
						count={dispute.length}
					/> */}
        </div>
        <div className="relative">
          <Link href={"/profile/"}>
            {user?.avatar ? (
              <div className="rounded-full bg-[#f0f0f0] h-9 w-9">
                <Image
                  src={user.avatar}
                  preview={false}
                  className="object-cover rounded-full h-9 w-9"
                  height={"100%"}
                  width={"100%"}
                  alt="profile picture"
                />
              </div>
            ) : (
              <AvatarIcon width={36} height={36} />
            )}
          </Link>
          <NotificationBadge
            hasNotification={hasNotifications}
            count={all.length}
          />
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-1 items-center justify-end font-[400]">
      <Link href={"/accounts/create/"}>
        <p className="mr-5 text-base cursor-pointer">Sign up</p>
      </Link>
      <Link href={"/accounts/login/"}>
        <p className="text-base cursor-pointer ">Log in</p>
      </Link>
    </div>
  );
}

export default function Navbar() {
  const [shown, setShown] = useState(false);
  const { shown: open, closeSidebar, openSidebar } = useContext(SidebarContext);

  function togglePopUp() {
    setShown(!shown);
  }
  const { user, loading } = useContext(AuthContext);

  function getAuthStatus() {
    if (user && !loading) {
      return true;
    }
    return false;
  }

  return (
    <>
      <SideBar open={open} closeModal={closeSidebar} />
      <nav className="shadow sticky top-0 bg-white h-[73px] flex items-center lg:h-[100px] z-[1000]">
        <div className="flex-1">
          <div className="flex shadow-none items-center justify-center lg:justify-between px-[17px] lg:px-[17px] max-w-[1126px] mx-auto">
            {/*  */}
            <div
              className={`flex flex-1 items-center ${
                user || loading ? "justify-center" : null
              } lg:justify-start`}
            >
              <button
                onClick={openSidebar}
                className="items-center hidden mr-4 lg:inline-flex"
              >
                <Image
                  src="/icons/menu.svg"
                  alt="menu"
                  width={24}
                  height={24}
                  preview={false}
                />
              </button>
              {/*  */}
              <Link href={"/"}>
                <div className="max-w-[500px] flex gap-[9px] lg:gap-[6px] items-center">
                  <Image
                    src="/icons/logo.svg"
                    alt="menu"
                    width={"120px"}
                    height={"100%"}
                    className="mt-2"
                    preview={false}
                  />
                  <div className="w-[66px] rounded-full h-[28px] flex items-center justify-center bg-setapat-black">
                    <p className="text-base font-light text-center text-white">
                      Beta
                    </p>
                  </div>
                </div>
              </Link>
            </div>
            <div className="max-w-[616px] w-full hidden lg:flex lg:flex-col items-center justify-center">
              <SearchByDesignType togglePopUp={togglePopUp} />
            </div>
            {loading ? (
              <div className="hidden md:flex gap-x-4 flex-1 justify-end items-center">
                <Skeleton.Avatar active size={36} />
                <Skeleton.Avatar active size={36} />
                <Skeleton.Avatar active size={36} />
              </div>
            ) : (
              <AuthUserNav isLoggedIn={getAuthStatus()} />
            )}
          </div>

          <div className="hidden main-container">
            <div className="flex items-center w-full mx-auto">
              <div className="flex items-center w-full p-2 bg-gray-200 rounded-md 100">
                <input
                  type="text"
                  placeholder="Search for Design Type"
                  className="bg-gray-200"
                />
                <button className="ml-auto">
                  <i className="bi bi-search"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      {shown ? <SearchDesignTypeModal togglePopUp={togglePopUp} /> : null}
    </>
  );
}
