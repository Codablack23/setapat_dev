/** @format */

import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import DownloadIcon from "@/app/icons/download";
import ShareIcon from "@/app/icons/share";
import StarIcon from "@/app/icons/star";
import { Image } from "antd";

export default function Empty() {
	return (
		<section className="max-w-[420px] mx-auto relative">
			<button className="bg-transparent lg:bg-[#A8A8A8] z-20 w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full flex items-center justify-center absolute top-[40%] -left-2 lg:-left-[54px]">
				<ArrowLeftIcon iconColor={"#E3E3E3"} className="hidden lg:block" />
				<ArrowLeftIcon iconColor={"#A8A8A8"} className="lg:hidden" />
			</button>
			<button className="bg-transparent lg:bg-[#A8A8A8] z-20 w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full flex items-center justify-center absolute top-[40%] right-0 lg:right-[-43px]">
				<ArrowRightIcon iconColor={"#E3E3E3"} className="hidden lg:block" />
				<ArrowRightIcon iconColor={"#A8A8A8"} className="lg:hidden" />
			</button>
			<div className="p-2 gap-4 card mr-3 rounded-b-md">
				<div className="h-[316px] md:h-[390px] md:w-[390px] mx-auto flex items-center justify-center rounded-md">
					<Image
						src="/images/image-holder.png"
						width={"350px"}
						height={"350px"}
						className="object-contain z-10"
						preview={false}
						alt=""
					/>
				</div>
			</div>
			<div className="p-3 text-center lg:pt-[32px]">
				<p className="text-2xl lg:text-[36px] font-light md:font-black text-center capitalize">
					No Favourite
				</p>
				<p className="text-xs lg:text-lg font-normal text-center capitalize lg:pt-[5px]">
					Hi John, you have no favourites here.
				</p>
			</div>
		</section>
	);
}

// 	src="/images/image-holder.png"
