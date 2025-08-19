/** @format */

import { ChatMessageProps, FileInfo } from "@/lib/interfaces";
import { convertByte } from "@/utils/helpers";
import { v4 } from "uuid";
import { DateTime } from "luxon";
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";
import { ImageHolder } from "./ImageHolder";
import { MoreModal } from "@/app/setapat-components/MoreModal";
import useModal from "@/hooks/useModal";

export default function SubmissionMessage(props: ChatMessageProps) {
	const { submissionAttachments, createdAt, chatId } = props;

	const [moreOpen, openMore, closeMore] = useModal();

	if (!submissionAttachments) return null;

	const jsDate = new Date(createdAt as string);
	const luxonDate = DateTime.fromJSDate(jsDate);
	const timestamp = luxonDate.toFormat("HH:mm");
	const timeOfDay: "am" | "pm" = luxonDate.hour > 12 ? "pm" : "am";
	const messageTime = timestamp + timeOfDay;
	const isSinglePageOrder = submissionAttachments.length === 1;

	// Shared UI block renderer for both main and resized attachments
	const renderSubmissionBlock = (
		files: Record<string, FileInfo>,
		pageNumber: number,
		resizeIndex: number | null,
		isResize: boolean,
		revisionCount?: number,
		totalRevisions?: number,
	) => {
		const formats = Object.keys(files);

		const downloads = formats.map((f) => files[f].url);

		return (
			<>
				<li key={v4()} className="relative my-2 ml-2">
					<div className="submission-chat-angle-left"></div>
					{/* Header */}
					<div className="bg-primary h-6 md:h-11 lg:max-w-[305px] rounded-t-lg flex justify-between items-center px-[14px] lg:pl-3 lg:pr-[18px]">
						<div className="">
							<div className="flex items-center leading-3">
								<p className="text-[8px] font-normal lg:font-medium text-setapat-black lg:text-[12px]">
									EXPORT FORMATS |
								</p>
								<p className="px-1 font-normal uppercase text-[8px] lg:text-xs">
									Page {pageNumber}
								</p>
								<p className="font-normal uppercase text-[8px] lg:text-xs leading-3 lg:hidden">
									{isResize && <span> (Resize {resizeIndex})</span>}
								</p>
							</div>
							<div>
								<p className="font-normal uppercase text-[8px] lg:text-xs leading-3 hidden lg:block">
									{isResize && <span> (Resize {resizeIndex})</span>}
								</p>
							</div>
						</div>
						<div className="flex items-end justify-end">
							{revisionCount !== undefined && revisionCount > 0 && (
								<p className="ml-auto text-[8px] lg:text-[10px] font-normal text-right text-setapat-black">
									Revisions {revisionCount}/{totalRevisions}
								</p>
							)}
						</div>
					</div>
					<div className="bg-[#000] relative inline-block w-full lg:max-w-[305px] rounded-br-lg lg:mr-2">
						{/* File previews */}
						<div className="relative p-2">
							<button
								onClick={openMore}
								className="absolute rotate-90 right-5 top-4">
								<ThreeDotsHorizontalIcon
									className="hidden lg:inline-block"
									width={20}
									fillColor="white"
								/>
								<ThreeDotsHorizontalIcon
									className="lg:hidden"
									width={13}
									height={13}
									fillColor="white"
								/>
							</button>

							{formats.map((format) => {
								const file = files[format];
								const displayedFormats = formats.filter((f) => f !== "pdf");
								return (
									<div key={v4()} className="flex mb-2 gap-5 mr-2">
										<div>
											<ImageHolder
												isPdf={format === "pdf" || format.endsWith(".pdf")}
												next={() => {}}
												downloadType="all"
												prev={() => {}}
												fileInfo={{ ...file, format }}
												attachments={displayedFormats.map((f) => files[f])}
											/>
										</div>
										<div className="text-white">
											<p className="text-xs lg:text-sm">
												{file.name.slice(0, 10)}...
											</p>
											<p className="text-xs flex items-center gap-1 leading-6 font-light">
												{convertByte(file.size)}{" "}
												<span>{format.toUpperCase()}</span>
											</p>
										</div>
									</div>
								);
							})}

							<div className="absolute w-full bottom-0 h-6">
								<div className="flex w-full pb-1 px-5 items-center justify-end">
									<p className="text-[10px] lg:text-xs text-white font-light">
										{messageTime}
									</p>
								</div>
							</div>

							{/* Timestamp */}
						</div>
					</div>
				</li>
				<MoreModal
					closeModal={closeMore}
					isOpen={moreOpen}
					downloadType="all"
					shareShown={false}
					url=""
					downloads={downloads}
				/>
			</>
		);
	};

	return (
		<>
			{submissionAttachments.map((attachment) => {
				return (
					<>
						{/* Main submission */}
						{renderSubmissionBlock(
							attachment.files,
							attachment.designPage ?? attachment.pageNumber,
							attachment.pageNumber,
							attachment.isResize as boolean,
							attachment.revisionCount,
							attachment.revisions,
						)}
					</>
				);
			})}
		</>
	);
}
