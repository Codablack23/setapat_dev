/** @format */

import Countdown from "react-countdown";
import { DateTime } from "luxon";
import { useState } from "react";

interface Props {
  deliveryDate: string;
  delayDate: string;
  onDelayComplete?: () => void;
}

const addZeroToDigit = (digit: number) => (digit > 9 ? digit : `0${digit}`);

export default function OrderCountDown(props: Props) {
  const deliveryDeadline = DateTime.fromISO(props.deliveryDate);
  const now = DateTime.now();
  const [isDelayMode, setIsDelayMode] = useState(now >= deliveryDeadline);

  const handleComplete = () => {
    if (!isDelayMode) {
      setIsDelayMode(true);
    } else {
      // If we are already in delay mode and the timer finishes, it means delay has expired.
      if (props.onDelayComplete) {
        props.onDelayComplete();
      }
    }
  };

  return (
    <div className="flex flex-col">
      <style>
        {`
          @keyframes blink {
            0% { opacity: 1; }
            50% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-blink {
            animation: blink 1s linear infinite;
          }
        `}
      </style>
      <header
        className={`px-4 rounded-md sm:rounded-t-md h-12 sm:h-[51px] flex justify-between gap-8 items-center p-2 text-white uppercase font-semibold ${
          isDelayMode ? "bg-[#333333]" : "bg-[#333333]"
        }`}
      >
        <div>
          <div
            className={`lg:text-3xl font-black flex gap-1 sm:gap-3 ${isDelayMode ? "animate-blink" : ""}`}
            style={{ color: isDelayMode ? "#FC0101" : "inherit" }}
          >
            {props.deliveryDate ? (
              <Countdown
                key={isDelayMode ? "delay" : "delivery"}
                onComplete={handleComplete}
                date={
                  isDelayMode
                    ? new Date(props.delayDate)
                    : new Date(props.deliveryDate)
                }
                renderer={({ days, hours, minutes, seconds, completed }) => (
                  <div
                    className={
                      isDelayMode && !completed
                        ? "animate-blink flex gap-1 sm:gap-3"
                        : "flex gap-1 sm:gap-3"
                    }
                  >
                    <p>{addZeroToDigit(days * 24 + hours)}</p>
                    <p>:</p>
                    <p>{addZeroToDigit(minutes)}</p>
                    <p>:</p>
                    <p>{addZeroToDigit(seconds)}</p>
                  </div>
                )}
              />
            ) : (
              <>
                <p>00</p>
                <p>:</p>
                <p>00</p>
                <p>:</p>
                <p>00</p>
              </>
            )}
          </div>
        </div>
        <div className="relative">
          <div
            className={`h-[18px] w-[18px] rounded -left-[7px] absolute top-[8px] rotate-45 ${
              isDelayMode ? "bg-[#FC0101]" : "bg-white"
            }`}
          ></div>
          <div
            className={`py-1 px-3 sm:px-6 h-[34px] flex items-center rounded-md ${
              isDelayMode ? "bg-[#FC0101]" : "bg-white"
            }`}
          >
            <p
              className={`uppercase font-normal text-xs sm:text-xl ${
                isDelayMode ? "text-white" : "text-[#333333]"
              }`}
            >
              {isDelayMode ? "delay time" : "time to go"}
            </p>
          </div>
        </div>
      </header>
      {isDelayMode && (
        <p className="my-2 text-base font-bold">
          Automatically completes order after delay time elapse
        </p>
      )}
    </div>
  );
}
