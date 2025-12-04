/** @format */

import ArrowLeftIcon from "@/app/icons/arrow-left";
import { DesignAssets } from "@/lib/interfaces";
import { useEffect, useState } from "react";
import { Image } from "antd";
import ArrowRightIcon from "@/app/icons/arrow-right";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import DownloadButtton from "@/app/setapat-components/DownloadBtn";
import { v4 } from "uuid";
import { DownloadModal } from "@/app/setapat-components/DownloadModal";
import useModal from "@/hooks/useModal";

type AssetsKeys = "images" | "preferences" | "designSamples";

interface UploadProps {
	src: string;
	total: number;
	index: number;
}
interface Props {
	designAssets: DesignAssets;
	openModal: () => void;
}
interface UploadModalProps {
	open: boolean;
	onClose: () => void;
	designAssets: DesignAssets;
}
interface HeaderProps {
	activeTab: string;
	changeTab: (tab: string) => void;
}
const tabs = [
	{ label: "Image", value: "images" },
	{ label: "Preference", value: "preferences" },
	{ label: "Design Sample", value: "designSamples" },
];
function UploadsHeader(props: HeaderProps) {
	return (
		<header className="flex w-full items-stretch gap-[1px] sm:gap-2">
			{tabs.map((tab) => (
				<div className="items-center justify-center flex-1" key={tab.value}>
					<button
						onClick={() => props.changeTab(tab.value)}
						className={`flex flex-col lg:pt-2 items-center justify-center border-b-8 ${
							props.activeTab === tab.value
								? "border-[#FFCC00] text-black"
								: "border-gray-300 text-[#A8A8A8]"
						}  w-full bg-grey-100 h-[48px] lg:h-[69px] leading-3 lg:leading-[18px] uppercase text-xs lg:text-lg`}>
						<p className="leading-[14px]">{tab.label}</p>
						<p>UPLOAD</p>
					</button>
				</div>
			))}
		</header>
	);
}
const EmptyUpload = () => (
	<div className="h-[341px] flex items-center justify-center  flex-col lg:h-[427px] lg:w-[427px] mx-auto rounded-md shadow-md relative">
		<div className="lg:hidden pt-[23px]">
			<Image
				height={"285px"}
				width={"283px"}
				className="object-cover object-top "
				src="/empty-order.svg"
				alt="empty-upload"
				preview={false}
			/>
		</div>
		<div className="hidden lg:block">
			<Image
				height={"385px"}
				width={"383px"}
				className="object-cover object-top"
				src="/empty-order.svg"
				alt="empty-upload"
				preview={false}
			/>
		</div>
		<div className="bg-setapat-black  text-white h-[15px] sm:h-9 sm:w-14 w-[28px] items-center justify-center flex absolute bottom-4 rounded-[3px] lg:rounded-md left-3 text-[10px] sm:text-base">
			0/0
		</div>
	</div>
);

const UploadItem = (props: UploadProps) => {
	const [downloadOpen, openDownload, closeDownload] = useModal();

	return (
		<div className="sm:w-[80%] lg:w-full mx-auto">
			<div className="h-[340px] lg:h-[427px] lg:w-[427px] card px-[6px] pb-[17px] pt-[11px] flex lg:mx-auto lg:items-center lg:justify-center flex-col bg-white relative rounded-md">
				<div className="lg:hidden">
					<Image
						height={"316px"}
						width={"100%"}
						className="object-contain rounded-md"
						src={props.src}
						alt="empty-upload"
						preview={false}
					/>
				</div>
				<div className="hidden pt-3 lg:block">
					<Image
						height={"411px"}
						width={"100%"}
						className="object-contain rounded-md"
						src={props.src}
						alt="empty-upload"
						preview={false}
					/>
				</div>
				<div className="bg-black text-white h-[14px] sm:h-9 sm:w-14 w-[28px] items-center justify-center flex absolute bottom-4 rounded-[3px] lg:rounded-md left-3 text-[10px] sm:text-base">
					{props.index}/{props.total}
				</div>
			</div>
			<button
				onClick={openDownload}
				className="bg-setapat-black max-w-[156px] mx-auto h-6 flex items-center justify-center sm:h-12 lg:max-w-[427px] text-white mt-6 font-medium text-sm sm:text-lg w-full rounded-md">
				Download
			</button>
			<DownloadModal
				open={downloadOpen}
				url={props.src}
				closeModal={closeDownload}
			/>
		</div>
	);
};

export function UploadModal(props: UploadModalProps) {
	const [currentItem, setCurrentItem] = useState(0);
	const [activeTab, setActiveTab] = useState(tabs[0].value);
	const uploads = props.designAssets
		? props.designAssets[activeTab as AssetsKeys]
		: [];

	const next = () => {
		if (currentItem < uploads.length - 1) {
			setCurrentItem(currentItem + 1);
		}
	};
	const prev = () => {
		if (currentItem > 0) {
			setCurrentItem(currentItem - 1);
		}
	};

	useEffect(() => {
		setCurrentItem(0);
	}, [activeTab]);

	if (!props.open) return null;
	return (
		<div className="left-0 w-full h-full">
			<div className="main-container">
				<BackHeader2 action={props.onClose} title="VIEW UPLOADS" />
				<div className="max-w-[756px] mx-auto">
					<UploadsHeader changeTab={setActiveTab} activeTab={activeTab} />
					<div className="relative mt-8">
						<button
							onClick={prev}
							className="absolute z-50 flex items-center justify-center w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full top-32 lg:top-52 left-0 lg:left-16 bg-[#ffffff6b] lg:bg-[#ffcc00]">
							<ArrowLeftIcon
								iconColor={currentItem > 0 ? "#000000" : "#A8A8A8"}
							/>
						</button>
						<button
							onClick={next}
							className="absolute z-50 flex items-center justify-center w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full top-32 lg:top-52 right-0 lg:right-16 bg-[#ffffff6b] lg:bg-[#ffcc00]">
							<ArrowRightIcon
								iconColor={
									currentItem < uploads.length - 1 ? "#000000" : "#A8A8A8"
								}
							/>
						</button>
						{uploads.length > 0 ? (
							<UploadItem
								src={uploads[currentItem]}
								index={currentItem + 1}
								total={uploads.length}
							/>
						) : (
							<>
								<EmptyUpload />
							</>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
export default function ViewUploads(props: Props) {
	const { designAssets } = props;

	const totalUploads =
		(designAssets.designSamples?.length ?? 0) +
		(designAssets.images?.length ?? 0) +
		(designAssets.preferences?.length ?? 0);

	return (
		<div className="flex items-center gap-2 my-2">
			<button
				onClick={props.openModal}
				className="card-inner lg:min-w-[298px] min-w-[175px] inline-flex items-center rounded-lg px-4 h-8 md:h-12">
				<i className="mr-2 text-xl bi bi-eye-fill"></i>
				<span className="text-xs sm:text-base">View Uploads</span>
			</button>
			<div className="text-[10px] leading-3 sm:text-sm">
				<p>Uploaded</p>
				<p>
					({totalUploads} {totalUploads == 1 ? "Item" : "Items"})
				</p>
			</div>
		</div>
	);
}
