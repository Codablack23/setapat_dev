/** @format */

import { IconProps } from "@/lib/interfaces";

export default function CircleCloseIcon(props: IconProps) {
	const { width, height, fillColor, className } = props;
	const iconWidth = width || 24;
	const iconheight = height || 24;
	const fill = fillColor || "black";
	return (
		<svg
			className={className}
			width={iconWidth}
			height={iconheight}
			viewBox={`0 0 ${iconWidth} ${iconWidth}`}
			fill="none"
			xmlns="http://www.w3.org/2000/svg">
			<path
				d="M15 0C6.705 0 0 6.705 0 15C0 23.295 6.705 30 15 30C23.295 30 30 23.295 30 15C30 6.705 23.295 0 15 0ZM22.5 20.385L20.385 22.5L15 17.115L9.615 22.5L7.5 20.385L12.885 15L7.5 9.615L9.615 7.5L15 12.885L20.385 7.5L22.5 9.615L17.115 15L22.5 20.385Z"
				fill={fill}
			/>
		</svg>
	);
}
