/** @format */

import { Image } from "antd";

export default function BannerImageContainer() {
	return (
		<div className="hidden lg:block">
			<div className="max-w-[300px]">
				<Image
					width={"100%"}
					height={"300px"}
					src="/images/intro.png"
					alt="intro image"
					preview={false}
				/>
				<Image
					width={"100%"}
					height={"70px"}
					src="/images/intro-count.png"
					alt="intro image"
					preview={false}
					className="mb-8"
				/>
			</div>
		</div>
	);
}
