/** @format */

import { Image } from "antd";
import { convertByte } from "@/utils/helpers";
import {
	BriefAttachmentItemProps,
	BriefAttachmentTypes,
} from "../../interfaces";
import DeleteAttachmentButton from "./DeleteAttachment";
import { ImageHolder } from "@/app/(home)/orders/[order_id]/components/order-chatroom/ImageHolder";

export default function ImageBrief(props: BriefAttachmentItemProps) {
	const { item } = props;
	const size = convertByte(item.fileSize);
	return (
		<div className=" pl-[14px] pr-[14px] py-[7px] mb-[5px] md:mb-[7px] rounded-md max-w-full bg-black">
			<div className="gap-2 lg:gap-4 flex">
				<div className="min-h-[60px] lg:h-[90px] cursor-pointer w-[60px] lg:w-[90px] rounded-md">
					<ImageHolder
						visible
						fileInfo={{
							url: item.fileURL,
							name: item.name,
							format: item.extension ?? "",
							size: item.fileSize,
						}}
						isPdf={
							item.type === BriefAttachmentTypes.DOCUMENT ||
							item.extension === "pdf"
						}
						next={() => {}}
						prev={() => {}}
					/>
				</div>
				<div className="text-white">
					<div className="lg:hidden w-[175px]">
						<p
							className="text-sm font-normal uppercase md:text-base"
							style={{ wordBreak: "break-word" }}>
							{item.name.length > 19
								? item.name.slice(0, 19) + "..."
								: item.name}
						</p>
					</div>
					
					<div className="hidden lg:block">
						<p
							className="text-sm font-normal uppercase  md:text-base"
							style={{ wordBreak: "break-word" }}>
							{item.name.length > 20
								? item.name.slice(0, 20) + "..."
								: item.name}
						</p>
					</div>
					<p className="text-xs flex items-center gap-2 leading-[24px] font-light md:text-sm">
						{size} <span className="uppercase">{item.extension}</span>
					</p>
				</div>
				{!props.hideClose && (
					<div className="ml-auto">
						<DeleteAttachmentButton id={props.id} />
					</div>
				)}
			</div>
			{props.item.caption && (
				<div className="max-w-full">
					<p
						style={{ wordBreak: "break-word" }}
						className="font-light text-white lg:leading-6 lg:py-[5px] leading-[12ppx] text-xs md:text-base">
						{props.item.caption}
					</p>
				</div>
			)}
		</div>
	);
}
