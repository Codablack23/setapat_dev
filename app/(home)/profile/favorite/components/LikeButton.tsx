/** @format */

import LikeIcon from "@/app/icons/like";

interface LikeButtonProps {
	handleClick: () => void;
	liked: boolean;
}

export function LikeButton(props: LikeButtonProps) {
	return (
		<button
			onClick={props.handleClick}
			className="flex items-center h-6 w-6  sm:h-12 sm:w-12 justify-center">
			<span className="sm:hidden">
				<LikeIcon
					height={16}
					width={16}
					fillColor={props.liked ? "#ffcc00" : "#333333"}
				/>
			</span>
			<span className="hidden lg:inline-block">
				<LikeIcon
					height={21}
					width={21}
					fillColor={props.liked ? "#ffcc00" : "#333333"}
				/>
			</span>
		</button>
	);
}
