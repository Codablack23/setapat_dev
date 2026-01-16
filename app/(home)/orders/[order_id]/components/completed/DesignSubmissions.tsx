/** @format */

import { OrderSubmissionNavigator } from "./OrderSubmissionNavigator";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import { UploadItem } from "./UploadItem";
import { OrderDetailData, UnitsType } from "@/lib/interfaces";
import { useContext, useMemo, useState } from "react";
import { designPackages, ORDER_FORMATS } from "@/lib/constants";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { ChatContext } from "@/app/contexts/ChatContext";
import { DesignExportFormats, Submissions, DesignPage } from "@/lib/interfaces";
import { MessageSubmission } from "@/services/Chat";

interface DesignSubmissionsProps {
	submission: Submissions;
}

interface NavigationData {
	page: number;
	resize_page?: number;
	resize_index?: number; // Per-page sequential number for display
	page_type: "PAGE" | "RESIZE";
}

interface SubmissionMap {
	[key: string]: {
		order_pages: Record<string, MessageSubmission>;
		resize_pages: Record<string, Record<string, MessageSubmission>>;
	};
}

export default function DesignSubmissions({
	submission,
}: DesignSubmissionsProps) {
	const { order } = useContext(OrderDetailContext);
	const { chats } = useContext(ChatContext);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [formatIndex, setFormatIndex] = useState(0);

	// Build submission lookup from chat order_submissions (same approach as SubmissionMessage)
	const submissionGroup = useMemo<SubmissionMap>(() => {
		const submissionMap: SubmissionMap = {};

		// Iterate through all chats and collect order_submissions
		chats.forEach((chat) => {
			chat.order_submissions?.forEach((submission) => {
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
		});

		console.log("DEBUG submissionGroup:", submissionMap);
		return submissionMap;
	}, [chats]);


	const allPages = useMemo(() => {
		const navigationData: NavigationData[] = [];

		const sortedPages = order?.pages
			? [...order.pages].sort((a, b) => a.page_number - b.page_number)
			: [];

		sortedPages.forEach((page) => {
			navigationData.push({
				page: page.page_number,
				page_type: "PAGE",
			});
			
			// Build resize navigation from submissionGroup (has the actual submitted resizes)
			const resizePages = submissionGroup[page.page_number.toString()]?.resize_pages;
			if (resizePages) {
				const resizeKeys = Object.keys(resizePages).sort((a, b) => Number(a) - Number(b));
				resizeKeys.forEach((resizeKey, resizeIndex) => {
					navigationData.push({
						page: page.page_number,
						page_type: "RESIZE",
						resize_page: Number(resizeKey), // Global ID for data lookup
						resize_index: resizeIndex + 1, // Sequential per-page number for display
					});
				});
			}
		});

		return navigationData;
	}, [order, submissionGroup]);

	const uploads = useMemo(() => {
		if (!order?.submissions) return [];

		const extractFormatUrls = (
			formats: Record<string, { file_url: string } | undefined>,
		) =>
			Object.values(formats)
				.filter(Boolean)
				.map((format) => format!.file_url);

		const extractResizeUrls = (
			resize:
				| Record<string, { formats: Record<string, { file_url: string }> }>
				| undefined,
		) =>
			resize
				? Object.values(resize).flatMap((item) =>
						extractFormatUrls(item.formats),
				  )
				: [];

		return Object.values(order.submissions).flatMap((submission) => [
			...extractFormatUrls(submission.formats),
			...extractResizeUrls(submission.resize),
		]);
	}, [order?.submissions]);

	const orderFormat = useMemo(() => {
		const page = allPages[currentIndex];
		if (!page) return [];
		
		// Get formats from submissionGroup (built from chat order_submissions)
		const submissionFormats =
			page.page_type == "PAGE"
				? Object.keys(submissionGroup[page.page.toString()]?.order_pages ?? {})
				: Object.keys(
						page.resize_page
							? submissionGroup[page.page.toString()]?.resize_pages?.[
									page.resize_page.toString()
							  ] ?? {}
							: {},
				  );

		const allOrdersFormat = order
			? ORDER_FORMATS[order.design_package.toLowerCase() as designPackages]
			: ORDER_FORMATS["basic"];
		
		// Debug: Log the filtering
		console.log("DEBUG Format Filter:", {
			page_type: page.page_type,
			page_number: page.page,
			resize_page: page.resize_page,
			submissionFormats,
			allOrdersFormat
		});
		
		return allOrdersFormat.filter((item) =>
			submissionFormats.includes(item),
		);
	}, [order, currentIndex, allPages, submissionGroup]);

	const design = useMemo(() => {
		if (!order || !allPages.length) return null;

		const page = allPages[currentIndex];
		const selectedFormat = orderFormat[formatIndex];

		if (!page || !selectedFormat) return null;

		// Get file data from submissionGroup (built from chat order_submissions)
		if (page.page_type === "PAGE") {
			return submissionGroup[page.page.toString()]?.order_pages?.[selectedFormat] ?? null;
		}

		if (page.page_type === "RESIZE" && page.resize_page) {
			return (
				submissionGroup[page.page.toString()]?.resize_pages?.[
					page.resize_page.toString()
				]?.[selectedFormat] ?? null
			);
		}

		return null;
	}, [currentIndex, allPages, order, orderFormat, formatIndex, submissionGroup]);

	const currentPage = useMemo(() => {
		const _order = order as OrderDetailData;
		const page = allPages[currentIndex];
		if (page.page_type == "PAGE") {
			return (
				_order.pages.find((item) => item.page_number == page.page) ??
				_order.pages[0]
			);
		}

		const currentResize = _order.pages
			.find((item) => item.page_number == page.page)
			?.page_resizes.find((item) => item.page == page.resize_page);
		const designPage: DesignPage = {
			..._order.pages[0],
			orientation:
				currentResize?.height && currentResize?.width
					? currentResize?.width > currentResize?.height
						? "LANDSCAPE"
						: "PORTRAIT"
					: "PORTRAIT",
			page_number: page.page,
			paper_type: currentResize?.design_type ?? _order.pages[0].paper_type,
			design_type: currentResize?.design_type ?? _order.pages[0].design_type,
			height: currentResize?.height
				? currentResize?.height
				: _order?.pages[0].height,
			width: currentResize?.height
				? currentResize?.width
				: _order?.pages[0].width,
			unit: currentResize?.unit as UnitsType,
		};
		return designPage;
	}, [currentIndex, allPages, order]);

	const next = () => {
		if (formatIndex < orderFormat.length - 1) {
			setFormatIndex(formatIndex + 1);
		}
	};
	const prev = () => {
		if (formatIndex > 0) {
			setFormatIndex(formatIndex - 1);
		}
	};
	const nextPage = () => {
		if (currentIndex < allPages.length - 1) {
			setCurrentIndex((prev) => prev + 1);
			setFormatIndex(0);
		}
	};
	const prevPage = () => {
		if (currentIndex > 0) {
			setCurrentIndex((prev) => prev - 1);
			setFormatIndex(0);
		}
	};

	const hasNextPage = currentIndex < allPages.length - 1;
	const hasPrevPage = currentIndex > 0;

	return (
		<>
			<div className={"relative"}>
				<div className="flex items-center justify-between ">
					<button
						onClick={prev}
						className="flex items-center justify-center absolute w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full z-[500] top-44 lg:top-80 left-0 lg:-left-11 bg-[#e0dcdca1] lg:bg-[#ffcc00]">
						<ArrowLeftIcon
							iconColor={formatIndex > 0 ? "#000000" : "#A8A8A8"}
						/>
					</button>
					<button
						onClick={next}
						className="flex items-center absolute justify-center w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full top-44 z-[500] lg:top-80 right-0 lg:-right-11 bg-[#e0dcdca1] lg:bg-[#ffcc00]">
						<ArrowRightIcon
							iconColor={
								formatIndex < orderFormat.length - 1 ? "#000000" : "#A8A8A8"
							}
						/>
					</button>
					{/*
					 */}
				</div>

				<div className="lg:w-[100%] mx-auto">
					<div className="">
						<OrderSubmissionNavigator
							format={orderFormat[formatIndex] ?? "N/A"}
							page={allPages[currentIndex].page}
							resize_page={allPages[currentIndex].resize_index}
							is_resize={allPages[currentIndex].page_type == "RESIZE"}
							hasNextPage={hasNextPage}
							hasPrevPage={hasPrevPage}
							nextPage={nextPage}
							prevPage={prevPage}
						/>
					</div>

					<div className="mx-auto lg:w-full">
						{design ? (
							<UploadItem
								src={design.file_url}
								index={orderFormat.length > 0 ? formatIndex + 1 : 0}
								fileName={design.file_name}
								total={orderFormat.length}
								format={orderFormat[formatIndex]}
								pageSetup={currentPage}
								uploads={uploads}
							/>
						) : (
							<UploadItem
								src={"/images/image-placholder.png"}
								index={0}
								fileName={"No Upload For this Page"}
								total={0}
								format={orderFormat[0]}
								pageSetup={currentPage}
								uploads={uploads}
							/>
						)}
					</div>
				</div>
			</div>
		</>
	);
}
