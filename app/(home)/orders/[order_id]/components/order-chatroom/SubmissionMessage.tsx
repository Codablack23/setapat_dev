/** @format */
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { ChatData, MessageSubmission } from "@/services/Chat";
import { convertByte, getFormattedTimeStamp } from "@/utils/helpers";
import { useContext, useMemo } from "react";
import { ImageHolder } from "./ImageHolder";
import { RevisionPerPage } from "@/lib/interfaces";
import BubbleTail from "@/app/icons/bubble-tail";
import { DateTime } from "luxon";
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";

interface SubmissionMap {
	[key: string]: {
		order_pages: Record<string, MessageSubmission>;
		resize_pages: Record<string, Record<string, MessageSubmission>>;
	};
}

interface SubmissionMessageProps {
	chatData: ChatData;
}

// Internal component for rendering a single submission card
const SubmissionCard = ({
	pageNumber,
	submissions,
	isResize = false,
	revisionCount = 0,
	revisions = 2,
	createdAt,
	resizePageNumber,
}: {
	pageNumber: string | number;
	submissions: Record<string, MessageSubmission>;
	isResize?: boolean;
	revisionCount?: number;
	revisions?: number;
	createdAt: string;
	resizePageNumber?: string | number;
}) => {
	const formats = Object.keys(submissions);
	if (formats.length === 0) return null;

	const priority = ["png", "jpeg", "pdf", "ai", "svg"];

	const timeStampJs = new Date(createdAt);
	const timeStamp = DateTime.fromJSDate(timeStampJs).toFormat("hh:mma");

	return (
		<li className="relative flex my-2">
			<div className="absolute bottom-0 -rotate-90 left-0">
				<BubbleTail />
			</div>
			<div className="w-full md:inline-block ml-3 sm:max-w-[75%] lg:max-w-[350px] rounded-t-md rounded-r-md">
				<div className="flex items-center flex-1 h-6 lg:h-10 px-4 rounded-t-lg bg-primary gap-x-4">
					<div className="flex lg:flex-col ">
						<p className="text-[8px] leading-[8px] lg:leading-3 lg:text-xs font-normal lg:font-medium text-black">
							EXPORT FORMATS | PAGE {""} {pageNumber}
						</p>
						<p className="hidden text-[8px] leading-[8px] lg:leading-3 lg:text-xs font-normal lg:font-medium lg:block">
							{/* {revisionCount > 0 && <br />} */}
							{isResize && resizePageNumber
								? ` (RESIZE ${resizePageNumber})`
								: ""}
						</p>
						{/* <p className="text-xs font-medium text-setapat-black"> </p> */}
					</div>
					{revisionCount > 0 && (
						<p className="ml-auto text-[8px] lg:text-xs text-black">
							Revisions {revisionCount}/{revisions}
						</p>
					)}
				</div>
				<div className="relative bg-[#000] p-2 rounded-br-md">
					<button className="absolute rotate-90 right-5 top-4">
						<ThreeDotsHorizontalIcon
							className=" md:hidden"
							width={13}
							height={13}
							fillColor="white"
						/>
						<ThreeDotsHorizontalIcon
							className="hidden md:inline-block"
							width={20}
							height={20}
							fillColor="white"
						/>
					</button>
					{formats
					.sort((itemA,itemB)=>{
						return (priority.indexOf(itemA) - priority.indexOf(itemB))
					})
					.map((format) => {
						const fileInfo = submissions[format];
						return (
							<div
								key={fileInfo.id}
								className="flex gap-3 lg:gap-5 my-1 lg:mb-0 lg:my-1 mr-2">
								<div className="lg:w-[90px] lg:h-[90px] rounded-md overflow-clip cursor-pointer">
									<ImageHolder
										fileInfo={{
											format,
											url: fileInfo.file_url,
											size: parseFloat(fileInfo.file_size) ?? 0,
											name: fileInfo.file_name,
										}}
										next={() => {}}
										prev={() => {}}
										isPdf={fileInfo.export_format.toLowerCase() === "pdf"}
									/>
								</div>
								<div className="text-xs lg:text-lg uppercase text-white">
									<p className="font-light">
											{fileInfo.file_name.length > 18
												? fileInfo.file_name.slice(0, 18) + "..."
												: fileInfo.file_name}
										</p>
									<p className="text-xs leading-6 lg:text-sm font-extralight lg:font-light uppercase">
										{convertByte(parseFloat(fileInfo.file_size) ?? 0)}{" "}
										<span className="pl-2">{format.toUpperCase()}</span>
									</p>
								</div>
							</div>
						);
					})}
					<div className="absolute bottom-[7px] right-[14px]">
						<p className="text-[10px] leading-6 font-light lg:text-xs text-white lowercase">
							{timeStamp}
						</p>
					</div>
				</div>
			</div>
		</li>
	);
};

