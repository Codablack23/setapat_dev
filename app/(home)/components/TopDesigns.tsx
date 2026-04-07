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
import { DesignSampleData, SampleData } from "@/services/Designs";
import { AuthContext } from "@/app/contexts/AuthContext";
import { AlertContext } from "@/app/contexts/Alert/AlertContext";
import { ShareModal } from "@/app/setapat-components/ShareModal";
import useModal from "@/hooks/useModal";
import { shareDataNative, validateDeviceType } from "@/utils/helpers";
import SocketProvider from "@/services/Socket";

interface Props {
  dataList: SampleData[];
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
  const [liked, setLiked] = useState(props.design.is_liked);
  const [likes, setLikes] = useState(props.design.likes);
  const [isFavourite, setIsFavourite] = useState(props.design.is_favourite);
  const [shareUrl, setShareUrl] = useState(
    `https://app.setapat.com/samples/${props.design.id}?category=top-designs`,
  );

  useEffect(() => {
    if (window) {
      setShareUrl(
        `${window.location.origin}/samples/${props.design.id}?category=top-designs`,
      );
    }
    setShareUrl(
      `https://app.setapat.com/samples/${props.design.id}?category=top-designs`,
    );
  }, [props.design.id]);

  const handleNativeShare = async () => {
    try {
      await shareDataNative({
        url: shareUrl,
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
    setLiked(props.design.is_liked);
    setIsFavourite(props.design.is_favourite);
  }, [props.design]);

  return (
    <>
      <ShareModal url={shareUrl} open={shareOpen} closeModal={closeShare} />
      <div className="min-w-[150px] card top-design-card sm:min-w-[260px] lg:min-w-0 lg:flex-shrink-0 rounded-b-md">
        <div className="p-[4px] sm:w-[146px] h-[146px] sm:hidden">
          <Link href={`/samples/${design.id}?category=top-designs`}>
            <Image
              width={140}
              height={146}
              className="object-contain cursor-pointer"
              src={props.design.url}
              alt={props.design.design_type}
            />
          </Link>
        </div>
        <div className="h-[260px] p-[5px] hidden sm:block">
          <Link href={`/samples/${design.id}?category=top-designs`}>
            <Image
              width={260}
              height={260}
              className="object-contain cursor-pointer"
              src={props.design.url}
              alt={props.design.design_type}
            />
          </Link>
        </div>
        <div className="p-2 mt-1 sm:mt-4">
          <p className="text-xs lg:text-base sm:text-base lg:font-bold">
            {props.design.design_type}
          </p>
          <p className="text-xs capitalize lg:text-base sm:text-base lg:font-bold">
            ({props.design.package.toLowerCase()})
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
                className="flex items-center justify-center"
              >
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
  const { designMetaData, loading, refetch } =
    useDesignSamplesMetadata("top-designs");
  const [scrollLeft, setScrollLeft] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const [currentGroup, setCurrentGroup] = useState(0);

  useEffect(() => {
    SocketProvider.eventListener("new_like", refetch);
  }, [refetch]);

  const designRef = useRef<HTMLDivElement>(null);

  // Calculate card width dynamically (including gap)
  useEffect(() => {
    const calculateCardWidth = () => {
      const container = designRef.current;
      if (container) {
        const cards = container.querySelectorAll(".top-design-card");
        if (cards.length >= 2) {
          const firstCard = cards[0] as HTMLElement;
          const secondCard = cards[1] as HTMLElement;
          const widthWithGap = secondCard.offsetLeft - firstCard.offsetLeft;
          setCardWidth(widthWithGap);
        } else if (cards.length === 1) {
          const firstCard = cards[0] as HTMLElement;
          setCardWidth(firstCard.offsetWidth + 5); // 5 is the gap
        }
      }
    };

    const timeoutId = setTimeout(calculateCardWidth, 100);
    window.addEventListener("resize", calculateCardWidth);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", calculateCardWidth);
    };
  }, [props.dataList]);

  // INACTIVE AND ACTIVE SCROLL FUNCTIONS
  useEffect(() => {
    const updateMaxScroll = () => {
      if (designRef.current) {
        setMaxScroll(
          designRef.current.scrollWidth - designRef.current.clientWidth,
        );
      }
    };

    updateMaxScroll();
    window.addEventListener("resize", updateMaxScroll);
    return () => window.removeEventListener("resize", updateMaxScroll);
  }, [props.dataList]);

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
      if (designRef.current && cardWidth > 0) {
        const container = designRef.current;
        const totalGroups = Math.ceil(props.dataList.length / 4);

        const newGroup =
          direction === "left"
            ? Math.max(currentGroup - 1, 0)
            : Math.min(currentGroup + 1, totalGroups - 1);

        const targetScroll = newGroup * 4 * cardWidth;

        container.scrollTo({ left: targetScroll, behavior: "smooth" });
        setCurrentGroup(newGroup);

        setTimeout(handleScroll, 300);
      }
    };
  }

  const topDesigns = useMemo(() => {
    return props.dataList.map((sample) => {
      const metadata = designMetaData?.[sample.id];
      return {
        ...sample,
        ...metadata,
        is_liked: metadata?.is_liked ?? sample.is_liked,
        is_favourite: metadata?.is_favourite ?? sample.is_favourite,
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
          className="flex top-design-container pl-[17px] pr-[22px] lg:pr-0 lg:pl-0 gap-[10px] flex-nowrap overflow-x-auto lg:overflow-hidden"
          ref={designRef}
        >
          <button
            onClick={scroll("left")}
            disabled={scrollLeft <= 5}
            className="hidden z-[20] md:flex items-center justify-center rounded-full h-10 w-10 -left-5 bg-yellow-400 disabled:cursor-not-allowed absolute top-1/2 -translate-y-1/2 text-black transition-all duration-200"
          >
            <ArrowLeftIcon
              iconColor={scrollLeft <= 5 ? "#A8A8A8" : "#000000"}
            />
          </button>

          <button
            onClick={scroll("right")}
            disabled={scrollLeft >= maxScroll - 5}
            className="hidden lg:flex items-center justify-center rounded-full z-[20] h-10 w-10 bg-yellow-400 disabled:cursor-not-allowed absolute top-1/2 -translate-y-1/2 -right-2 text-black transition-all duration-200"
          >
            <ArrowRightIcon
              iconColor={scrollLeft >= maxScroll - 5 ? "#A8A8A8" : "#000000"}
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
