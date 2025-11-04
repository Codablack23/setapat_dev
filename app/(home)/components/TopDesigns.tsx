/** @format */

"use client";
import Image from "next/image";
import React, {
	ButtonHTMLAttributes,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import LikeIcon from "../../icons/like";
import ShareIcon from "@/app/icons/share";
import { FavouriteButton } from "./FavouriteButton";
import { TDprops } from "@/lib/interfaces";
import Link from "next/link";
import { useDesignSamplesMetadata } from "../samples/useDesignSample";
import useSampleReaction from "@/hooks/useReaction";
import { DesignSampleData } from "@/services/Designs";
import { AuthContext } from "@/app/contexts/AuthContext";
import { AlertContext } from "@/app/contexts/Alert/AlertContext";
import { ShareModal } from "@/app/setapat-components/ShareModal";
import useModal from "@/hooks/useModal";
import { shareDataNative, validateDeviceType } from "@/utils/helpers";
import { getDownloadFile } from "@/app/setapat-components/DownloadBtn";
import { usePathname } from "next/navigation";

interface Props {
	dataList: DesignSampleData[];
	currentLength?: number;
}

interface LikeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	handleClick: () => void;
	liked: boolean;
}

// ===>>===>>=== LIKE BUTTON FUNCTION ===>>===>>===>>
function LikeButton({ handleClick, liked, ...rest }: LikeButtonProps) {
	return (
		<button {...rest} onClick={handleClick}>
			<span className="sm:hidden">
				<LikeIcon
					height={18}
					width={18}
					fillColor={liked ? "#ffcc00" : "#333333"}
				/>
			</span>
			<span className="hidden sm:inline-block">
				<LikeIcon
					height={24}
					width={24}
					fillColor={liked ? "#ffcc00" : "#333333"}
				/>
			</span>
		</button>
	);
}

