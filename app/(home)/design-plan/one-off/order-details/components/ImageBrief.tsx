/** @format */

import { Image } from "antd";
import { convertByte } from "@/utils/helpers";
import { BriefAttachmentItemProps } from "../../interfaces";
import DeleteAttachmentButton from "./DeleteAttachment";
import { ImageHolder } from "@/app/(home)/orders/[order_id]/components/order-chatroom/ImageHolder";

export default function ImageBrief(props: BriefAttachmentItemProps) {
	const { item } = props;
	const size = convertByte(item.fileSize);
	return (
		<div className="p-2 my-[7px] rounded-md gap-4 flex bg-black">
			<div className="min-h-[70px] cursor-pointer w-[70px] rounded-md">
				<ImageHolder
					visible
					fileInfo={{ url: item.fileURL, name: item.name, format: item.extension ?? "", size: item.fileSize }}
					next={() => { }}
					prev={() => { }}
				/>
			</div>
			<div className="text-white">
				<p className="text-sm font-normal md:text-base" style={{ wordBreak: "break-word" }}>
					{item.name.length > 10?item.name.slice(0, 10) + "...":item.name}
				</p>
				<p className="text-xs font-light md:text-sm">
					{size} <span className="uppercase">{item.extension}</span>
				</p>
			</div>
			{!props.hideClose && (
				<div className="ml-auto">
					<DeleteAttachmentButton id={props.id} />
				</div>
			)}
		</div>
	);
}
