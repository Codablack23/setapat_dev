/** @format */

// /** @format */

// import { ChatMessageProps, FileInfo } from "@/lib/interfaces";
// import { convertByte } from "@/utils/helpers";
// import { v4 } from "uuid";
// import { DateTime } from "luxon";
// import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";
// import { ImageHolder } from "./ImageHolder";
// import { MoreModal } from "@/app/setapat-components/MoreModal";
// import useModal from "@/hooks/useModal";

// export default function SubmissionMessage(props: ChatMessageProps) {
// 	const { submissionAttachments, created_at, id } = props;

// 	const [moreOpen, openMore, closeMore] = useModal();

// 	if (!submissionAttachments) return null;

// 	const jsDate = new Date(created_at as string);
// 	const luxonDate = DateTime.fromJSDate(jsDate);
// 	const timestamp = luxonDate.toFormat("HH:mm");
// 	const timeOfDay: "am" | "pm" = luxonDate.hour > 12 ? "pm" : "am";
// 	const messageTime = timestamp + timeOfDay;
// 	const isSinglePageOrder = submissionAttachments.length === 1;

// 	// Shared UI block renderer for both main and resized attachments
// 	const renderSubmissionBlock = (
// 		files: Record<string, FileInfo>,
// 		pageNumber: number,
// 		resizeIndex: number | null,
// 		isResize: boolean,
// 		revisionCount?: number,
// 		totalRevisions?: number,
// 	) => {
// 		const formats = Object.keys(files);

// 		const downloads = formats.map((f) => files[f].url);

// 		return (
// 			<>
// 				<li key={v4()} className="relative my-2 ml-2">
// 					<div className="submission-chat-angle-left"></div>
// 					{/* Header */}
// 					<div className="bg-primary h-6 md:h-11 lg:max-w-[305px] rounded-t-lg flex justify-between items-center px-[14px] lg:pl-3 lg:pr-[18px]">
// 						<div className="">
// 							<div className="flex items-center leading-3">
// 								<p className="text-[8px] font-normal lg:font-medium text-setapat-black lg:text-[12px]">
// 									EXPORT FORMATS |
// 								</p>
// 								<p className="px-1 font-normal uppercase text-[8px] lg:text-xs">
// 									Page {pageNumber}
// 								</p>
// 								<p className="font-normal uppercase text-[8px] lg:text-xs leading-3 lg:hidden">
// 									{isResize && <span> (Resize {resizeIndex})</span>}
// 								</p>
// 							</div>
// 							<div>
// 								<p className="font-normal uppercase text-[8px] lg:text-xs leading-3 hidden lg:block">
// 									{isResize && <span> (Resize {resizeIndex})</span>}
// 								</p>
// 							</div>
// 						</div>
// 						<div className="flex items-end justify-end">
// 							{revisionCount !== undefined && revisionCount > 0 && (
// 								<p className="ml-auto text-[8px] lg:text-[10px] font-normal text-right text-setapat-black">
// 									Revisions {revisionCount}/{totalRevisions}
// 								</p>
// 							)}
// 						</div>
// 					</div>
// 					<div className="bg-[#000] relative inline-block w-full lg:max-w-[305px] rounded-br-lg lg:mr-2">
// 						{/* File previews */}
// 						<div className="relative p-2">
// 							<button
// 								onClick={openMore}
// 								className="absolute rotate-90 right-5 top-4">
// 								<ThreeDotsHorizontalIcon
// 									className="hidden lg:inline-block"
// 									width={20}
// 									fillColor="white"
// 								/>
// 								<ThreeDotsHorizontalIcon
// 									className="lg:hidden"
// 									width={13}
// 									height={13}
// 									fillColor="white"
// 								/>
// 							</button>

