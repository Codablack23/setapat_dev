/** @format */

import CheckIconFilled from "@/app/icons/check";
import InfoPopup from "@/app/(home)/components/InfoPopup";
import { Image } from "antd";
import InfoIcon from "@/app/icons/info";

interface Props {
  confidential: boolean;
  togglePrompt?: () => void;
  promptShown?: boolean;
}

export default function ConfidentialButton(props: Props) {
  if (props.confidential) {
    return (
      <div className="bg-[#FC0101] lg:px-4 pl-3 pr-2 lg:pl-4 lg:pr-4 my-[7px] flex gap-3 items-center h-6 sm:h-12 text-white capitalize sm:font-semibold">
        <button className="flex items-center justify-center rounded">
          <CheckIconFilled className="hidden lg:block" />
          <CheckIconFilled className="lg:hidden" width={24} height={24} />
        </button>
        <p className="text-xs leading-6 sm:text-base font-medium">
          Marked as Confidential
        </p>
        <button
          className="ml-auto hidden lg:flex items-center justify-end lg:justify-center pr-0"
          onClick={props.togglePrompt}
        >
          <InfoIcon width={32} height={32} className="hidden lg:block" />
        </button>
        <button
          className="ml-auto block lg:hidden items-center justify-end lg:justify-center pr-0"
          onClick={props.togglePrompt}
        >
          <InfoIcon width={24} height={24} className="block lg:hidden" />
        </button>

        <InfoPopup
          isOpen={props.promptShown ?? false}
          onClose={props.togglePrompt ?? (() => {})}
          title="Mark as Confidential"
          description="Confidential Orders are classified design files that users restrict us permission to share on our site"
        />
      </div>
    );
  }
  return (
    <div className="bg-[#E3E3E3] px-4 sm:px-8 my-4 mb-[7px] sm:mb-8 flex gap-4 items-center h-6 sm:h-12 text-[#333333] capitalize font-semibold">
      <button className="h-[18px] w-[18px] sm:h-6 sm:w-6 rounded-[5px] border-2 border-black"></button>
      <p className="text-xs sm:text-base">Marked as Confidential</p>
      <button className="ml-auto"></button>
      <InfoPopup
        isOpen={props.promptShown ?? false}
        onClose={props.togglePrompt ?? (() => {})}
        title="Mark as Confidential"
        description="Confidential Orders are classified design files that users restrict us permission to share on our site"
      />
    </div>
  );
}
