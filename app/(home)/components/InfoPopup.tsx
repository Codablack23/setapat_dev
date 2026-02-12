/** @format */

"use client";

import React from "react";

interface InfoPopupProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string | React.ReactNode;
  animationStyle?: "fade" | "slide";
}

export default function InfoPopup({
  isOpen,
  onClose,
  title,
  description,
  animationStyle = "fade",
}: InfoPopupProps) {
  // Background overlay uses fade animation (modal-shown/hidden)
  const overlayClass = isOpen ? "modal-shown" : "modal-hidden";

  // Content container uses either fade or slide
  let contentAnimationClass = "";
  if (animationStyle === "fade") {
    contentAnimationClass = isOpen ? "modal-shown" : "modal-hidden";
  } else {
    contentAnimationClass = isOpen ? "translate-y-0" : "translate-y-[100%]";
  }

  return (
    <>
      {/* ====>====>====> POP-UP BACKGROUND ===>====>====> */}
      <div
        className={`fixed helper ${overlayClass} top-0 left-0 w-full h-full bg-white sm:bg-[rgba(250,250,250,0.8)] z-[1000]`}
        onClick={onClose}
      ></div>

      {/* ====>====>====>====> POP-UP DESIGN ====>====>====> */}
      <div
        className={`fixed z-[1001] w-full h-full flex items-center justify-center mx-auto top-0 bottom-0 right-0 left-0 sm:w-[350px] ${contentAnimationClass} helper top-0 right-0 text-left pointer-events-none`}
      >
        <div className="px-4 pointer-events-auto">
          {/* ===>====>====> POP-UP CLOSE BUTTON ICON ====>====>===> */}
          <button
            onClick={onClose}
            className="ml-auto h-6 w-6 sm:h-8 sm:w-8 bg-setapat-black text-white rounded-full my-2 flex items-center justify-center"
          >
            <i className="bi bi-x"></i>
          </button>

          {/* ====>====>===> POP-UP ITEMS ===>====>====> */}
          <div className="bg-[#333333] text-[20px] font-[400] h-auto min-h-[166px] lg:w-[539px] p-2 text-white rounded-md px-[32px] lg:pt-[31px] md:pt-[18px] pb-6">
            <p className="my-2 py-2 w-10/12 border-b border-gray-100 text-[14px] lg:text-[20px] sm:text-base">
              {title}
            </p>
            <div className="text-[14px] lg:text-[18px] leading-[18px] lg:leading-[26px]">
              {typeof description === "string" ? (
                <p>{description}</p>
              ) : (
                description
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
