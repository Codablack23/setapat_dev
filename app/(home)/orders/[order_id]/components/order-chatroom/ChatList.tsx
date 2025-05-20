/** @format */

import { AuthContext } from "@/app/contexts/AuthContext";
import { useContext, useEffect, useMemo, useRef } from "react";
import AttachmentMessage from "./AttachmentMessage";
import ChatMessage from "./ChatMessage";
import { ChatContext } from "@/app/contexts/ChatContext";
import SubmissionMessage from "./SubmissionMessage";
import { DateTime } from "luxon";
import { ChatData } from "@/services/Chat";

interface DateMap {
	[key: string]: {
		chats: ChatData[],
		date: string,
	}
}

export default function ChatList() {
	const { user } = useContext(AuthContext);
	const { chats } = useContext(ChatContext);
	const chatListRef = useRef<HTMLUListElement | null>(null);

	const groupedChats = useMemo(() => {
		const dateMapRes: Record<string, { chats: ChatData[]; date: DateTime }> = {};

		chats.forEach(chat => {
			const createdAtDate = new Date(chat.createdAt ?? "");
			const createdAt = DateTime.fromJSDate(createdAtDate);
			const dateKey = createdAt.toISODate() ?? `${createdAt.day}-${createdAt.month}-${createdAt.year}`; // Use ISO format for consistent sorting (e.g., "2025-05-20")

			if (!dateMapRes[dateKey]) {
				dateMapRes[dateKey] = {
					chats: [],
					date: createdAt
				};
			}

			dateMapRes[dateKey].chats.push(chat);
		});

		// Convert object to sorted array
		const sortedGroupedChats = Object.entries(dateMapRes)
			.sort((a, b) => a[1].date.toMillis() - b[1].date.toMillis()) // Ascending by time
			.map(([key, value]) => ({
				key, // e.g. "2025-05-20"
				date: value.date,
				chats: value.chats
			}));

		return sortedGroupedChats;
	}, [chats]);



	useEffect(() => {
		const scrollHeight = chatListRef.current?.scrollHeight as number;
		chatListRef.current?.scrollBy(0, scrollHeight);
	}, [chats]);

	return (
		<ul
			ref={chatListRef}
			className="min-h-[35vh] w-full pb-10 bg-[#F0F0F0] pl-[14px] justify-end py-4 overflow-y-scroll">
			{groupedChats.map(groupChat => {
				return (
					<div key={groupChat.key}>
						<p className="mt-1 mb-3 text-sm text-center md:text-lg">{groupChat.date.toFormat("MMM dd yyyy")}</p>
						<div>
							{chats.map((chat) => {
								if (chat.isSubmission) {
									return <SubmissionMessage key={chat.chatId} user={user} {...chat} />;
								}
								if (chat.attachments) {
									return <AttachmentMessage key={chat.chatId} user={user} {...chat} />;
								}
								return <ChatMessage key={chat.chatId} user={user} {...chat} />;
							})}
						</div>
					</div>
				)
			})}
		</ul>
	);
}
