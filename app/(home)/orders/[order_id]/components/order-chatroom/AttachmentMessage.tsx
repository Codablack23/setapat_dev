/** @format */

import Spinner from "@/app/(home)/components/Spinner";
import DownloadIcon from "@/app/icons/download";
import { ChatMessageProps, Data, FileInfo } from "@/lib/interfaces";
import {
	convertByte,
	getFormattedTimeStamp,
	sliceString,
} from "@/utils/helpers";
import { Image } from "antd";
import { ImageHolder } from "./ImageHolder";
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";
import useModal from "@/hooks/useModal";
import { MoreModal } from "@/app/setapat-components/MoreModal";
import { useContext, useMemo } from "react";
import { ChatContext } from "@/app/contexts/ChatContext";

export default function AttachmentMessage(props: ChatMessageProps) {
	const { chats } = useContext(ChatContext);
	const [moreOpen, openMore, closeMore] = useModal();

	const allAttachments = useMemo(() => {
		const messagesWithAttachment = chats.filter((chat) => {
			if (chat.attachments) return true;
		});
		return messagesWithAttachment.map((chat) => {
			const attachment = (chat.attachments as Data[])[0];
			return {
				url: attachment.fileURL,
				name: attachment.name,
				size: attachment.size,
				format: attachment.format ?? "",
			} as FileInfo;
		});
	}, [chats]);

	if (!props.attachments) return null;

	const messageTime = getFormattedTimeStamp(props.createdAt ?? "");
	const attachment = props.attachments[0];

	if (props.senderRole === "user") {
		return (
			<>
				<MoreModal
					isOpen={moreOpen}
					url={attachment.fileURL}
					closeModal={closeMore}
				/>
				<li
					key={props.chatId}
					className="relative flex justify-end my-2 pr-[0px] lg:pr-[12px]">
					<div className="submission-chat-angle-right"></div>
					<div
						className={`bg-black items-center inline-block p-2 max-h-[100px] py-2  mr-2 w-full lg:min-w-[300px] rounded-md `}>
						<div className="relative flex gap-3 mr-1">
							<div className="">
								<ImageHolder
									next={() => {}}
									prev={() => {}}
									fileInfo={{
										url:
											attachment.format === "pdf" ||
											attachment.name.endsWith(".pdf")
												? "/icons/document.svg"
												: attachment.fileURL,
										name: attachment.name,
										downloadUrl: attachment.fileURL,
										size: attachment.size,
										format: attachment.format,
									}}
									isPdf={
										attachment.format === "pdf" ||
										attachment.name.endsWith(".pdf")
									}
									attachments={allAttachments}
								/>
							</div>
							<div className="flex-[2]">
								<div className="ml-auto  text-white">
									<p className="lg:hidden text-xs">
										{sliceString(attachment.name, 10)}
									</p>
									<p className="hidden text-base font-normal lg:block">
										{sliceString(attachment.name, 25)}
									</p>
									<p className="text-xs leading-6 lg:text-sm font-light">
										{convertByte(attachment.size)}
									</p>
								</div>
								<div className="flex items-center justify-end pt-6 lg:pt-2">
									{props.loading ? (
										<Spinner height={12} width={12} />
									) : (
										props.sent && (
											<div className="absolute w-full bottom-0 h-6">
												<div className="flex w-full px-0 lg:px-4 items-end lg:items-center justify-end">
													<p className="text-[10px] lg:text-xs text-white font-light lg:font-medium">
														{messageTime}
													</p>
												</div>
											</div>
										)
									)}
								</div>
							</div>
							<div className="absolute right-0 top-1">
								<button onClick={openMore}>
									<ThreeDotsHorizontalIcon
										className="rotate-90 md:hidden"
										width={13}
										height={13}
										fillColor="white"
									/>
									<ThreeDotsHorizontalIcon
										className="hidden rotate-90 md:inline-block"
										width={24}
										fillColor="white"
									/>
								</button>
							</div>
						</div>
					</div>
					{/*
                </div>
                <p className="mt-2 text-sm text-white">{props.message}</p>
            */}
				</li>
			</>
		);
	}

	return (
		<>
			<MoreModal
				isOpen={moreOpen}
				url={attachment.fileURL}
				closeModal={closeMore}
			/>
			<li key={props.chatId} className="relative my-4">
				<div className="chat-angle-left"></div>
				<div
					className={`bg-black relative items-center lg:inline-block p-2 py-2 lg:min-w-[300px] ml-2 rounded-md `}>
					<div className="flex gap-5">
						<div className="">
							<div className="flex items-center justify-center w-[80px] h-[80px]">
								<ImageHolder
									next={() => {}}
									prev={() => {}}
									fileInfo={{
										url: attachment.fileURL,
										name: attachment.name,
										downloadUrl: attachment.fileURL,
										size: attachment.size,
										format: attachment.format,
									}}
									isPdf={
										attachment.format === "pdf" ||
										attachment.name.endsWith(".pdf")
									}
									attachments={allAttachments}
								/>
							</div>
						</div>
						<div className="flex-[2]">
							<div className=" text-white">
								<p className="lg:hidden text-xs">{sliceString(attachment.name, 10)}</p>
								<p className="hidden text-base font-normal lg:block">
									{sliceString(attachment.name, 20)}
								</p>
								<p className="text-xs lg:text-sm font-light">{convertByte(attachment.size)}</p>
							</div>
							<div className="flex items-center justify-end mt-8">
								{props.loading ? (
									<Spinner height={12} width={12} />
								) : (
									props.sent && (
										<p className="ml-auto text-xs font-light text-white">
											{messageTime}
										</p>
									)
								)}
							</div>
						</div>
					</div>
					<div className="absolute right-3 top-2">
						<button onClick={openMore}>
							<ThreeDotsHorizontalIcon
								className="rotate-90 md:hidden"
								width={13}
								height={13}
								fillColor="white"
							/>
							<ThreeDotsHorizontalIcon
								className="hidden rotate-90 md:inline-block"
								width={20}
								height={20}
								fillColor="white"
							/>
						</button>
					</div>
				</div>
			</li>
		</>
	);
}
