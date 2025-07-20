/** @format */

import { Image } from "antd";
import { convertByte } from "@/utils/helpers";
import { BriefAttachmentItemProps } from "../../interfaces";
import DeleteAttachmentButton from "./DeleteAttachment";

export default function DocBrief(props: BriefAttachmentItemProps) {
	const { item } = props;
	const size = convertByte(item.fileSize);
	return (
		<div className="p-2 my-[7px] rounded-md gap-4 flex bg-black">
			<div className="h-[70px] cursor-pointer rounded-md bg-[rgba(59,59,59,0.99)] backdrop-blur-[50px] w-[70px] flex items-center justify-center">
				<Image
					preview={false}
					className="w-[24px] h-[24px]"
					src="/icons/document.svg"
					alt="gallery-image"
				/>
			</div>
			<div className="text-white">
				<p
					className="hidden font-normal text-base lg:block"
					style={{ wordBreak: "break-word" }}>
					{item.name.slice(0, 20)}...
				</p>
				<p className="text-sm lg:hidden" style={{ wordBreak: "break-word" }}>
					{item.name.slice(0, 10)}...
				</p>
				<p className="text-xs font-light lg:text-sm">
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
