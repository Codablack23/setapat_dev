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

	const sortedChats = useMemo(() => {

		const sortedChats: ChatData[] = [];


		const originalsMap = new Map<number, ChatData>() as any; // pageNumber -> original chat
		const resizesMap = new Map<number, ChatData[]>(); // designPage -> [resizes]

		for (const chat of chats) {
			const attachment = chat.submissionAttachments?.[0];
			if (!attachment) {
				sortedChats.push(chat)
				continue
			};

			if (attachment.isResize) {
				const designPage = attachment.designPage;
				if (designPage !== undefined) {
					if (!resizesMap.has(designPage)) {
						resizesMap.set(designPage, []);
					}
					resizesMap.get(designPage)!.push(chat);
				}
			} else {
				const pageNumber = attachment.pageNumber;
				if (pageNumber !== undefined) {
					originalsMap.set(pageNumber, chat);
				}
			}
		}


		// Sort by original page number
		const sortedPages = [...originalsMap.keys()].sort((a, b) => a - b);

		for (const page of sortedPages) {
			const original = originalsMap.get(page);
			if (original) sortedChats.push(original);

			const resizes = resizesMap.get(page) || [];
			const sortedResizes = resizes.sort((a, b) => {
				const aNum = a.submissionAttachments?.[0]?.pageNumber || 0;
				const bNum = b.submissionAttachments?.[0]?.pageNumber || 0;
				return aNum - bNum;
			});

			sortedChats.push(...sortedResizes);
		}

		return sortedChats;
	}, [chats]);

	const groupedChats = useMemo(() => {
		const dateMapRes: Record<string, { chats: ChatData[]; date: DateTime }> = {};

		sortedChats.forEach(chat => {
			const createdAtDate = new Date(chat.createdAt ?? "");
			const createdAt = DateTime.fromJSDate(createdAtDate);

			// ✅ Skip if date is invalid
			if (!createdAt.isValid) return;

			const dateKey = createdAt.toISODate(); // Always valid now

			if (!dateKey) return; // extra safety

			if (!dateMapRes[dateKey]) {
				dateMapRes[dateKey] = {
					chats: [],
					date: createdAt
				};
			}

			dateMapRes[dateKey].chats.push(chat);
		});

		const sortedGroupedChats = Object.entries(dateMapRes)
			.sort((a, b) => a[1].date.toMillis() - b[1].date.toMillis())
			.map(([key, value]) => ({
				key,
				date: value.date,
				chats: value.chats
			}));

		return sortedGroupedChats;
	}, [sortedChats]);

	return (
		<ul
			className="w-full bg-[#F0F0F0] pl-[14px] justify-end">
			{groupedChats.map(groupChat => {
				return (
					<div key={groupChat.key}>
						<p className="my-6 text-sm text-center md:text-lg">{groupChat.date.toFormat("MMM dd yyyy")}</p>
						<div>
							{groupChat.chats.map((chat) => {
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
