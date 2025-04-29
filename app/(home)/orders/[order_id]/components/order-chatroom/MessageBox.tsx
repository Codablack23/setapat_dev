/** @format */

import ChevronDown from "@/app/icons/chevron-down";
import ChatList from "./ChatList";
import { useContext } from "react";
import { ChatContext } from "@/app/contexts/ChatContext";

export default function MessageBox() {
	const { chats } = useContext(ChatContext);
	if (chats.length === 0) return null;
	return (
		<section className="bg-[#F0F0F0] w-full">
			<header className="bg-setapat-black text-white flex items-center pl-[14px] pr-[18px] lg:px-4 justify-between rounded-t-lg h-6 lg:h-[45px]">
				<p className="text-xs lg:text-base uppercase">MESSAGING</p>
				<button className="lg:pr-[12px]">
					<ChevronDown fillColor="#fff" className="hidden lg:inline-block" />
					<ChevronDown
						fillColor="#fff"
						width={12}
						height={7}
						className="lg:hidden"
					/>
				</button>
			</header>
			<ChatList />
		</section>
	);
}
