/** @format */

import Spinner from "@/app/(home)/components/Spinner";
import CheckIconFilled from "@/app/icons/check";
import DownloadIcon from "@/app/icons/download";
import MessageErrorIcon from "@/app/icons/error";
import { ChatMessageProps } from "@/lib/interfaces";
import { convertByte, getFormattedTimeStamp, parseJSON, sliceString } from "@/utils/helpers";
import { Image } from "antd";
import { DateTime } from "luxon";
import { ImageHolder } from "./SubmissionMessage";
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";

export default function AttachmentMessage(props: ChatMessageProps) {
	if (!props.attachments) return null;

	const messageTime = getFormattedTimeStamp(props.createdAt ?? "")
	const attachment = props.attachments[0];

	if (props.senderRole === "user") {
		return (
			<li key={props.chatId} className="relative flex justify-end my-2">
				<div className="submission-chat-angle-right"></div>
				<div
					className={`bg-black items-center inline-block p-2 max-h-[100px] py-2 mr-2 w-full lg:max-w-[300px] rounded-md `}>
					<div className="relative flex gap-3 mr-1">
						<div className="">
							<ImageHolder
								fileInfo={{
									url: attachment.fileURL,
									name: attachment.name,
									size: attachment.size,
									format:attachment.format ?? ""
								}}
							/>
						</div>
						<div className="flex-[2]">
							<div className="ml-auto text-sm text-white">
								<p className="lg:hidden">{sliceString(attachment.name,10)}</p>
								<p className="hidden lg:block">{sliceString(attachment.name,25)}</p>
								<p className="text-xs font-light">
									{convertByte(attachment.size)}
								</p>
							</div>
							<div className="flex items-center justify-end pt-6 lg:pt-2">
								{props.loading ? (
									<Spinner height={12} width={12} />
								) : (
									props.sent && (
										<p className="text-[10px] lg:text-xs text-white ml-auto font-light">
											{messageTime}
										</p>
									)
								)}
							</div>
						</div>
						<div className="absolute right-0 top-1">
							<button>
								<ThreeDotsHorizontalIcon
									className="rotate-90"
									width={18}
									height={18}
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
		);
	}
	return (
		<li key={props.chatId} className="relative my-4">
			<div className="chat-angle-left"></div>
			<div
				className={`bg-black relative items-center lg:inline-block p-2 py-2 lg:max-w-[300px] ml-2 rounded-md `}>
				<div className="flex gap-5">
					<div className="flex-1">
						<div className="h-[90px] w-[90px] mx-auto flex items-center justify-center relative">
							<div className="absolute w-full h-full flex items-center justify-center z-[10] rounded-md bg-[rgba(0,0,0,0.3)] backdrop-blur-[2px]">
								<button>
									<DownloadIcon height={24} width={24} fillColor="#ffffff" />
								</button>
							</div>
							<Image
								height={90}
								className="object-contain w-full rounded-md"
								src={attachment.fileURL}
								alt={attachment.name}
							/>
						</div>
					</div>
					<div className="flex-[2]">
						<div className="ml-auto text-sm text-white">
							<p className="lg:hidden">{sliceString(attachment.name,10)}</p>
							<p className="hidden lg:block">{sliceString(attachment.name,25)}</p>
							<p className="text-xs">{convertByte(attachment.size)}</p>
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
				<div className="absolute right-2 top-2">
					<button>
						<ThreeDotsHorizontalIcon
							className="rotate-90"
							width={18}
							height={18}
							fillColor="white"
						/>
					</button>
				</div>
			</div>
		</li>
	);
}