// 							{formats.map((format) => {
// 								const file = files[format];
// 								const displayedFormats = formats.filter((f) => f !== "pdf");
// 								return (
// 									<div key={v4()} className="flex mb-2 gap-5 mr-2">
// 										<div>
// 											<ImageHolder
// 												isPdf={format === "pdf" || format.endsWith(".pdf")}
// 												next={() => {}}
// 												downloadType="all"
// 												prev={() => {}}
// 												fileInfo={{ ...file, format }}
// 												attachments={displayedFormats.map((f) => files[f])}
// 											/>
// 										</div>
// 										<div className="text-white">
// 											<p className="text-xs lg:text-sm">
// 												{file.name.slice(0, 10)}...
// 											</p>
// 											<p className="text-xs flex items-center gap-1 leading-6 font-light">
// 												{convertByte(file.size)}{" "}
// 												<span>{format.toUpperCase()}</span>
// 											</p>
// 										</div>
// 									</div>
// 								);
// 							})}

// 							<div className="absolute w-full bottom-0 h-6">
// 								<div className="flex w-full pb-1 px-5 items-center justify-end">
// 									<p className="text-[10px] lg:text-xs text-white font-light">
// 										{messageTime}
// 									</p>
// 								</div>
// 							</div>

// 							{/* Timestamp */}
// 						</div>
// 					</div>
// 				</li>
// 				<MoreModal
// 					closeModal={closeMore}
// 					isOpen={moreOpen}
// 					downloadType="all"
// 					shareShown={false}
// 					url=""
// 					downloads={downloads}
// 				/>
// 			</>
// 		);
// 	};

// 	return (
// 		<>
// 			{submissionAttachments.map((attachment) => {
// 				return (
// 					<>
// 						{/* Main submission */}
// 						{renderSubmissionBlock(
// 							attachment.files,
// 							attachment.designPage ?? attachment.pageNumber,
// 							attachment.pageNumber,
// 							attachment.isResize as boolean,
// 							attachment.revisionCount,
// 							attachment.revisions,
// 						)}
// 					</>
// 				);
// 			})}
// 		</>
// 	);
// }

/** @format */
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { ChatData, MessageSubmission } from "@/services/Chat";
import { convertByte } from "@/utils/helpers";
import { useContext, useMemo } from "react";
import { ImageHolder } from "./ImageHolder";
import { RevisionPerPage } from "@/lib/interfaces";
import BubbleTail from "@/app/icons/bubble-tail";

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
}: {
  pageNumber: string | number;
  submissions: Record<string, MessageSubmission>;
  isResize?: boolean;
  revisionCount?: number;
  revisions?: number;
  resizePageNumber?: string | number;
}) => {
  const formats = Object.keys(submissions);
  if (formats.length === 0) return null;

  return (
    <li className="relative flex my-2">
      <div className="absolute bottom-0 -rotate-90 left-0">
        <BubbleTail />
      </div>
      <div className="w-full md:inline-block ml-3 sm:max-w-[75%] lg:w-[323px] rounded-t-md rounded-r-md">
        <div className="flex items-center flex-1 h-10 px-4 rounded-t-lg bg-primary gap-x-4">
          <div>
            <p className="text-xs font-medium text-setapat-black">
              EXPORT FORMATS | PAGE.{pageNumber}
              {revisionCount > 0 && <br />}
              {isResize && resizePageNumber
                ? ` (RESIZE ${resizePageNumber})`
                : ""}
            </p>
            {/* <p className="text-xs font-medium text-setapat-black"> </p> */}
          </div>
          {revisionCount > 0 && (
            <p className="ml-auto text-xs text-setapat-black">
              Revisions {revisionCount}/{revisions}
            </p>
          )}
        </div>
        <div className="relative bg-[#000] p-2 rounded-br-md">
          <button className="absolute rotate-90 right-2 top-4">
            <i className="bi bi-three-dots"></i>
          </button>
          {formats.map((format) => {
            const fileInfo = submissions[format];
            return (
              <div key={fileInfo.id} className="flex gap-5 my-1 mr-2">
                <div className="w-[90px] h-[90px] overflow-clip cursor-pointer">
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
                <div className="text-sm text-white">
                  <p>{fileInfo.file_name.slice(0, 15) + "..."}</p>
                  <p className="text-xs">
                    {convertByte(parseFloat(fileInfo.file_size) ?? 0)}{" "}
                    {format.toUpperCase()}
                  </p>
                </div>
              </div>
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
    (a, b) => a.page_number - b.page_number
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
          (item) => item.id == chatData.order_edit?.id
        );

        const pageEdit = submissionEdit?.pages.find(
          (item) => item.page == page.page_number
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
