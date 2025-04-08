import { Image } from "antd";
import { convertByte } from "@/utils/helpers";
import { BriefAttachmentItemProps } from "../../interfaces";
import DeleteAttachmentButton from "./DeleteAttachment";

export default function DocBrief(props:BriefAttachmentItemProps){
    const {item} = props;
    const size = convertByte(item.fileSize)
    return (
        <div className="p-2 my-[7px] rounded-md gap-4 flex bg-black">
            <div className="h-[40px] cursor-pointer bg-white rounded-full w-[40px] flex items-center justify-center">
            <Image
                preview={false}
                height={24}
                width={24}
                src="/icons/documents.svg"
                alt="gallery-image"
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