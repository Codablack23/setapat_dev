/** @format */

import { ChatMessageProps, FileInfo } from "@/lib/interfaces";
import { convertByte } from "@/utils/helpers";
import { v4 } from "uuid";
import { DateTime } from "luxon";
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";
import { ImageHolder } from "./ImageHolder";

interface SubmissionAssetFormat {
	[pageNumber: string]: {
		pageNumber: number;
		files: {
			[key: string]: FileInfo;
		};
	};
}



export default function SubmissionMessage(props: ChatMessageProps) {
	const { submissionAttachments } = props;

	if (!submissionAttachments) {
		return null;
	}


	const jsDate = new Date(props.createdAt as string);
	const luxonDate = DateTime.fromJSDate(jsDate);

	const timestamp = luxonDate.toFormat("HH:mm");
	const timeofDay: "am" | "pm" = luxonDate.hour > 12 ? "pm" : "am";

	const messageTime = timestamp + timeofDay;

	const isSinglePageOrder = submissionAttachments.length === 1

	return submissionAttachments.map((submissionAttachment) => {
		const files = submissionAttachment.files;
		const formats = Object.keys(submissionAttachment.files);
		const isResizeSingle = submissionAttachment.resize.length == 1

		return (
			<>
				<li key={props.chatId} className="relative my-2 lg:ml-2">
					<div className="chat-angle-left"></div>
					<div
						className={`bg-[#000] items-center inline-block w-full lg:mr-2 rounded-lg `}>
						<div className="bg-primary h-6 md:h-12 rounded-t-lg flex items-center justify-between px-[14px] lg:px-4">
							<p className="text-xs font-medium text-setapat-black lg:text-base">
								EXPORT FORMATS | {!isSinglePageOrder && (<span className="px-1">Page {submissionAttachment.pageNumber}</span>)}
							</p>
							{submissionAttachment.revisionCount > 0 && (
								<p className="lg:text-sm text-[10px] text-right ml-auto text-setapat-black">
									Revisions {submissionAttachment.revisionCount}/{submissionAttachment.revisions}
								</p>
							)}
						</div>
						<div className="relative p-2 py-2">
							<button className="absolute rotate-90 right-2 top-4">
								<ThreeDotsHorizontalIcon width={18} height={18} fillColor="white" />
							</button>
							{formats.map((format, index, fileFormats) => {
								const fileInfo = files[format];
								return (
									<div key={v4()} className="relative flex gap-5 my-1 mr-2">
										<div className="">
											<ImageHolder
												next={() => { }}
												prev={() => { }}
												fileInfo={{ ...fileInfo, format }}
												attachments={fileFormats.map((f) => files[f])}
											/>
										</div>
										<div className="text-white ">
											<p className="text-xs font-normal lg:text-sm">
												{fileInfo.name.slice(0, 10)}...
											</p>
											<p className="text-xs font-light">
												{convertByte(fileInfo.size)} {format.toUpperCase()}
											</p>
										</div>
									</div>
								);
							})}
							{/* <p className="mt-2 text-sm text-white">{props.message}</p> */}
							<div className="flex items-center justify-end">
								<p className="text-[10px] lg:text-xs text-white font-light lg:font-medium">
									{messageTime}
								</p>
							</div>
						</div>
					</div>
				</li>
				{submissionAttachment.resize.map(resizeAttachemt => {
					const files = resizeAttachemt.files;
					const formats = Object.keys(resizeAttachemt.files);
					return (
						<li key={props.chatId} className="relative my-2 lg:ml-2">
							<div className="chat-angle-left"></div>
							<div
								className={`bg-[#000] items-center inline-block w-full lg:mr-2 rounded-lg `}>
								<div className="bg-primary h-6 md:h-12 rounded-t-lg flex items-center justify-between px-[14px] lg:px-4">
									<p className="text-xs font-medium text-setapat-black lg:text-base">
										EXPORT FORMATS | {
											isSinglePageOrder 
											? (<span className="px-1"></span>)
											:(<span className="px-1">Page {submissionAttachment.pageNumber} (Resize{!isResizeSingle && (`-${resizeAttachemt.pageNumber}`)}) </span>)
										}
									</p>
								</div>
								<div className="relative p-2 py-2">
									<button className="absolute rotate-90 right-2 top-4">
										<ThreeDotsHorizontalIcon width={18} height={18} fillColor="white" />
									</button>
									{formats.map((format, index, fileFormats) => {
										const fileInfo = files[format];
										return (
											<div key={v4()} className="relative flex gap-5 my-1 mr-2">
												<div className="">
													<ImageHolder
														next={() => { }}
														prev={() => { }}
														fileInfo={{ ...fileInfo, format }}
														attachments={fileFormats.map((f) => files[f])}
													/>
												</div>
												<div className="text-white ">
													<p className="text-xs font-normal lg:text-sm">
														{fileInfo.name.slice(0, 10)}...
													</p>
													<p className="text-xs font-light">
														{convertByte(fileInfo.size)} {format.toUpperCase()}
													</p>
												</div>
											</div>
										);
									})}
									{/* <p className="mt-2 text-sm text-white">{props.message}</p> */}
									<div className="flex items-center justify-end">
										<p className="text-[10px] lg:text-xs text-white font-light lg:font-medium">
											{messageTime}
										</p>
									</div>
								</div>
							</div>
						</li>
					)
				})}
			</>
		)
	})
}
