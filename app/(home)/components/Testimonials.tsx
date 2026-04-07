/** @format */

"use client";
import Link from "next/link";
import React, { useRef } from "react";
import { Image } from "antd";
import ArrowRightIcon from "@/app/icons/arrow-right";
import reviews from "@/lib/data/reviews.json";
import StarIcon from "@/app/icons/star";
import StarIconOutlined from "@/app/icons/star-outline";
import { v4 } from "uuid";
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
    <p className="flex items-center sm:mt-0 md:gap-1">
      {new Array(rating).fill("").map((item, i) => (
        <span key={v4()}>
          {/* ===>>==>>== PC SCREEN */}
          <span
            className="items-center w-6 h-8 justify-center lg:hidden"
            key={`star-${item}-filled-${i}`}
          >
            <StarIcon height={16} width={16} className="" fillColor="#ffcc00" />
          </span>

          <span
            className="lg:inline-flex items-center w-6 h-8 justify-center hidden"
            key={`star-${item}-filled-${i}`}
          >
            <StarIcon height={18} width={18} className="" fillColor="#ffcc00" />
          </span>
        </span>
      ))}
      {new Array(5 - rating).fill("").map((item, i) => (
        <span key={v4()}>
          {/* ===>>==>>== PC SCREEN */}
          <span
            className="items-center justify-center w-6 h-8 lg:hidden"
            key={`star-${item}-outlined-${i}`}
          >
            <StarIconOutlined height={16} width={16} key={`star-filled-${i}`} />
          </span>

          <span
            className="lg:inline-flex items-center justify-center w-6 h-8 hidden"
            key={`star-${item}-outlined-${i}`}
          >
            <StarIconOutlined height={18} width={18} key={`star-filled-${i}`} />
          </span>
        </span>
      ))}
    </p>
  );
}
function Testimony({ author, comment, date, image, rating }: TDprops) {
  return (
    <div className="w-full">
      <div className="flex w-full gap-2 lg:pl-[28px] lg:w-[400px] lg:h-[162px]  lg:gap-[29px] sm:border sm:border-[#A8A8A8] rounded-md">
        <div className="w-[80px] h-[80%] lg:w-[100px] lg:h-[100px] lg:mt-[28px] mt-[7px]">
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
          <div className="flex gap-1 justify-between">
            <div>
              <p className="lg:text-[20px] text-xs sm:mb-0">{author}</p>
              <RatingStars rating={rating} />
            </div>

            <div className="flex flex-col items-end lg:text-xs font-light lg:font-normal text-[9px] leading-3">
              <span>{date.split(" ")[0]}</span>
              <span>{date.split(" ").slice(1).join(" ")}</span>
            </div>
          </div>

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
    <div className="main-container relative lg:mt-[40px] mt-[17px] lg:mb-[47px] mb-[26px]">
      <div className="flex justify-between items-center">
        <p className="text-base leading-4 sm:leading-normal lg:text-[24px] lg:font-bold mt-4  mb-4 text-[#333333]">
          What our Customers are saying
        </p>
        <button className="hidden sm:inline-block pr-4">
          <ArrowRightIcon />
        </button>
      </div>
      <div
        className="lg:flex lg:gap-[16px] h-[238px] lg:h-0 design-collection-container max-h-[320px] pt-2 overflow-auto"
        ref={designRef}
        onClick={scroll(500)}
      >
        {reviews.map((review) => (
          <Testimony key={review.id} {...review} />
        ))}
      </div>
    </div>
  );
}
