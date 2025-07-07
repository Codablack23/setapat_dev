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
		const MAX_TIME_DIFF_MS = 1 * 60 * 1000; // ✅ 1-minute time window
		const seenIds = new Set<string>();

		// Step 1: sort by createdAt
		const sortedByDate = [...chats].sort(
			(a, b) => new Date(a.createdAt as string).getTime() - new Date(b.createdAt as string).getTime()
		);

		const result: ChatData[] = [];
		let tempAttachmentGroup: ChatData[] = [];
		let lastAttachmentTime: Date | null = null;

		const flushAttachmentGroup = () => {
			if (tempAttachmentGroup.length === 0) return;

			// Group by pageNumber
			const pageGroups = new Map<number, ChatData[]>();

			for (const chat of tempAttachmentGroup) {
				const page = chat.submissionAttachments?.[0]?.pageNumber;
				if (page === undefined) continue;

				if (!pageGroups.has(page)) pageGroups.set(page, []);
				pageGroups.get(page)!.push(chat);
			}

			const sortedPages = [...pageGroups.keys() as any].sort((a, b) => a - b);

			for (const page of sortedPages) {
				const group = pageGroups.get(page)!;

				// Sort: original before resize, then by createdAt
				group.sort((a, b) => {
					const aIsResize = a.submissionAttachments?.[0]?.isResize ? 1 : 0;
					const bIsResize = b.submissionAttachments?.[0]?.isResize ? 1 : 0;

					if (aIsResize !== bIsResize) return aIsResize - bIsResize;
					return new Date(a.createdAt as string).getTime() - new Date(b.createdAt as string).getTime();
				});

				result.push(...group);
			}

			tempAttachmentGroup = [];
			lastAttachmentTime = null;
		};

		for (const chat of sortedByDate) {
			if (seenIds.has(chat.id)) continue;
			seenIds.add(chat.id);

			const attachment = chat.submissionAttachments?.[0];
			const hasAttachment = !!attachment;

			if (hasAttachment) {
				const createdAt = new Date(chat.createdAt as string);

				// If too much time has passed between submission messages, flush current group
				if (
					lastAttachmentTime &&
					createdAt.getTime() - lastAttachmentTime.getTime() > MAX_TIME_DIFF_MS
				) {
					flushAttachmentGroup();
				}

				tempAttachmentGroup.push(chat);
				lastAttachmentTime = createdAt;
			} else {
				flushAttachmentGroup(); // flush any ongoing group before pushing normal message
				result.push(chat);
			}
		}

		flushAttachmentGroup(); // flush at the end

		return result;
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
