/** @format */

import ChatList from "./ChatList";
import { useContext } from "react";
import { ChatContext } from "@/app/contexts/ChatContext";

export default function MessageBox() {
	const { chats } = useContext(ChatContext);
	if (chats.length === 0) return null;
	return (
		<section className="w-full">
			<ChatList />
		</section>
	);
}
