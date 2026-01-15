/** @format */

import { Image } from "antd";
import { convertByte } from "@/utils/helpers";
import { BriefAttachmentItemProps } from "../../interfaces";
import DeleteAttachmentButton from "./DeleteAttachment";

export default function DocBrief(props: BriefAttachmentItemProps) {
  const { item } = props;
  const size = convertByte(item.fileSize);
  return (
		<div className="pl-[14px] pr-[14px] py-[7px] mb-[5px] md:mb-[7px] rounded-md bg-black">
			<div className="gap-2 lg:gap-4 flex">
				<div className="h-[60px] lg:h-[90px] cursor-pointer rounded-md bg-[rgba(59,59,59,0.99)] w-[60px] lg:w-[90px] flex items-center justify-center">
					<Image
						preview={false}
						height={24}
						width={24}
						src="/icons/document.svg"
						alt="gallery-image"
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
			<p
				style={{ wordBreak: "break-word" }}
				className="font-light text-white leading-6 text-xs md:text-base">
				{props.item.caption}
			</p>
		</div>
	);
}
