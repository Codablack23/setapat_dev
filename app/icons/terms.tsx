import { IconProps } from "@/lib/interfaces"

export default function TermsIcon(props:IconProps) {
    const {width,height,className} = props
    return (
        <svg className={className} width={width || "24"} height={height || "24" }viewBox="0 0 30 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 24H20V20H0V24ZM0 0V4H30V0H0ZM0 14H30V10H0V14Z" fill="currentColor"/>
        <path d="M0 24H20V20H0V24ZM0 0V4H30V0H0ZM0 14H30V10H0V14Z" fill="currentColor" fillOpacity="0.2"/>
        </svg>

    )
}