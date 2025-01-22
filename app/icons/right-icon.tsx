import { IconProps } from "@/lib/interfaces";

export default function RightIcon(props:IconProps){
    const {width, height,className,fillColor} = props;
    return(
        <svg className={className} width={width || "12"} height={height || "18"} viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 9L3 0L0.885 2.115L7.755 9L0.885 15.885L3 18L12 9Z" fill={fillColor || "currentColor"}/>
            <path d="M12 9L3 0L0.885 2.115L7.755 9L0.885 15.885L3 18L12 9Z" fill={fillColor || "currentColor"} fill-opacity="0.2"/>
        </svg>
    )
}