export function Design(props: TDprops) {
	const [shareOpen, openShare, closeShare] = useModal();
	const [loadingReaction, setLoadingReaction] = useState(false);
	const [loadingFav, setLoadingFav] = useState(false);
	const { user } = useContext(AuthContext);
	const { openAlert } = useContext(AlertContext);
	const { design, isLoadingMetadata } = props;
	const [liked, setLiked] = useState(props.design.isLiked);
	const [likes, setLikes] = useState(props.design.likes);
	const [isFavourite, setIsFavourite] = useState(props.design.isFavourite);

	const handleNativeShare = async () => {
		try {

			const origin = location.origin

			await shareDataNative({
				url: `${origin}/samples/${props.design.id}?category=top-designs`,
				title: "Share Setapat Top Design",
				text: "Share your favourite design type to your family and loved ones",
			});
		} catch (error) {
			openAlert({
				alertType: "error",
				message:
					(error as Error).message ??
					"An error occured while sharing please try again",
			});
		}
	};

	const handleShare = () => {
		const isMobile = validateDeviceType();
		if (!isMobile) {
			openShare();
			return;
		}
		handleNativeShare();
	};

	const { toggleFavourite, reactToDesign } = useSampleReaction(design.id);

	const toggleLike = () => {
		if (liked) {
			setLiked(false);
			setLikes((prev) => prev - 1);
			return;
		}
		setLiked(true);
		setLikes((prev) => prev + 1);
	};

	const handleReaction = async () => {
		if (!user) {
			openAlert({
				message: "Please login to like or unlike to design",
				alertType: "error",
			});
			return;
		}
		toggleLike();
		setLoadingReaction(true);
		await reactToDesign({
			onError() {
				toggleLike();
			},
		});
		setLoadingReaction(false);
	};
	const handleToggleFavourite = async () => {
		if (!user) {
			openAlert({
				message: "Please login to add or remove design from favourites",
				alertType: "error",
			});
			return;
		}

		setIsFavourite((prev) => !prev);
		setLoadingFav(true);
		await toggleFavourite({
			isFavourite,
			onError() {
				setIsFavourite((prev) => !prev);
			},
		});
		setLoadingFav(false);
	};

	useEffect(() => {
		setLiked(props.design.isLiked);
		setIsFavourite(props.design.isFavourite);
	}, [props.design]);

	const shareUrl = useMemo(()=>{
		if(location){
			return `${location.origin}/samples/${props.design.id}?category=top-designs`
		}
		return `https://app.setapat.com/samples/${props.design.id}?category=top-designs`
	},[props])

	return (
		<>
			<ShareModal
				url={shareUrl}
				open={shareOpen}
				closeModal={closeShare}
			/>
			<div className="min-w-[150px] lg:mx-1 card sm:min-w-[260px] rounded-b-md">
				<div className="p-[4px] sm:w-[146px]  h-[146px] sm:hidden">
					<Link href={`/samples/${design.id}?category=top-designs`}>
						<Image
							width={140}
							height={146}
							className="object-contain cursor-pointer"
							src={props.design.assetURL}
							alt={props.design.designType}
						/>
					</Link>
				</div>
				<div className="p-[4px] h-[260px] hidden sm:block">
					<Link href={`/samples/${design.id}?category=top-designs`}>
						<Image
							width={260}
							height={260}
							className="flex-1 object-contain cursor-pointer"
							src={props.design.assetURL}
							alt={props.design.designType}
						/>
					</Link>
				</div>
				<div className="p-2 mt-1 sm:mt-4">
					<p className="text-xs lg:text-base sm:text-base lg:font-bold">
						{props.design.designType}
					</p>
					<p className="text-xs capitalize lg:text-base sm:text-base lg:font-bold">
						({props.design.designPackage})
					</p>
					{/* ===>>===>>=== ACTION BUTTONS */}
					<div className="flex items-center my-1 gap-9 lg:my-4">
						<div className="flex items-center gap-1">
							<LikeButton
								handleClick={handleReaction}
								className={"disabled:cursor-not-allowed"}
								disabled={loadingReaction || isLoadingMetadata}
								liked={liked}
							/>
							<p className="text-sm sm:text-base">{likes}</p>
						</div>

						<div className="flex items-center gap-4 ml-auto sm:ml-0">
							<FavouriteButton
								disabled={loadingFav || isLoadingMetadata}
								className={"disabled:cursor-not-allowed"}
								handleClick={handleToggleFavourite}
								isFavourite={isFavourite}
							/>
							<button
								onClick={handleShare}
								className="flex items-center justify-center">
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
	const { designMetaData, loading } = useDesignSamplesMetadata("top-designs");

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
		const designRefCurrent = designRef.current;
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

	const topDesigns = useMemo(() => {
		return props.dataList.map((sample) => {
			const metadata = designMetaData?.[sample.id];
			return {
				...sample,
				isLiked: metadata?.isLiked ?? sample.isLiked,
				isFavourite: metadata?.isFavourite ?? sample.isFavourite,
			};
		});
	}, [props.dataList, designMetaData]);

	// SCROLLS BY FOUR CARDS
	return (
		<>
			<div className="main-container relative mt-[37px] lg:mt-[56px] mb-0 lg:mb-[48px] pr-0 lg:pr-0">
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
						className="hidden z-[20] md:flex items-center justify-center rounded-full h-10 w-10 -left-4 bg-yellow-400 absolute top-52 text-black">
						<ArrowLeftIcon
							iconColor={scrollLeft === 0 ? "#A8A8A8" : "#000000"}
						/>
					</button>

					<button
						onClick={scroll("right")}
						disabled={scrollLeft >= maxScroll}
						className="hidden lg:flex items-center justify-center rounded-full z-[20] h-10 w-10 bg-yellow-400 absolute top-52 -right-[0px] text-black">
						<ArrowRightIcon
							iconColor={scrollLeft >= maxScroll ? "#A8A8A8" : "#000000"}
						/>
					</button>
					{topDesigns.map((design) => (
						<Design
							key={design.id}
							design={design}
							isLoadingMetadata={loading}
						/>
					))}
				</div>
			</div>
		</>
	);
}
