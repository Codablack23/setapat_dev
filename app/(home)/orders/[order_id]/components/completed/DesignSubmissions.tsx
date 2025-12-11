/** @format */

import { OrderSubmissionNavigator } from "./OrderSubmissionNavigator";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import { UploadItem } from "./UploadItem";
import { OrderDetailData, UnitsType } from "@/lib/interfaces";
import { useContext, useMemo, useState } from "react";
import { designPackages, ORDER_FORMATS } from "@/lib/constants";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { DesignExportFormats, Submissions, DesignPage } from "@/lib/interfaces";

interface DesignSubmissionsProps {
	submission: Submissions;
}

interface NavigationData {
	page: number;
	resize_page?: number;
	page_type: "PAGE" | "RESIZE";
}

export default function DesignSubmissions({
	submission,
}: DesignSubmissionsProps) {
	const { order } = useContext(OrderDetailContext);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [formatIndex, setFormatIndex] = useState(0);

	console.log({ submission });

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
			page.page_resizes.forEach((resizePage) => {
				navigationData.push({
					page: page.page_number,
					page_type: "RESIZE",
					resize_page: resizePage.page,
				});
			});
		});

		return navigationData;
	}, [order]);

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
		const submissionFormats =
			page.page_type == "PAGE"
				? Object.keys(order?.submissions[page.page.toString()].formats ?? {})
				: Object.keys(
						page.resize_page
							? order?.submissions[page.page.toString()].resize?.[
									page.resize_page.toString()
							  ].formats ?? {}
							: {},
				  );

		const allOrdersFormat = order
			? ORDER_FORMATS[order.design_package.toLowerCase() as designPackages]
			: ORDER_FORMATS["basic"];
		return allOrdersFormat.filter((item) =>
			submissionFormats.includes(item.toUpperCase()),
		);
	}, [order, currentIndex, allPages]);

	const design = useMemo(() => {
		if (!order || !allPages.length) return null;

		const page = allPages[currentIndex];
		const selectedFormat = orderFormat[formatIndex];

		if (!page || !selectedFormat) return null;

		if (page.page_type === "PAGE") {
			return order.submissions?.[page.page.toString()]?.formats?.[
				selectedFormat.toUpperCase() as DesignExportFormats
			];
		}

		if (page.page_type === "RESIZE" && page.resize_page) {
			return (
				order.submissions?.[page.page.toString()]?.resize?.[
					page.resize_page.toString()
				]?.formats?.[selectedFormat.toUpperCase() as DesignExportFormats] ??
				null
			);
		}

		return null;
	}, [currentIndex, allPages, order, orderFormat, formatIndex]);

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
							resize_page={allPages[currentIndex].resize_page}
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
