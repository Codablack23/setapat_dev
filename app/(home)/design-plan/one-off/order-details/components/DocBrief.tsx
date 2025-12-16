/** @format */

import { Image } from "antd";
import { convertByte } from "@/utils/helpers";
import { BriefAttachmentItemProps } from "../../interfaces";
import DeleteAttachmentButton from "./DeleteAttachment";

export default function DocBrief(props: BriefAttachmentItemProps) {
  const { item } = props;
  const size = convertByte(item.fileSize);
  return (
    <div className="p-2  pl-[14px] rounded-md bg-black">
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
          <p
            className="hidden leading-[24px] clamped-html font-normal text-base lg:block"
            style={{ wordBreak: "break-word" }}
          >
            {item.name}
          </p>
          <p
            className="text-sm leading-[24px] clamped-html lg:hidden"
            style={{ wordBreak: "break-word" }}
          >
            {item.name}
          </p>
          <p className="text-xs gap-2 flex leading-[24px] font-light lg:text-sm">
            {size} <span className="uppercase">{item.extension}</span>
          </p>
        </div>
        {!props.hideClose && (
          <div className="ml-auto">
            <DeleteAttachmentButton id={props.id} />
          </div>
        )}
      </div>
	  <p style={{ wordBreak: "break-word" }} className="font-light text-white leading-6 text-xs md:text-base">{props.item.caption}</p>

    </div>
  );
}
