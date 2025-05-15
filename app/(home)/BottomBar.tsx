/** @format */

"use client";
import Link from "next/link";
import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import MobileHelpIcon from "../icons/mobile-help";
import CartIcon from "../icons/cart";
import MobileHomeIcon from "../icons/mobile-home";
import MobileProfileIcon from "../icons/mobile-profile";
import MobileMoreIcon from "../icons/mobile-more";
import { IconProps } from "@/lib/interfaces";
import { useRouter } from "next/navigation";
import { SidebarContext } from "../contexts/SidebarContext";
import NotificationContext from "../contexts/notifications/NotificationContext";
import { NotificationBadge } from "./Navbar";

type CallBack = () => any;
interface BottomBarLink {
	id: number;
	url: null | string;
	name: string;
	action?: (callBack: CallBack) => void;
	Icon: (props: IconProps) => JSX.Element;
	active: boolean;
	badge?: boolean;
}

const links: BottomBarLink[] = [
	{
		id: 1,
		url: "/",
		name: "home",
		Icon: MobileHomeIcon,
		active: true,
		badge: false,
	},
	{
		id: 2,
		url: "/cart",
		name: "orders",
		Icon: CartIcon,
		active: false,
		badge: false,
	},
	{
		id: 3,
		url: "/help",
		name: "help",
		Icon: MobileHelpIcon,
		active: false,
		badge: false,
	},
	{
		id: 4,
		url: "/profile",
		name: "profile",
		Icon: MobileProfileIcon,
		active: false,
		badge: true,
	},
	{
		id: 5,
		url: null,
		action: (callBack) => {
			callBack();
		},
		name: "more",
		Icon: MobileMoreIcon,
		active: false,
		badge: false,
	},
];

const getActiveClass = (
	current: string,
	incoming: string,
	activeClass: string,
) => {
	if (current === incoming) {
		return activeClass;
	}
};
interface BottomBarProps {
	currentTab: string;
}

interface BottomBarButtonProps extends BottomBarProps {
	link: BottomBarLink;
}

function BottomBarButton(props: BottomBarButtonProps) {
	const { openSidebar } = useContext(SidebarContext);
	const { currentTab, link } = props;
	const router = useRouter();

	const goToPage = () => {
		if (link.url) {
			return router.push(link.url);
		}
		if (link.action) {
			link.action(openSidebar);
		}
	};
	const { notifications } = useContext(NotificationContext);

	const { profile, order, dispute } = notifications;

	const hasOrderNotification = order.length > 0;
	const hasProfileNotification = profile.length > 0;
	return (
		<div
			onClick={goToPage}
			className={`flex-1 min-h-[54px] sm:min-h-[70px] cursor-pointer ${getActiveClass(
				currentTab,
				link.name,
				"bg-primary text-setapat-black",
			)} capitalize flex items-center justify-center`}
			key={link.id}>
			<div className="text-center ">
				<div className="relative text-center h-6 w-6 mx-auto items-center flex justify-center">
					<link.Icon />
					{link.badge && (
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
					)}
				</div>
				<p className="text-xs">{link.name}</p>
			</div>
		</div>
	);
}

export default function BottomBar(props: BottomBarProps) {
	const { user, loading } = useContext(AuthContext);
	const [shown, setShown] = useState(false);
	const [open, setOpen] = useState(false);

	const { currentTab } = props;

	if (user == null && !loading) return null;
	return (
		<div className="fixed z-[1000] sm:hidden bg-white bottom-0 left-0 w-full">
			<div className=" flex">
				{links.map((link) => (
					<BottomBarButton
						key={link.name}
						link={link}
						currentTab={currentTab}
					/>
				))}
			</div>
			{/* <div className="bg-[#333333] h-[15px]"></div> */}
		</div>
	);
}
//
