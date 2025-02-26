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
		<div className="w-full">
			<div className="flex w-full gap-2 lg:pl-[28px] lg:w-[500px] lg:h-[192px] lg:gap-[29px] sm:border sm:border-[#A8A8A8] rounded-md">
				<div className="w-[80px] h-[80%] lg:w-[138px] lg:h-[138px] lg:mt-[28px] mt-[7px]">
					<Image
						width={"100%"}
						height={"100%"}
						className="object-cover rounded-md"
						src={image}
						alt={image}
						preview={false}
					/>
				</div>

				<div className="flex-[3] lg:pt-[28px]">
					<div className="flex items-center gap-1 justify-between">
						<div>
							<p className="lg:text-[24px] text-xs sm:mb-0">{author}</p>
						</div>

						<div className="flex lg:text-xs lg:w-[70px] font-light lg:font-normal text-[9px]">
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
		<div className="main-container relative lg:mt-[56px] mt-[37px] lg:mb-[47px] mb-[26px]">
			<div className="flex justify-between items-center">
				<p className="text-base leading-4 sm:leading-normal lg:text-[32px] lg:font-bold mt-4  mb-4 text-[#333333]">
					What our Customers are saying
				</p>
				<button className="hidden sm:inline-block">
					<ArrowRightIcon />
				</button>
			</div>
			<div
				className="lg:flex lg:gap-[16px] design-collection-container max-h-[320px] pt-2 overflow-hidden"
				ref={designRef}
				onClick={scroll(500)}>
				{reviews.map((review) => (
					<Testimony key={review.id} {...review} />
				))}
			</div>
		</div>
	);
}
