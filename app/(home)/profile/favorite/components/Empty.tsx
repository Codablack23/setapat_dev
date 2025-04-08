/** @format */

import DownloadIcon from "@/app/icons/download";
import ShareIcon from "@/app/icons/share";
import StarIcon from "@/app/icons/star";
import { Image } from "antd";

export default function Empty() {
	return (
		<div className="max-w-md mx-auto text-center">
			<div>
				<div className="h-[300px]">
					<Image
						height={"100%"}
						width={"100%"}
						className="object-contain"
						preview={false}
						alt="empty-image"
						src="/images/image-holder.png"
					/>
				</div>
				<div>
					<h2>Facebook</h2>
					<p>(Premium)</p>
					<div>
						<button className="">
							<span className="sm:hidden">
								<StarIcon height={16} width={16} fillColor="#ffcc00" />
							</span>
							<span className="hidden sm:inline-block">
								<StarIcon height={21} width={21} fillColor="#ffcc00" />
							</span>
						</button>
						<button className="ml-2">
							<span className="sm:hidden">
								<ShareIcon height={16} width={16} />
							</span>
							<span className="hidden sm:inline-block">
								<ShareIcon height={21} width={21} />
							</span>
						</button>
						<button className="ml-2 sm:mt-2">
							<span className="sm:hidden">
								<DownloadIcon height={16} width={16} />
							</span>
							<span className="hidden sm:inline-block">
								<DownloadIcon height={24} width={24} />
							</span>
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
