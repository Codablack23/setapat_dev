/** @format */

"use client";
import Link from "next/link";
import React, { useContext, useState } from "react";
import { Image } from "antd";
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

export function NotificationBadge({ hasNotification, count }: NotificationBadgeProps) {
	if (!hasNotification) return null;
	return (
		<div className="absolute -top-1 -right-2 h-6 w-6 bg-[#FC0101] rounded-full flex items-center justify-center">
			<p className="text-[16px] font-black text-white">
				{count < 11 ? count : "10+"}
			</p>
		</div>
	);
}

function AuthUserNav(props: AuthUserNavProps) {
	const { notifications } = useContext(NotificationContext);

	const { profile, order, dispute } = notifications;

	const hasOrderNotification = order.length > 0;
	const hasProfileNotification = profile.length > 0;
	const hasDisputeNotification = dispute.length > 0;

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
						<AvatarIcon width={36} height={36} />
					</Link>
					<NotificationBadge
						hasNotification={hasOrderNotification || hasProfileNotification}
						count={
							order.length > 0
								? order.length
								: profile.length > 0
								? profile.length
								: 0
						}
					/>
				</div>
			</div>
		);
	}
	return (
		<div className="flex flex-1 items-center justify-end font-[400]">
			<Link href={"/accounts/create/"}>
				<p className="cursor-pointer mr-5 text-base">Sign up</p>
			</Link>
			<Link href={"/accounts/login/"}>
				<p className="cursor-pointer text-base ">Log in</p>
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
					<div className="flex shadow-none items-center justify-center lg:justify-between px-[17px] lg:px-[17px] main-container">
						{/*  */}
						<div
							className={`flex flex-1 items-center ${
								user ? "justify-center" : null
							} md:justify-start`}>
							<button
								onClick={openSidebar}
								className="lg:inline-flex items-center hidden mr-4">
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
								<div className="max-w-[500px]">
									<Image
										src="/icons/logo.svg"
										alt="menu"
										width={"120px"}
										height={"100%"}
										className="mt-2"
										preview={false}
									/>
								</div>
							</Link>
						</div>
						<div className="max-w-[600px] w-full hidden lg:flex lg:flex-col items-center justify-center">
							<SearchByDesignType togglePopUp={togglePopUp} />
						</div>
						<AuthUserNav isLoggedIn={getAuthStatus()} />
					</div>

					<div className="main-container hidden">
						<div className="flex items-center w-full mx-auto">
							<div className="flex 100 bg-gray-200 p-2 w-full rounded-md  items-center">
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
