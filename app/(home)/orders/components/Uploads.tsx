/** @format */

"use client";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import { Image } from "antd";
import { useContext, useState } from "react";
import { PageSetupDetailCard } from "../../components/PageSetupDetailCard";
import { parseJSON } from "@/utils/helpers";
import ViewPageSetup from "../[order_id]/components/ViewPageSetup";
import ViewUploads, { UploadModal } from "../[order_id]/components/ViewUploads";
import { DesignAssets, OrderDetailData } from "@/lib/interfaces";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { OrderHistoryDetailedCard } from "./OrderHistoryDetailedCard";
import DownloadButtton from "@/app/setapat-components/DownloadBtn";
import { ShareOrder } from "./ShareOrder";

interface UploadsContainerProps {
	uploads: string[];
	openUploads: () => void;
}

interface UploadProps {
	src: string;
	total: number;
	index: number;
}

const UploadItem = (props: UploadProps) => {
	const [open, setOpen] = useState(false);

	const openModal = () => setOpen(true);
	const closeModal = () => setOpen(false);
	return (
		<>
			<div className="hidden lg:block">
				<ShareOrder open={open} closeModal={closeModal} />
			</div>
			<div className="w-full">
				<div className="h-[341px] lg:h-[408px] rounded-md lg:rounded-none card p-2 flex bg-white relative">
					<Image
						height={"100%"}
						width={"100%"}
						className="object-contain rounded-md h-[341px] sm:h-[308px]"
						src={props.total > 0 ? props.src : "/images/image-holder.png"}
						alt="empty-upload"
						preview={false}
					/>
					<div className="bg-black card flex items-center justify-center w-6 h-[14px] sm:w-[53px] sm:h-9  text-white absolute bottom-2 rounded-[4px] sm:rounded-md left-2 text-[10px] leading-3 sm:text-lg">
						{props.index}/{props.total}
					</div>
				</div>
				<PageSetupDetailCard
					width={240}
					height={640}
					orientation="landscape"
					unit="mm"
					pages={1}
					paperType="A5"
				/>
				<div className="flex items-center gap-4">
					<DownloadButtton
						fileName={props.src}
						url={props.src}
						className="bg-setapat-black text-white inline-flex justify-center items-center my-4 px-2 py-1 font-normal text-sm lg:text-[20px] h-6 lg:h-[51px] w-full rounded-md">
						Download
					</DownloadButtton>
					<button
						onClick={openModal}
						className="bg-primary text-setapat-black inline-flex justify-center items-center my-4 px-2 py-1 font-normal text-sm lg:text-[20px] h-6 sm:h-[51px] w-full rounded-md">
						Share
					</button>
				</div>
			</div>
		</>
	);
};

export default function UploadContainer(props: UploadsContainerProps) {
	const [currentItem, setCurrentItem] = useState(0);
	const { order: orderDetail } = useContext(OrderDetailContext);
	const order = orderDetail as OrderDetailData;
	const designAssets = parseJSON<DesignAssets>(order?.designAssets as string, {
		images: [],
		designSamples: [],
		preferences: [],
	});
	const uploads = props.uploads;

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
	return (
		<div className="relative">
			<div className="">
				<OrderHistoryDetailedCard />
			</div>
			<div className="flex items-center justify-between ">
				<button
					onClick={prev}
					className="flex items-center justify-center absolute w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full z-[500] top-44 lg:top-56 left-0 lg:-left-12 bg-[#e0dcdca1] lg:bg-[#ffcc00]">
					<ArrowLeftIcon iconColor={currentItem > 0 ? "#000000" : "#A8A8A8"} />
				</button>
				<button
					onClick={next}
					className="flex items-center absolute justify-center w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full top-44 z-[500] lg:top-56 right-0 lg:-right-12 bg-[#e0dcdca1] lg:bg-[#ffcc00]">
					<ArrowRightIcon
						iconColor={currentItem < uploads.length - 1 ? "#000000" : "#A8A8A8"}
					/>
				</button>
			</div>
			<div className="lg:w-full mx-auto">
				<UploadItem
					src={uploads[currentItem]}
					index={uploads.length > 0 ? currentItem + 1 : 0}
					total={uploads.length}
				/>
			</div>

			<div className="hidden lg:block">
				<div className="h-[1px] bg-[#A8A8A8] my-2" />
				<ViewPageSetup />
				<ViewUploads
					openModal={props.openUploads}
					designAssets={designAssets}
				/>
				<div className="mt-[7px] sm:mt-4 lg:my-4 px-[14px] bg-[#E3E3E3] h-6 sm:h-11 flex items-center justify-between">
					<p className="uppercase font-normal text-[10px] lg:text-lg text-[#333333]">
						total Cost
					</p>
					<p className="uppercase text-xs sm:text-lg font-bold">
						₦{order.amount.toLocaleString()}
					</p>
				</div>
			</div>
		</div>
	);
}
