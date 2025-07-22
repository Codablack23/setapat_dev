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

		const downloads = formats
			.filter((f) => f !== "pdf")
			.map((f) => files[f].url);

		return (
			<>
				<li key={v4()} className="relative my-2 lg:ml-2">
					<div className="chat-angle-left" />
					<div className="bg-[#000] inline-block w-full  lg:max-w-[305px] rounded-lg lg:mr-2">
						{/* Header */}
						<div className="bg-primary h-6 md:h-11 rounded-t-lg flex items-center justify-between px-[14px] lg:px-4">
							<p className="text-[10px] font-medium text-setapat-black lg:text-base">
								EXPORT FORMATS{" "}
							</p>
							<p className="px-1 font-normal text-[7px] text-sm">
								Page {pageNumber}
								{isResize && <span>(Resize - {resizeIndex})</span>}
							</p>
							{revisionCount !== undefined && revisionCount > 0 && (
								<p className="ml-auto text-[7px] lg:text-sm text-setapat-black">
									Revisions {revisionCount}/{totalRevisions}
								</p>
							)}
						</div>

						{/* File previews */}
						<div className="relative p-2">
							<button
								onClick={openMore}
								className="absolute rotate-90 right-5 top-4">
								<ThreeDotsHorizontalIcon
									className="hidden lg:inline-block"
									width={18}
									height={18}
									fillColor="white"
								/>
								<ThreeDotsHorizontalIcon
									className="lg:hidden"
									width={12}
									height={14}
									fillColor="white"
								/>
							</button>

							{formats.map((format) => {
								const file = files[format];
								const displayedFormats = formats.filter((f) => f !== "pdf");
								return (
									<div key={v4()} className="flex gap-5 my-3 mr-2">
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
											<p className="text-xs font-light">
												{convertByte(file.size)} {format.toUpperCase()}
											</p>
										</div>
									</div>
								);
							})}

							{/* Timestamp */}
							<div className="flex items-center justify-end">
								<p className="text-[10px] lg:text-xs text-white font-light lg:font-medium">
									{messageTime}
								</p>
							</div>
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
				console.log({ attachment });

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
