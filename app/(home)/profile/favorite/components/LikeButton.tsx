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
			className="flex items-center justify-center w-6 h-6 sm:h-12 sm:w-12">
			<span className="sm:hidden">
				<LikeIcon
					height={16}
					width={16}
					fillColor={props.liked ? "#ffcc00" : "#333333"}
				/>
			</span>
			<span className="hidden lg:inline-block">
				<LikeIcon
					height={24}
					width={24}
					fillColor={props.liked ? "#ffcc00" : "#333333"}
				/>
			</span>
		</button>
	);
}