export default function SubmissionMessage({
	chatData,
}: SubmissionMessageProps) {
	const { order } = useContext(OrderDetailContext);

	// Sort pages by page_number
	const pages = (order?.pages ?? []).sort(
		(a, b) => a.page_number - b.page_number,
	);

	// Build lookup map for submissions
	const submissionGroup = useMemo<SubmissionMap>(() => {
		const submissionMap: SubmissionMap = {};

		chatData.order_submissions?.forEach((submission) => {
			const pageKey = String(submission.page);
			const formatKey = submission.export_format.toLowerCase();

			if (!submissionMap[pageKey]) {
				submissionMap[pageKey] = { order_pages: {}, resize_pages: {} };
			}

			if (submission.page_type === "PAGE") {
				submissionMap[pageKey].order_pages[formatKey] = submission;
			} else if (submission.page_type === "RESIZE" && submission.resize_page) {
				const resizeKey = String(submission.resize_page);
				if (!submissionMap[pageKey].resize_pages[resizeKey]) {
					submissionMap[pageKey].resize_pages[resizeKey] = {};
				}
				submissionMap[pageKey].resize_pages[resizeKey][formatKey] = submission;
			}
		});

		return submissionMap;
	}, [chatData]);

	if (!order) return null;

	return (
		<ul>
			{pages.map((page) => {
				const submission = submissionGroup[page.page_number];
				if (!submission) return null;

				const pageRevision = chatData?.revisions?.[page.page_number.toString()];
				const resizePageRevision = pageRevision?.resize;

				const submissionEdit = order.order_edits.find(
					(item) => item.id == chatData.order_edit?.id,
				);

				const pageEdit = submissionEdit?.pages.find(
					(item) => item.page == page.page_number,
				);

				// Calculate per-page sequential numbers for resizes
				let displayedResizeCount = 0;

				return (
					<div key={page.page_number}>
						{/* Order page submissions */}
						<SubmissionCard
							pageNumber={page.page_number}
							submissions={submission.order_pages}
							revisionCount={pageRevision?.count}
							revisions={
								chatData.order_edit
									? pageEdit?.revisions ?? order?.total_revisions
									: order?.total_revisions
							}
							createdAt={chatData.created_at}
						/>

						{/* Resize page submissions */}
						{Object.keys(submission.resize_pages)
							.sort((a, b) => Number(a) - Number(b))
							.map((resizeKey) => {
								const resizeSubmission = submission.resize_pages[resizeKey];
								if (!resizeSubmission) return null;

								// Increment per-page counter for each displayed resize
								displayedResizeCount++;

								return (
									<SubmissionCard
										key={resizeKey}
										pageNumber={page.page_number}
										submissions={resizeSubmission}
										isResize
										resizePageNumber={displayedResizeCount}
										revisionCount={resizePageRevision?.[resizeKey]?.count}
										revisions={
											chatData.order_edit
												? pageEdit?.revisions ?? order?.total_revisions
												: order?.total_revisions
										}
										createdAt={chatData.created_at}
									/>
								);
							})}
					</div>
				);
			})}
		</ul>
	);
}
