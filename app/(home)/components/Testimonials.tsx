/** @format */

"use client";
import Link from "next/link";
import React, { useRef } from "react";
import { Image } from "antd";
import ArrowRightIcon from "@/app/icons/arrow-right";
import reviews from "@/lib/data/reviews.json";
import StarIcon from "@/app/icons/star";
import StarIconOutlined from "@/app/icons/star-outline";
interface TDprops {
	author: string;
	comment: string;
	rating: number;
	image: string;
	id: number;
	date: string;
}
function RatingStars({ rating }: { rating: number }) {
	return (
		<p className="flex items-center gap-1 sm:gap-3 sm:mt-0 md:gap-1">
			{new Array(rating).fill("").map((item, i) => (
				<>
					{/* ===>>==>>== PC SCREEN */}
					<span
						className="lg:inline-flex items-center justify-center h-6 w-6 hidden"
						key={`star-${item}-filled-${i}`}>
						<StarIcon height={36} width={48} className="" fillColor="#ffcc00" />
					</span>

					<span
						className="inline-flex items-center justify-center h-6 w-6 lg:hidden"
						key={`star-${item}-filled-${i}`}>
						<StarIcon height={24} width={24} className="" fillColor="#ffcc00" />
					</span>
				</>
			))}
			{new Array(5 - rating).fill("").map((item, i) => (
				<>
					{/* ===>>==>>== PC SCREEN */}
					<span
						className="lg:inline-flex items-center justify-center h-6 w-6 hidden"
						key={`star-${item}-outlined-${i}`}>
						<StarIconOutlined height={36} width={48} key={`star-filled-${i}`} />
					</span>

					<span
						className="inline-flex items-center justify-center h-6 w-6 lg:hidden"
						key={`star-${item}-outlined-${i}`}>
						<StarIconOutlined height={24} width={24} key={`star-filled-${i}`} />
					</span>
				</>
			))}
		</p>
	);
}
function Testimony({ author, comment, date, image, rating }: TDprops) {
	return (
		<div className="w-full lg:min-w-[561px] min-h-[102px] sm:border sm:border-[#A8A8A8] lg:min-h-[192px] mr-3 p-2 rounded-md">
			<div className="flex items-center w-full gap-2 lg:gap-[29px] pt-[7px] lg:px-[28px] lg:pt-[11px]">
				<div className="">
					<div className="w-[80px] h-[80%] lg:w-[100px] lg:h-[100px] ">
						<Image
							width={"100%"}
							height={"100%"}
							className="object-cover rounded-md"
							src={image}
							alt={image}
							preview={false}
						/>
					</div>
				</div>

				<div className="flex-[3]">
					<div className="flex items-center w-full justify-between">
						<div className="flex items-center gap-2">
							<div>
								<p className="md:text-lg text-xs sm:mb-0">{author}</p>
							</div>
						</div>
						<div className="flex text-[9px] font-light sm:font-normal leading-3 sm:text-xs">
							{date}
						</div>
					</div>
					<RatingStars rating={rating} />
					<p className="text-[#333333] text-[10px] leading-3 md:text-sm mt-0 md:my-0">
						{comment.slice(0, 70)}...
					</p>
				</div>
			</div>
		</div>
	);
}

export default function Testimonial() {
	const designRef = useRef<HTMLDivElement>(null);
	function scroll(x: number) {
		return () => designRef.current?.scrollBy(x, 0);
	}
	return (
		<div className="main-container relative md:my-6">
			<div className="flex justify-between items-center">
				<p className="text-base leading-4 sm:leading-normal lg:text-[32px] lg:font-bold mt-4 lg:mt-[56px] mb-4 text-[#333333]">
					What our Customers are saying
				</p>
				<button className="hidden sm:inline-block">
					<ArrowRightIcon />
				</button>
			</div>
			<div
				className="lg:flex design-collection-container max-h-[320px] pt-2 flex-nowrap overflow-hidden"
				ref={designRef}
				onClick={scroll(500)}>
				{reviews.map((review) => (
					<Testimony key={review.id} {...review} />
				))}
			</div>
		</div>
	);
}
