/** @format */

import { Image } from "antd";
import { convertByte } from "@/utils/helpers";
import { BriefAttachmentItemProps } from "../../interfaces";
import CircleCloseIcon from "@/app/icons/close-circle";
import DeleteAttachmentButton from "./DeleteAttachment";

export default function ImageBrief(props:BriefAttachmentItemProps){
    const {item} = props;
    const size = convertByte(item.fileSize)
    return (
        <div className="p-2 my-[7px] rounded-md gap-4 flex bg-black">
            <div className="h-[70px] cursor-pointer w-[70px] rounded-md">
                <Image
                    preview={false}
                    height={"100%"}
                    width={"100%"}
                    className="object-cover rounded-md h-[100px] w-[100px]"
                    src={props.item.fileURL}
                    alt="attachment"
                />
            </div>
            <div className="text-white">
                <p className="text-lg" style={{ wordBreak: "break-word" }}>{item.name}</p>
                <p className="text-sm font-light">{size} <span className="uppercase">{item.extension}</span></p>
            </div>
            <div className="ml-auto">
               <DeleteAttachmentButton id={props.id}/>
            </div>
        </div>
    )
}
