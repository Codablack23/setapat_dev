/** @format */

"use client";
import { Image, message } from "antd";
import React, { useContext, useEffect, useRef, useState } from "react";
import FavouriteContext from "@/app/contexts/favourite/FavouriteContext";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import LikeIcon from "../../icons/like";
import useReaction from "@/lib/hooks";
import ShareIcon from "@/app/icons/share";
import { FavouriteButton } from "./FavouriteButton";
import { Favourite, TDprops, UserFavourite } from "@/lib/interfaces";
import SetapatModal from "./shared/Modal";
import FavouriteModal from "../profile/favorite/components/FavouriteModal";
import Link from "next/link";

interface Props {
	dataList: UserFavourite[];
	currentLength?: number;
}

interface LikeButtonProps {
	handleClick: () => void;
	liked: boolean;
}

// ===>>===>>=== LIKE BUTTON FUNCTION ===>>===>>===>>
function LikeButton(props: LikeButtonProps) {
	return (
		<button onClick={props.handleClick} className="">
			<span className="sm:hidden">
				<LikeIcon
					height={18}
					width={18}
					fillColor={props.liked ? "#ffcc00" : "#333333"}
				/>
			</span>
			<span className="hidden sm:inline-block">
				<LikeIcon
					height={24}
					width={24}
					fillColor={props.liked ? "#ffcc00" : "#333333"}
				/>
			</span>
		</button>
	);
}

