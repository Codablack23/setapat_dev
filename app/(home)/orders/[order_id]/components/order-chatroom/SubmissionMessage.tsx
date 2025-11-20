/** @format */
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { ChatData, MessageSubmission } from "@/services/Chat";
import { convertByte, getFormattedTimeStamp } from "@/utils/helpers";
import { useContext, useMemo } from "react";
import { ImageHolder } from "./ImageHolder";
import { RevisionPerPage } from "@/lib/interfaces";
import BubbleTail from "@/app/icons/bubble-tail";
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
	resizePageNumber,
	created_at,
}: {
	pageNumber: string | number;
	submissions: Record<string, MessageSubmission>;
	isResize?: boolean;
	revisionCount?: number;
	revisions?: number;
	resizePageNumber?: string | number;
	created_at?: string;
}) => {
	const formats = Object.keys(submissions);
	const messageTime = getFormattedTimeStamp(created_at ?? "");
	if (formats.length === 0) return null;

	return (
		<li className="relative flex my-2">
			<div className="absolute bottom-0 -rotate-90 left-0">
				<BubbleTail />
			</div>
			<div className="w-full md:inline-block ml-3 sm:max-w-[75%] lg:w-[323px] rounded-t-md rounded-r-md">
				<div className="flex items-center flex-1 h-6 lg:h-10 px-4 rounded-t-lg bg-primary gap-x-4">
					<div>
						<p className="text-[8px] leading-[8px] hidden md:block lg:leading-3 lg:text-xs font-normal lg:font-medium text-setapat-black">
							EXPORT FORMATS | PAGE {""} {pageNumber}
							{revisionCount > 0 && <br />}
							{isResize && resizePageNumber
								? ` (RESIZE ${resizePageNumber})`
								: ""}
						</p>
						<p className="text-[8px] md:hidden leading-[8px] lg:leading-3 lg:text-xs font-normal lg:font-medium text-setapat-black">
							EXPORT FORMATS | PAGE {""} {pageNumber}
							{isResize && resizePageNumber
								? ` (RESIZE ${resizePageNumber})`
								: ""}
						</p>
					</div>
					{revisionCount > 0 && (
						<p className="ml-auto text-[8px] lg:text-xs text-setapat-black">
							Revisions {revisionCount}/{revisions}
						</p>
					)}
				</div>
				<div className="relative bg-[#000] p-2 rounded-br-md">
					<button className="absolute rotate-90 right-4 top-4">
						<ThreeDotsHorizontalIcon
							className="md:hidden"
							width={18}
							height={18}
							fillColor="white"
						/>
						<ThreeDotsHorizontalIcon
							className="hidden md:inline-block"
							width={20}
							fillColor="white"
						/>
					</button>
					{formats.map((format) => {
						const fileInfo = submissions[format];
						return (
							<>
								<div
									key={fileInfo.id}
									className="flex gap-2 md:gap-5 my-1 mr-2">
									<div className="w-[90px] h-[90px] bg-red-200 overflow-clip cursor-pointer">
										<ImageHolder
											className="w-[90px] h-[90px]"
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
									<div className="text-sm uppercase text-white">
										<p>{fileInfo.file_name.slice(0, 15) + "..."}</p>
										<p className="text-xs uppercase">
											{convertByte(parseFloat(fileInfo.file_size) ?? 0)}{" "}
											<span className="pl-2">{format.toUpperCase()}</span>
										</p>
									</div>
									{/* <div className="flex items-center justify-end pt-6 lg:mt-2">
										<div className="absolute w-full bottom-0 h-6 lg:h-3">
											<div className="flex w-full px-0 items-end justify-end">
												<p className="text-[10px] lg:text-xs text-white font-light lg:font-light">
													{messageTime}
												</p>
											</div>
										</div>
									</div> */}
								</div>
							</>
						);
					})}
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
						/>

						{/* Resize page submissions */}
						{page.page_resizes?.map((resizeItem) => {
							const resizeSubmission = submission.resize_pages[resizeItem.page];
							if (!resizeSubmission) return null;

							return (
								<SubmissionCard
									key={resizeItem.page}
									pageNumber={page.page_number}
									submissions={resizeSubmission}
									isResize
									resizePageNumber={resizeItem.page}
									revisionCount={resizePageRevision?.[resizeItem.page].count}
									revisions={
										chatData.order_edit
											? pageEdit?.revisions ?? order?.total_revisions
											: order?.total_revisions
									}
								/>
							);
						})}
					</div>
				);
			})}
		</ul>
	);
}
