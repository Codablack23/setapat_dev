/** @format */

"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import Link from "next/link";

interface DCObject {
  [key: string]: any;
}
interface DCprops {
  collection: DCObject;
}
interface Props {
  collections: DCObject[];
}

// Number of cards to scroll at once (group navigation)
const CARDS_PER_SCROLL = 4;

function DesignCollection({ collection }: DCprops) {
  return (
    <>
      <div className="design-card lg:mb-[23px] mx-1 lg:mx-auto card p-1 lg:p-0 h-[160px] lg:h-auto pb-[4px] rounded-b-lg">
        <Link
          href={`design-plan/one-off?design_type=${collection.design_type.toLowerCase()}&package=${collection.package?.toLowerCase()}`}
        >
          <div className="h-[115px] w-[115px] block lg:hidden">
            <Image
              width={115}
              height={115}
              className="object-contain"
              src={collection.url}
              alt={collection.design_type}
              loading="lazy"
            />
          </div>
        </Link>
        <div className="h-[227px] w-[227px] hidden lg:block">
          <Link
            href={`design-plan/one-off?design_type=${collection.design_type.toLowerCase()}&package=${collection.package?.toLowerCase()}`}
          >
            <Image
              width={227}
              height={227}
              className="object-contain"
              src={collection.url}
              alt={collection.design_type}
            />
          </Link>
        </div>
        <div className="lg:pl-[28px] lg:flex lg:flex-col lg:gap-[8px] pl-[9px] lg:pb-[24px] pb-[7px] lg:pt-[19px] pt-[3px] capitalize font-normal">
          <p className="text-xs lg:text-[18px]">{collection.design_type}</p>
          <p className="text-xs lg:text-[18px]">
            ({collection.package.toLowerCase()})
          </p>
        </div>
      </div>
    </>
  );
}

export default function DesignCollections(props: Props) {
  const collectionRef = useRef<HTMLDivElement>(null);
  const [isAsStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const [cardWidth, setCardWidth] = useState(0);
  const [currentGroup, setCurrentGroup] = useState(0);

  // Calculate card width dynamically (including gap)
  useEffect(() => {
    const calculateCardWidth = () => {
      const container = collectionRef.current;
      if (container) {
        const cards = container.querySelectorAll(".design-card");
        if (cards.length >= 2) {
          // Measure distance between first and second card to get exact card width + gap
          const firstCard = cards[0] as HTMLElement;
          const secondCard = cards[1] as HTMLElement;
          const cardWidthWithGap = secondCard.offsetLeft - firstCard.offsetLeft;
          setCardWidth(cardWidthWithGap);
        } else if (cards.length === 1) {
          const firstCard = cards[0] as HTMLElement;
          const style = window.getComputedStyle(firstCard);
          const marginLeft = parseFloat(style.marginLeft) || 0;
          const marginRight = parseFloat(style.marginRight) || 0;
          setCardWidth(firstCard.offsetWidth + marginLeft + marginRight);
        }
      }
    };

    // Small delay to ensure DOM is fully rendered
    const timeoutId = setTimeout(calculateCardWidth, 100);
    window.addEventListener("resize", calculateCardWidth);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", calculateCardWidth);
    };
  }, [props.collections]);

  // Total number of groups (each group shows 4 cards, with peek of 5th)
  const totalGroups = Math.ceil(props.collections.length / CARDS_PER_SCROLL);

  // Scroll by a group of cards (CARDS_PER_SCROLL) - precise positioning
  const scrollByGroup = useCallback(
    (direction: "next" | "prev") => () => {
      if (!collectionRef.current || cardWidth <= 0) return;

      const newGroup = direction === "next" 
        ? Math.min(currentGroup + 1, totalGroups - 1)
        : Math.max(currentGroup - 1, 0);
      
      const scrollPosition = newGroup * CARDS_PER_SCROLL * cardWidth;
      
      collectionRef.current.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
      
      setCurrentGroup(newGroup);
    },
    [cardWidth, currentGroup, totalGroups]
  );

  // Drag-to-scroll state
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Mouse drag handlers for click-and-drag scrolling
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!collectionRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - collectionRef.current.offsetLeft);
    setScrollLeft(collectionRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !collectionRef.current) return;
    e.preventDefault();
    const x = e.pageX - collectionRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Multiplier for scroll speed
    collectionRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Function to update Inactive/Active state
  const checkScrollPosition = () => {
    if (collectionRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = collectionRef.current;
      setIsAtStart(scrollLeft <= 1);
      setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 1);
    }
  };

  // EventListener to track scroll position
  useEffect(() => {
    const ref = collectionRef.current;
    if (ref) {
      ref.addEventListener("scroll", checkScrollPosition);
      checkScrollPosition();
    }
    return () => ref?.removeEventListener("scroll", checkScrollPosition);
  }, []);

  return (
    <div className="main-container  w-full relative mt-[29px] lg:mt-[52px]">
      <h3 className="lg:text-[24px] px-4 lg:px-0 text-[16px] text-base leading-4 sm:leading-normal pb-2 font-normal text-black tracking-[0.15px] lg:font-bold">
        Design Collection
      </h3>

      <div
        className={`flex lg:gap-[11px] gap-0 design-collection-container w-full px-[17px] lg:px-0 overflow-x-scroll lg:overflow-x-hidden ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        ref={collectionRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        <button
          onClick={scrollByGroup('prev')}
          disabled={isAsStart}
          className={`hidden z-[20] md:flex items-center justify-center rounded-full h-10 w-10 -left-[21px] bg-yellow-400 absolute top-40  `}
        >
          <ArrowLeftIcon iconColor={isAsStart ? "#A8A8A8" : "#000000"} />
        </button>
        <button
          onClick={scrollByGroup('next')}
          disabled={isAtEnd}
          className={`hidden md:flex items-center justify-center rounded-full z-[20] h-10 w-10 bg-yellow-400 absolute top-40 -right-[0px]`}
        >
          <ArrowRightIcon iconColor={isAtEnd ? "#A8A8A8" : "#000000"} />
        </button>
        {props.collections.map((design) => (
          <DesignCollection key={design.id} collection={design} />
        ))}
      </div>
    </div>
  );
}
