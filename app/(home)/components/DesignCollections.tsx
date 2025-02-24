/** @format */

"use client";

import React, { useRef } from "react";
import { Image } from "antd";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";

interface DCObject {
	[key: string]: any;
}
interface DCprops {
	collection: DCObject;
}
interface Props {
	collections: DCObject[];
}

function DesignCollection({ collection }: DCprops) {
	return (
		<>
			<div className="lg:mb-[23px] mx-1 card p-1 h-[160px] lg:h-auto  pb-[4px] rounded-b-lg">
				<div className="h-[115px] w-[115px] sm:hidden">
					<Image
						width={"100%"}
						height={`115px`}
						className="object-contain"
						src={collection.assetURL}
						alt={collection.designType}
						preview={false}
					/>
				</div>
				<div className="h-[227px] w-[227px] hidden sm:block">
					<Image
						width={"227px"}
						height={`227px`}
						className="object-contain"
						src={collection.assetURL}
						alt={collection.designType}
						preview={false}
					/>
				</div>
				<div className="lg:pl-[28px] pl-[9px] lg:pb-[24px] pb-[7px] lg:pt-[19px] pt-[3px] capitalize">
					<p className="text-xs md:text-base">{collection.designType}</p>
					<p className="text-xs md:text-base pt-[2px]">
						({collection.designPackage})
					</p>
				</div>
			</div>
		</>
	);
}

export default function DesignCollections(props: Props) {
	const collectionRef = useRef<HTMLDivElement>(null);
	let y = 0;
	function scroll(x: number) {
		return () => {
			collectionRef.current?.scrollBy(x, 0);
		};
	}

	return (
		<div className="main-container relative mt-[29px] lg:mt-[52px]">
			<h3 className="lg:text-[32px] text-[16px] text-base leading-4 px-[17px] sm:leading-normal pb-2 md:text-2xl font-normal text-black tracking-[0.15px] lg:font-bold">
				Design Collection
			</h3>
			<div
				onDrag={scroll(450)}
				className="flex gap-[11px] design-collection-container px-[17px] lg:px-0 flex-nowrap overflow-x-scroll md:overflow-x-hidden"
				ref={collectionRef}>
				<button
					onClick={scroll(-450)}
					className="hidden z-[20] md:flex items-center justify-center rounded-full h-10 w-10 -left-[21px] bg-yellow-400 absolute top-1/2 text-black">
					<ArrowLeftIcon />
				</button>
				<button
					onClick={scroll(2559 - 1096)}
					className="hidden md:flex items-center justify-center rounded-full z-[20] h-10 w-10 bg-yellow-400 absolute top-1/2 -right-[4px] text-black">
					<ArrowRightIcon />
				</button>
				{props.collections.map((design) => (
					<DesignCollection key={design.id} collection={design} />
				))}
			</div>
		</div>
	);
}
