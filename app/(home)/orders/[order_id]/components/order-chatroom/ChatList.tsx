/** @format */

import { AuthContext } from "@/app/contexts/AuthContext";
import { useContext, useEffect, useMemo, useRef } from "react";
import AttachmentMessage from "./AttachmentMessage";
import ChatMessage from "./ChatMessage";
import { ChatContext } from "@/app/contexts/ChatContext";
import SubmissionMessage from "./SubmissionMessage";
import { DateTime } from "luxon";
import { ChatData, MessageType } from "@/services/Chat";

interface GroupedChats {
	chats: ChatData[];
	date: DateTime;
}

interface ChatMap {
	[key: string]: GroupedChats;
}

export default function ChatList() {
	const { chats } = useContext(ChatContext);

	const groupedChats = useMemo(() => {
		const chatMap: ChatMap = {};

		chats.forEach((chat) => {
			const date = DateTime.fromJSDate(new Date(chat.created_at?.toString()));
			const dateString = `${date.day}-${date.month}-${date.month}`;
			if (chatMap[dateString]) {
				chatMap[dateString].chats.push(chat);
				chatMap[dateString].date = date;
			} else {
				chatMap[dateString] = {
					chats: [chat],
					date,
				};
			}
		});

		return Object.entries(chatMap);
	}, [chats]);

	return (
		<u className="w-full bg-[#F0F0F0] pl-[14px] justify-end">
			{groupedChats.map(([, groupChat]) => {
				return (
					<div key={groupChat.date.toMillis()}>
						<p className="my-6 text-sm text-center md:text-lg">
							{groupChat.date.toFormat("MMMM dd yyyy")}
						</p>
						<div className="space-y-2">
							{groupChat.chats.map((chat) => {
								if (chat.type == MessageType.SUBMISSION) {
									return <SubmissionMessage key={chat.id} chatData={chat} />;
								}
								if (
									chat.type == MessageType.ATTACHMENT &&
									chat.attachments.length > 0
								) {
									return <AttachmentMessage key={chat.id} {...chat} />;
								}
								return <ChatMessage key={chat.id} {...chat} />;
							})}
						</div>
					</div>
				);
			})}
		</u>
	);
}
