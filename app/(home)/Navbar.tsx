/** @format */

"use client";
import Link from "next/link";
import React, { useContext, useState } from "react";
import { Image } from "antd";
import { AuthContext } from "../contexts/AuthContext";
import CartIconOutlined from "../icons/cart-outline";
import QuestionMarkIcon from "../icons/question-mark";
import AvatarIcon from "../icons/avatar";

interface AuthUserNavProps {
	isLoggedIn: boolean;
}
function AuthUserNav(props: AuthUserNavProps) {
	if (props.isLoggedIn) {
		return (
			<div className="hidden md:flex flex-1 items-center gap-4 justify-end">
				<Link href={"/cart/"}>
					<CartIconOutlined height={22} width={22} />
				</Link>
				<Link href={"/help/"}>
					<QuestionMarkIcon width={32} height={32} />
				</Link>
				<Link href={"/profile/"}>
					<AvatarIcon />
				</Link>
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

import SearchByDesignType, {
	SearchDesignTypeModal,
} from "./components/SearchDesignType";
import { SideBar } from "./components/SideBar";
import { SidebarContext } from "../contexts/SidebarContext";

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
			<nav className="md:shadow sticky top-0 bg-white h-[54px] lg:h-[105px] z-[1000] lg:py-[20px]">
				<div className="flex shadow md:shadow-none py-[10.93px] items-center justify-center md:justify-between px-[17px] lg:p-2 sm:p-4 main-container">
					{/*  */}
					<div
						className={`flex flex-1 items-center ${
							user ? "justify-center" : null
						} md:justify-start`}>
						<button
							onClick={openSidebar}
							className="md:inline-flex items-center hidden mr-4">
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
					<SearchByDesignType togglePopUp={togglePopUp} />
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
			</nav>
			{shown ? <SearchDesignTypeModal togglePopUp={togglePopUp} /> : null}
		</>
	);
}
