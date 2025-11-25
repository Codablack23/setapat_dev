/** @format */

"use client";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import MobileHelpIcon from "../icons/mobile-help";
import CartIcon from "../icons/cart";
import MobileHomeIcon from "../icons/mobile-home";
import MobileProfileIcon from "../icons/mobile-profile";
import MobileMoreIcon from "../icons/mobile-more";
import { IconProps } from "@/lib/interfaces";
import { useRouter } from "next/navigation";
import { SidebarContext } from "../contexts/SidebarContext";
import { useNotificationContext } from "@/app/contexts/notifications";
import { Image } from "antd";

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
	currentTab?: string;
}

interface BottomBarButtonProps extends BottomBarProps {
	link: BottomBarLink;
	isAvatar?: boolean;
}

function BottomBarButton(props: BottomBarButtonProps) {
	const { user } = useContext(AuthContext);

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

	const { notifications } = useNotificationContext();
	const hasNotifications = notifications.all.length > 0;
	const count = notifications.all.length;

	return (
		<div
			onClick={goToPage}
			className={`flex-1 min-h-[54px] sm:min-h-[70px] cursor-pointer ${getActiveClass(
				currentTab ?? "home",
				link.name,
				"bg-primary text-setapat-black",
			)} capitalize flex items-center justify-center`}
			key={link.id}>
			<div className="text-center ">
				<div className="relative flex items-center justify-center w-6 h-6 mx-auto text-center">
					{props.isAvatar ? (
						user?.avatar ? (
							<Image
								width={24}
								height={24}
								alt={user.firstname}
								className="rounded-full"
								src={user.avatar}
								preview={false}
							/>
						) : (
							<link.Icon />
						)
					) : (
						<link.Icon />
					)}
					{hasNotifications && link.badge && (
						<div className="absolute -top-0 -right-0 lg:-top-1 lg:-right-2 w-3 h-3 lg:h-6 lg:w-6 bg-[#FC0101] rounded-full flex items-center justify-center">
							<p className="text-[6px] lg:text-[12px] font-bold text-white">
								{count > 99 ? `${99}+` : count}
							</p>
						</div>
					)}
				</div>
				<p className="text-xs">{link.name}</p>
			</div>
		</div>
	);
}

export default function BottomBar(props: BottomBarProps) {
	const { user, loading } = useContext(AuthContext);
	const { currentTab } = props;

	if (user == null && !loading) return null;
	return (
		<div className="fixed z-[1000] md:hidden bg-white bottom-0 left-0 w-full">
			<div className="flex ">
				{links.map((link) => (
					<BottomBarButton
						key={link.name}
						link={link}
						isAvatar={link.name == "profile"}
						currentTab={currentTab}
					/>
				))}
			</div>
			{/* <div className="bg-[#333333] h-[15px]"></div> */}
		</div>
	);
}
