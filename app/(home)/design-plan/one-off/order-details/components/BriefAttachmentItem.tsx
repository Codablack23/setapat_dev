import { BriefAttachmentItemProps } from "../../interfaces";
import AudioBrief from "./AudioBrief";
import DocBrief from "./DocBrief";
import ImageBrief from "./ImageBrief";


export default function BriefAttachmentItem(props:BriefAttachmentItemProps){
    const {item} = props;

    if(item.type === "image") return <ImageBrief {...props}/>
    if(item.type === "document") return <DocBrief {...props}/>
    if(item.type == "audio") return <AudioBrief {...props}/>
}
