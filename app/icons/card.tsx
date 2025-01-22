import { IconProps } from "@/lib/interfaces";

export default function CardIcon1(props:IconProps){
    const {width, height,fillColor,className} = props;
    return (
        <svg className={className} width={width || "24"} height={height || "24"} viewBox="0 0 32 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M28.8 0H3.2C1.424 0 0.016 1.5575 0.016 3.5L0 24.5C0 26.4425 1.424 28 3.2 28H28.8C30.576 28 32 26.4425 32 24.5V3.5C32 1.5575 30.576 0 28.8 0ZM28.8 24.5H3.2V14H28.8V24.5ZM28.8 7H3.2V3.5H28.8V7Z" fill={fillColor || "currentColor"}/>
        <path d="M28.8 0H3.2C1.424 0 0.016 1.5575 0.016 3.5L0 24.5C0 26.4425 1.424 28 3.2 28H28.8C30.576 28 32 26.4425 32 24.5V3.5C32 1.5575 30.576 0 28.8 0ZM28.8 24.5H3.2V14H28.8V24.5ZM28.8 7H3.2V3.5H28.8V7Z" fill={fillColor || "currentColor"} fillOpacity="0.2"/>
        </svg>
    )
}