export function Design(props: TDprops) {
	const { design } = props;
	const { liked, likes, handleReaction } = useReaction({
		likes: design.design_likes.length,
		likedUsers: design.design_likes,
		sampleId: design?.id?.toString() as string,
	});

	const [api, context] = message.useMessage();
	const { addFavourite, favourites, removeFavourite } =
		useContext(FavouriteContext);

	const favouritesIds = favourites.map((fav) => fav.design_sample_id);
	const isFavourite = favouritesIds.includes((design.id?.toString()) as any);

	const onSuccess = (successMessage?: string) => { };
	const onError = (error_message?: string) => { };

	const handleAddFavourite = async () => {
		await addFavourite(design as any, onSuccess, onError);
	};
	const handleRemoveFavourite = async () => {
		await removeFavourite((design.id as any).toString(), onSuccess, onError);
	};
	return (
		<>
			{context}
			<div className="min-w-[150px] lg:mx-1 card sm:min-w-[260px] rounded-b-md">
				<div className="p-[4px] sm:w-[146px]  h-[146px] sm:hidden">
					<Link href={`/samples/${design.id}`}>
						<Image
							width={"100%"}
							height={"146px"}
							className="object-contain cursor-pointer"
							src={props.design.assetURL}
							alt={props.design.designType}
							preview={false}
						/>
					</Link>
				</div>
				<div className="p-[4px] h-[260px] hidden sm:block">
					<Link href={`/samples/${design.id}?category=top-designs`}>
						<Image
							width={"100%"}
							height={"260px"}
							className="cursor-pointer object-contain flex-1"
							src={props.design.assetURL}
							alt={props.design.designType}
							preview={false}
						/>
					</Link>
				</div>
				<div className="p-2 mt-1 sm:mt-4">
					<p className="text-xs lg:text-base sm:text-base lg:font-bold">
						{props.design.designType}
					</p>
					<p className="text-xs lg:text-base sm:text-base lg:font-bold capitalize">
						({props.design.designPackage})
					</p>
					{/* ===>>===>>=== ACTION BUTTONS */}
					<div className="flex items-center gap-4 my-1 lg:my-4">
						<div className="flex items-center gap-1">
							<LikeButton handleClick={handleReaction} liked={liked} />
							<p className="text-sm ml-1">{likes}</p>
						</div>

						<div className="flex items-center ml-auto sm:ml-0 gap-4">
							{isFavourite ? (
								<FavouriteButton
									handleClick={handleRemoveFavourite}
									isFavourite={isFavourite}
								/>
							) : (
								<FavouriteButton
									handleClick={handleAddFavourite}
									isFavourite={isFavourite}
								/>
							)}
							<button>
								<span className="block lg:hidden">
									<ShareIcon width={18} height={18} />
								</span>
								<span className="hidden lg:block">
									<ShareIcon />
								</span>
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default function TopDesigns(props: Props) {
	const [open, setOpen] = useState(false);
	const [index, setIndex] = useState(0);
	const [scrollLeft, setScrollLeft] = useState(0);
	const [maxScroll, setMaxScroll] = useState(0);

	const designRef = useRef<HTMLDivElement>(null);

	// INACTIVE AND ACTIVE SCROLL FUNCTIONS
	useEffect(() => {
		if (designRef.current) {
			setMaxScroll(
				designRef.current.scrollWidth - designRef.current.clientWidth,
			);
		}
	}, []);

	const handleScroll = () => {
		if (designRef.current) {
			setScrollLeft(designRef.current.scrollLeft);
		}
	};

	useEffect(() => {
		const designRefCurrent = designRef.current
		if (designRef.current) {
			designRef.current.addEventListener("scroll", handleScroll);
			return () =>
				designRefCurrent?.removeEventListener("scroll", handleScroll);
		}
	}, []);

	function scroll(direction: "left" | "right") {
		return () => {
			console.log(designRef.current?.scrollWidth);
			if (designRef.current) {
				const cardWidth = designRef.current.scrollWidth / props.dataList.length;
				const scrollAmount = cardWidth * 4;

				const x = direction === "left" ? -scrollAmount : scrollAmount;
				designRef.current.scrollBy({ left: x, behavior: "smooth" });

				setTimeout(handleScroll, 300);
			}
			// designRef.current?.scrollBy(x, 0);
		};
	}

	// SCROLLS BY FOUR CARDS

	function openModal(designIndex: number) {
		return () => {
			setIndex(designIndex);
			setOpen(true);
		};
	}

	function closeModal() {
		setIndex(0);
		setOpen(false);
	}

	return (
		<>
			{open && (
				<FavouriteModal
					title="top Designs"
					currentIndex={index}
					closeModal={closeModal}
					favourites={props.dataList}
				/>
			)}
			<div className="main-container relative mt-[37px] lg:mt-[56px] mb-4 lg:mb-[48px] pr-0 lg:pr-0">
				<header className="flex items-center justify-between px-[17px] lg:px-0">
					<h3 className="text-[16px]  text-base lg:leading-normal lg:text-[24px] lg:font-bold lg:mb-[17px]">
						Top Designs
					</h3>
					<button className="lg:p-4 sm:hidden">
						<ArrowRightIcon iconColor="#A8A8A8" />
					</button>
				</header>

				<div
					className="flex design-collection-container pl-[17px] pr-[22px] lg:pr-0 lg:pl-0 gap-[5px] flex-nowrap overflow-x-auto md:overflow-x-hidden"
					ref={designRef}>
					<button
						onClick={scroll("left")}
						disabled={scrollLeft === 0}
						className="hidden z-[20] md:flex items-center justify-center rounded-full h-10 w-10 -left-4 bg-yellow-400 absolute top-1/2 text-black">
						<ArrowLeftIcon
							iconColor={scrollLeft === 0 ? "#A8A8A8" : "#000000"}
						/>
					</button>

					<button
						onClick={scroll("right")}
						disabled={scrollLeft >= maxScroll}
						className="hidden lg:flex items-center justify-center rounded-full z-[20] h-10 w-10 bg-yellow-400 absolute top-1/2 -right-[18px] text-black">
						<ArrowRightIcon
							iconColor={scrollLeft >= maxScroll ? "#A8A8A8" : "#000000"}
						/>
					</button>
					{props.dataList.map((design, designIndex) => (
						<Design
							key={design.id}
							design={design}
							openModal={openModal(designIndex)}
						/>
					))}
				</div>
			</div>
		</>
	);
} 1
